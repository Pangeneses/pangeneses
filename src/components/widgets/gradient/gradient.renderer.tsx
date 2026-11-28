import { svgService, type GradientStop, type AbsPathSegment } from "../../../services/svg.service";

export interface GradientPathOptions {
  canvasWidth: number;
  canvasHeight: number;
  path: string;
  stops: GradientStop[];
  thickness: number;
  fill: [number, number, number, number];
  dpr: number;
  debug: boolean;
}

type Point = [number, number];
type RGBA = [number, number, number, number];

const MAX_STOPS = 16;
const FLOAT = Float32Array.BYTES_PER_ELEMENT;

// Colour program: x y r g b a (6 floats). Used for the fill and the debug overlays.
const COLOR_STRIDE = 6;
// Path program: x y t side kind (5 floats), straight from svgService.tessellatePath.
const PATH_STRIDE = 5;

// ── Shaders ──────────────────────────────────────────────────────────────────
// Positions arrive in CSS pixels. u_resolution is the CSS size, so they map to clip
// space the same at any DPR; the canvas itself is DPR-sized for sharpness.

const COLOR_VERT = `
  attribute vec2 a_position;
  attribute vec4 a_color;
  uniform vec2 u_resolution;
  varying vec4 v_color;
  void main() {
    vec2 clip = (a_position / u_resolution) * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    gl_PointSize = 4.0;
    v_color = a_color;
  }
`;

const COLOR_FRAG = `
  precision mediump float;
  varying vec4 v_color;
  void main() {
    gl_FragColor = v_color;
  }
`;

const PATH_VERT = `
  attribute vec2 a_position;
  attribute float a_t;
  attribute float a_side;
  attribute float a_kind;
  uniform vec2 u_resolution;
  varying float v_t;
  varying float v_side;
  varying float v_kind;
  void main() {
    vec2 clip = (a_position / u_resolution) * 2.0 - 1.0;
    gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
    v_t    = a_t;
    v_side = a_side;
    v_kind = a_kind;
  }
`;

// Gradient runs across the stroke: side −1 → stop offset 0, side +1 → stop offset 1.
// v_t (position along the path) and v_kind (body / join) are passed through for later use.
const PATH_FRAG = `
  precision mediump float;
  varying float v_t;
  varying float v_side;
  varying float v_kind;
  uniform int   u_stopCount;
  uniform float u_stopOffsets[${MAX_STOPS}];
  uniform vec4  u_stopColors[${MAX_STOPS}];

  vec4 sampleGrad(float t) {
    vec4 last = u_stopColors[0];
    if (t <= u_stopOffsets[0]) return last;
    for (int i = 0; i < ${MAX_STOPS - 1}; i++) {
      if (i >= u_stopCount - 1) break;
      if (t <= u_stopOffsets[i + 1]) {
        float f = (t - u_stopOffsets[i]) / max(u_stopOffsets[i + 1] - u_stopOffsets[i], 1e-6);
        return mix(u_stopColors[i], u_stopColors[i + 1], f);
      }
      last = u_stopColors[i + 1];
    }
    return last;
  }

  void main() {
    gl_FragColor = sampleGrad((v_side + 1.0) / 2.0);
  }
`;

// All WebGL for one canvas. GradientPath (the React component) creates it on mount,
// calls draw() whenever its props change, and dispose() on unmount.
export class GradientPathRenderer {
  private svg = svgService;
  private canvas: HTMLCanvasElement;
  private gl: WebGLRenderingContext | null = null;
  private colorProgram: WebGLProgram | null = null;
  private pathProgram: WebGLProgram | null = null;
  private vbo: WebGLBuffer | null = null;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!this.gl) {
      console.error("GradientPathRenderer: WebGL not supported");
      return;
    }
    const gl = this.gl;
    this.colorProgram = this.buildProgram(gl, COLOR_VERT, COLOR_FRAG);
    this.pathProgram = this.buildProgram(gl, PATH_VERT, PATH_FRAG);
    this.vbo = gl.createBuffer();
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  }

  dispose(): void {
    const gl = this.gl;
    if (!gl) return;
    if (this.vbo) gl.deleteBuffer(this.vbo);
    if (this.colorProgram) gl.deleteProgram(this.colorProgram);
    if (this.pathProgram) gl.deleteProgram(this.pathProgram);
    this.gl = null;
  }

  // Size the canvas (CSS size on screen, DPR-scaled backing store), then render.
  draw(o: GradientPathOptions): void {
    this.canvas.style.width = `${o.canvasWidth}px`;
    this.canvas.style.height = `${o.canvasHeight}px`;
    this.canvas.width = Math.round(o.canvasWidth * o.dpr);
    this.canvas.height = Math.round(o.canvasHeight * o.dpr);
    this.render(o);
  }

  private render(o: GradientPathOptions): void {
    const gl = this.gl;
    if (!gl || !this.colorProgram || !this.pathProgram || !o.path) return;

    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    const segments = this.svg.toSegments(o.path);
    if (segments.length === 0) return;
    for (const seg of segments) seg.options.thickness = o.thickness;

    // fill first, stroke on top
    const fillPts = this.svg.tessellateFill(segments);
    if (fillPts.length > 0) {
      const floats: number[] = [];
      for (const [x, y] of fillPts) floats.push(x, y, ...o.fill);
      this.drawColor(floats, gl.TRIANGLES, o);
    }

    const pathVerts = this.svg.tessellatePath(segments);
    if (pathVerts.length > 0) this.drawPath(pathVerts, o);

    if (o.debug) {
      this.renderDebugPoints(segments, o);
      this.renderDebugTris(pathVerts, o);
    }
  }

  // ── Draw calls ─────────────────────────────────────────────────────────────

  private drawPath(verts: number[], o: GradientPathOptions): void {
    const gl = this.gl!;
    const prog = this.pathProgram!;
    gl.useProgram(prog);
    gl.uniform2f(gl.getUniformLocation(prog, "u_resolution"), o.canvasWidth, o.canvasHeight);

    const n = Math.min(o.stops.length, MAX_STOPS);
    const offsets = new Float32Array(MAX_STOPS);
    const colors = new Float32Array(MAX_STOPS * 4);
    for (let i = 0; i < n; i++) {
      offsets[i] = o.stops[i].offset;
      colors.set(o.stops[i].color, i * 4);
    }
    gl.uniform1i(gl.getUniformLocation(prog, "u_stopCount"), n);
    gl.uniform1fv(gl.getUniformLocation(prog, "u_stopOffsets"), offsets);
    gl.uniform4fv(gl.getUniformLocation(prog, "u_stopColors"), colors);

    this.upload(verts);
    this.bindAttrib(prog, "a_position", 2, PATH_STRIDE, 0);
    this.bindAttrib(prog, "a_t", 1, PATH_STRIDE, 2);
    this.bindAttrib(prog, "a_side", 1, PATH_STRIDE, 3);
    this.bindAttrib(prog, "a_kind", 1, PATH_STRIDE, 4);
    gl.drawArrays(gl.TRIANGLES, 0, verts.length / PATH_STRIDE);
    this.unbindAttribs(prog, ["a_position", "a_t", "a_side", "a_kind"]);
  }

  // Flat-coloured geometry (fill, debug points / lines): x y r g b a per vertex.
  private drawColor(floats: number[], mode: number, o: GradientPathOptions): void {
    const gl = this.gl!;
    const prog = this.colorProgram!;
    gl.useProgram(prog);
    gl.uniform2f(gl.getUniformLocation(prog, "u_resolution"), o.canvasWidth, o.canvasHeight);

    this.upload(floats);
    this.bindAttrib(prog, "a_position", 2, COLOR_STRIDE, 0);
    this.bindAttrib(prog, "a_color", 4, COLOR_STRIDE, 2);
    gl.drawArrays(mode, 0, floats.length / COLOR_STRIDE);
    this.unbindAttribs(prog, ["a_position", "a_color"]);
  }

  // ── Debug overlays ─────────────────────────────────────────────────────────

  // Sample points: green = centre, red = +perp edge, blue = −perp edge.
  private renderDebugPoints(segments: AbsPathSegment[], o: GradientPathOptions): void {
    const half = o.thickness / 2;
    const floats: number[] = [];

    for (const seg of segments) {
      const pts = this.svg.segmentPoints(seg);
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const [x, y] = pts[i];
        const [nx, ny] = this.pointPerp(pts, i);
        floats.push(x, y, 0, 1, 0, 1);
        floats.push(x + nx * half, y + ny * half, 1, 0, 0, 1);
        floats.push(x - nx * half, y - ny * half, 0, 0, 1, 1);
      }
    }

    this.drawColor(floats, this.gl!.POINTS, o);
  }

  // Yellow outline of every triangle in the stroke — bodies, miter joins and bevels alike.
  private renderDebugTris(pathVerts: number[], o: GradientPathOptions): void {
    const floats: number[] = [];
    const yellow: RGBA = [1, 1, 0, 1];
    const vertex = (i: number): Point => [pathVerts[i * PATH_STRIDE], pathVerts[i * PATH_STRIDE + 1]];

    const count = pathVerts.length / PATH_STRIDE;
    for (let i = 0; i + 2 < count; i += 3) {
      const a = vertex(i), b = vertex(i + 1), c = vertex(i + 2);
      this.pushLine(floats, a, b, yellow);
      this.pushLine(floats, b, c, yellow);
      this.pushLine(floats, c, a, yellow);
    }

    this.drawColor(floats, this.gl!.LINES, o);
  }

  // perpendicular at sample i: one-sided at the ends, averaged inside
  private pointPerp(pts: Point[], i: number): Point {
    const n = pts.length;
    if (i === 0) return this.svg.perp(pts[0], pts[1]);
    if (i === n - 1) return this.svg.perp(pts[n - 2], pts[n - 1]);
    const p1 = this.svg.perp(pts[i - 1], pts[i]);
    const p2 = this.svg.perp(pts[i], pts[i + 1]);
    const mx = p1[0] + p2[0];
    const my = p1[1] + p2[1];
    const len = Math.hypot(mx, my) || 1;
    return [mx / len, my / len];
  }

  private pushLine(floats: number[], a: Point, b: Point, color: RGBA): void {
    floats.push(a[0], a[1], ...color);
    floats.push(b[0], b[1], ...color);
  }

  // ── GL plumbing ────────────────────────────────────────────────────────────

  private upload(floats: number[]): void {
    const gl = this.gl!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(floats), gl.DYNAMIC_DRAW);
  }

  // stride and offset in floats. Skips attributes the compiler optimised out (location −1).
  private bindAttrib(prog: WebGLProgram, name: string, size: number, stride: number, offset: number): void {
    const gl = this.gl!;
    const loc = gl.getAttribLocation(prog, name);
    if (loc < 0) return;
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * FLOAT, offset * FLOAT);
  }

  // disable after drawing so one program's attributes never leak into the next draw
  private unbindAttribs(prog: WebGLProgram, names: string[]): void {
    const gl = this.gl!;
    for (const name of names) {
      const loc = gl.getAttribLocation(prog, name);
      if (loc >= 0) gl.disableVertexAttribArray(loc);
    }
  }

  private buildProgram(gl: WebGLRenderingContext, vert: string, frag: string): WebGLProgram | null {
    const vs = this.compileShader(gl, gl.VERTEX_SHADER, vert);
    const fs = this.compileShader(gl, gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return null;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("GradientPathRenderer link:", gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  private compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error("GradientPathRenderer shader:", gl.getShaderInfoLog(s));
      gl.deleteShader(s);
      return null;
    }
    return s;
  }
}