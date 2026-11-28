// ── Types ────────────────────────────────────────────────────────────────────

export interface GradientStop {
  /** Position across the stroke, 0.0 – 1.0 */
  offset: number;
  /** RGBA, each 0.0 – 1.0 */
  color: [number, number, number, number];
}

export type CapStyle = 'butt' | 'round' | 'square';
export type JoinStyle = 'bevel' | 'radius' | 'butt';

export interface CapOptions {
  cap: true;
  style: CapStyle;
}

export interface JoinOptions {
  cap: true;
  style: JoinStyle;
}

export interface MiterOptions {
  cap: false;
  angle: number;
}

export type EndOptions = CapOptions | MiterOptions;

export interface SegmentOptions {
  thickness: number;
  start: EndOptions;
  end: EndOptions;
}

export type AbsPathSegment =
  | { type: 'L'; x0: number; y0: number; x1: number; y1: number; startT: number; endT: number; options: SegmentOptions }
  | { type: 'C'; x0: number; y0: number; c1x: number; c1y: number; c2x: number; c2y: number; x1: number; y1: number; startT: number; endT: number; options: SegmentOptions }
  | { type: 'Q'; x0: number; y0: number; cx: number; cy: number; x1: number; y1: number; startT: number; endT: number; options: SegmentOptions }
  | { type: 'A'; x0: number; y0: number; rx: number; ry: number; rot: number; large: number; sweep: number; x1: number; y1: number; startT: number; endT: number; options: SegmentOptions }
  | { type: 'Z'; x0: number; y0: number; x1: number; y1: number; startT: number; endT: number; options: SegmentOptions };

type Point = [number, number];

// Joins sharper than this (setback > MITER_LIMIT × half thickness) are bevelled
// instead of mitered, so the miter point can't shoot off toward infinity.
const MITER_LIMIT = 8;

// Samples per curve or arc segment.
const CURVE_STEPS = 16;

export class SVGService {
  // ── Parsing ────────────────────────────────────────────────────────────────

  // SVG path "d" string → absolute segments, with path position (startT / endT)
  // and the miter angle at every join already worked out.
  toSegments(d: string): AbsPathSegment[] {
    const segments: AbsPathSegment[] = [];
    let cx = 0, cy = 0; // pen position
    let sx = 0, sy = 0; // subpath start (Z returns here)
    let bx = 0, by = 0; // last cubic handle (for S)
    let qx = 0, qy = 0; // last quadratic handle (for T)

    const defaultOptions = (): SegmentOptions => ({
      thickness: 1,
      start: { cap: true, style: 'butt' },
      end: { cap: true, style: 'butt' },
    });

    const re = /([MmZzLlHhVvCcSsQqTtAa])([^MmZzLlHhVvCcSsQqTtAa]*)/g;
    let match: RegExpExecArray | null;

    while ((match = re.exec(d)) !== null) {
      const cmd = match[1];
      const args = match[2].trim().split(/[\s,]+/).filter(Boolean).map(Number);
      let i = 0;
      const next = () => args[i++];
      const abs = cmd === cmd.toUpperCase();

      switch (cmd) {
        case 'M': case 'm': {
          cx = abs ? next() : cx + next();
          cy = abs ? next() : cy + next();
          sx = cx; sy = cy;
          // extra pairs after M are implicit L
          while (i < args.length) {
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'L', x0: cx, y0: cy, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            cx = x1; cy = y1;
          }
          break;
        }

        case 'L': case 'l': {
          while (i < args.length) {
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'L', x0: cx, y0: cy, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            cx = x1; cy = y1;
          }
          break;
        }

        case 'H': case 'h': {
          while (i < args.length) {
            const x1 = abs ? next() : cx + next();
            segments.push({ type: 'L', x0: cx, y0: cy, x1, y1: cy, startT: 0, endT: 0, options: defaultOptions() });
            cx = x1;
          }
          break;
        }

        case 'V': case 'v': {
          while (i < args.length) {
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'L', x0: cx, y0: cy, x1: cx, y1, startT: 0, endT: 0, options: defaultOptions() });
            cy = y1;
          }
          break;
        }

        case 'C': case 'c': {
          while (i < args.length) {
            const c1x = abs ? next() : cx + next();
            const c1y = abs ? next() : cy + next();
            const c2x = abs ? next() : cx + next();
            const c2y = abs ? next() : cy + next();
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'C', x0: cx, y0: cy, c1x, c1y, c2x, c2y, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            bx = c2x; by = c2y;
            cx = x1; cy = y1;
          }
          break;
        }

        case 'S': case 's': {
          while (i < args.length) {
            // first handle = previous handle mirrored through the current point
            const c1x = 2 * cx - bx;
            const c1y = 2 * cy - by;
            const c2x = abs ? next() : cx + next();
            const c2y = abs ? next() : cy + next();
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'C', x0: cx, y0: cy, c1x, c1y, c2x, c2y, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            bx = c2x; by = c2y;
            cx = x1; cy = y1;
          }
          break;
        }

        case 'Q': case 'q': {
          while (i < args.length) {
            const qcx = abs ? next() : cx + next();
            const qcy = abs ? next() : cy + next();
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'Q', x0: cx, y0: cy, cx: qcx, cy: qcy, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            qx = qcx; qy = qcy;
            cx = x1; cy = y1;
          }
          break;
        }

        case 'T': case 't': {
          while (i < args.length) {
            // handle = previous handle mirrored through the current point
            const qcx = 2 * cx - qx;
            const qcy = 2 * cy - qy;
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'Q', x0: cx, y0: cy, cx: qcx, cy: qcy, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            qx = qcx; qy = qcy;
            cx = x1; cy = y1;
          }
          break;
        }

        case 'A': case 'a': {
          while (i < args.length) {
            const rx = next();
            const ry = next();
            const rot = next();
            const large = next();
            const sweep = next();
            const x1 = abs ? next() : cx + next();
            const y1 = abs ? next() : cy + next();
            segments.push({ type: 'A', x0: cx, y0: cy, rx, ry, rot, large, sweep, x1, y1, startT: 0, endT: 0, options: defaultOptions() });
            cx = x1; cy = y1;
          }
          break;
        }

        case 'Z': case 'z': {
          if (cx !== sx || cy !== sy) {
            segments.push({ type: 'Z', x0: cx, y0: cy, x1: sx, y1: sy, startT: 0, endT: 0, options: defaultOptions() });
          }
          cx = sx; cy = sy;
          break;
        }
      }

      // a mirrored handle only carries over from the same kind of curve
      if (!'CcSs'.includes(cmd)) { bx = cx; by = cy; }
      if (!'QqTt'.includes(cmd)) { qx = cx; qy = cy; }
    }

    // position along the whole path, 0 → 1, by arc length
    const lengths = segments.map((s) => this.segmentArcLength(s));
    const total = lengths.reduce((a, b) => a + b, 0) || 1;
    let t = 0;
    for (let i = 0; i < segments.length; i++) {
      segments[i].startT = t;
      t += lengths[i] / total;
      segments[i].endT = t;
    }

    // interior joins are miters; an open path's first start and last end stay caps
    for (let i = 0; i < segments.length - 1; i++) {
      this.setMiter(segments[i], segments[i + 1]);
    }
    if (this.isClosed(segments)) {
      this.setMiter(segments[segments.length - 1], segments[0]);
    }

    return segments;
  }

  // Closed when the last segment ends where the first starts. Covers an explicit Z segment
  // and a path that draws back to its start before Z (which emits no Z segment).
  isClosed(segments: AbsPathSegment[]): boolean {
    if (segments.length < 2) return false;
    const first = segments[0];
    const last = segments[segments.length - 1];
    return Math.hypot(last.x1 - first.x0, last.y1 - first.y0) < 1e-6;
  }

  private setMiter(segA: AbsPathSegment, segB: AbsPathSegment): void {
    const angle = this.miterAngle(this.unitEndTangent(segA), this.unitStartTangent(segB));
    segA.options.end = { cap: false, angle: angle };
    segB.options.start = { cap: false, angle: -angle };
  }

  // signed turn from direction a to direction b, wrapped to −π…π
  private miterAngle(a: Point, b: Point): number {
    let diff = Math.atan2(b[1], b[0]) - Math.atan2(a[1], a[0]);
    while (diff > Math.PI) diff -= 2 * Math.PI;
    while (diff < -Math.PI) diff += 2 * Math.PI;
    return diff;
  }

  // ── Measuring ──────────────────────────────────────────────────────────────

  private segmentArcLength(seg: AbsPathSegment): number {
    const pts = this.segmentPoints(seg);
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    return len;
  }

  // Exact unit tangent leaving the start. On a Bézier the endpoint → handle line is the
  // tangent; if a handle sits on its endpoint, fall back to the next control point.
  private unitStartTangent(seg: AbsPathSegment): Point {
    switch (seg.type) {
      case 'L': case 'Z':
        return this.direction([seg.x0, seg.y0], [seg.x1, seg.y1]);
      case 'C':
        return this.firstDirection([seg.x0, seg.y0], [[seg.c1x, seg.c1y], [seg.c2x, seg.c2y], [seg.x1, seg.y1]]);
      case 'Q':
        return this.firstDirection([seg.x0, seg.y0], [[seg.cx, seg.cy], [seg.x1, seg.y1]]);
      case 'A': {
        const pts = this.segmentPoints(seg);
        return this.direction(pts[0], pts[1]);
      }
    }
  }

  // Exact unit tangent arriving at the end — mirror of unitStartTangent.
  private unitEndTangent(seg: AbsPathSegment): Point {
    switch (seg.type) {
      case 'L': case 'Z':
        return this.direction([seg.x0, seg.y0], [seg.x1, seg.y1]);
      case 'C': {
        const back = this.firstDirection([seg.x1, seg.y1], [[seg.c2x, seg.c2y], [seg.c1x, seg.c1y], [seg.x0, seg.y0]]);
        return [-back[0], -back[1]];
      }
      case 'Q': {
        const back = this.firstDirection([seg.x1, seg.y1], [[seg.cx, seg.cy], [seg.x0, seg.y0]]);
        return [-back[0], -back[1]];
      }
      case 'A': {
        const pts = this.segmentPoints(seg);
        return this.direction(pts[pts.length - 2], pts[pts.length - 1]);
      }
    }
  }

  // direction from `from` to the first candidate that isn't on top of it
  private firstDirection(from: Point, candidates: Point[]): Point {
    for (const c of candidates) {
      if (Math.hypot(c[0] - from[0], c[1] - from[1]) > 1e-9) return this.direction(from, c);
    }
    return [1, 0];
  }

  // unit vector from a to b
  private direction(a: Point, b: Point): Point {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy) || 1;
    return [dx / len, dy / len];
  }

  // unit perpendicular to the line a → b: (dx, dy) rotated to (−dy, dx)
  perp(a: Point, b: Point): Point {
    const [dx, dy] = this.direction(a, b);
    return [-dy, dx];
  }

  // perpendicular of a unit tangent — same handedness as perp()
  private perpOfTangent(t: Point): Point {
    return [-t[1], t[0]];
  }

  // where p1 + t·d1 meets p2 + s·d2; null when parallel
  private lineIntersect(p1: Point, d1: Point, p2: Point, d2: Point): Point | null {
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    const cross = d1[0] * d2[1] - d1[1] * d2[0];
    if (Math.abs(cross) < 1e-10) return null;
    const t = (dx * d2[1] - dy * d2[0]) / cross;
    return [p1[0] + t * d1[0], p1[1] + t * d1[1]];
  }

  // How far a body end is pulled back from its join: where the miter diagonal crosses the edge.
  private setbackOf(end: EndOptions, half: number): number {
    return end.cap ? 0 : half * Math.tan(Math.abs(end.angle) / 2);
  }

  // ── Sampling ───────────────────────────────────────────────────────────────

  // Segment → polyline. Lines give their two ends; curves and arcs give CURVE_STEPS + 1 points.
  segmentPoints(seg: AbsPathSegment): Point[] {
    const pts: Point[] = [[seg.x0, seg.y0]];
    switch (seg.type) {
      case 'L': case 'Z':
        pts.push([seg.x1, seg.y1]);
        break;
      case 'C':
        this.sampleCubic(seg.x0, seg.y0, seg.c1x, seg.c1y, seg.c2x, seg.c2y, seg.x1, seg.y1, pts);
        break;
      case 'Q':
        this.sampleQuadratic(seg.x0, seg.y0, seg.cx, seg.cy, seg.x1, seg.y1, pts);
        break;
      case 'A':
        this.sampleArc(seg.x0, seg.y0, seg.rx, seg.ry, seg.rot, seg.large, seg.sweep, seg.x1, seg.y1, pts);
        break;
    }
    return pts;
  }

  private sampleCubic(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number, out: Point[]): void {
    for (let i = 1; i <= CURVE_STEPS; i++) {
      const t = i / CURVE_STEPS;
      const mt = 1 - t;
      const x = mt ** 3 * x0 + 3 * mt ** 2 * t * x1 + 3 * mt * t ** 2 * x2 + t ** 3 * x3;
      const y = mt ** 3 * y0 + 3 * mt ** 2 * t * y1 + 3 * mt * t ** 2 * y2 + t ** 3 * y3;
      out.push([x, y]);
    }
  }

  private sampleQuadratic(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, out: Point[]): void {
    for (let i = 1; i <= CURVE_STEPS; i++) {
      const t = i / CURVE_STEPS;
      const mt = 1 - t;
      const x = mt ** 2 * x0 + 2 * mt * t * x1 + t ** 2 * x2;
      const y = mt ** 2 * y0 + 2 * mt * t * y1 + t ** 2 * y2;
      out.push([x, y]);
    }
  }

  // SVG endpoint arc → centre form (SVG spec, appendix F.6), then walk the angle.
  private sampleArc(x0: number, y0: number, rx: number, ry: number, xRot: number, largeArc: number, sweep: number, x1: number, y1: number, out: Point[]): void {
    const phi = (xRot * Math.PI) / 180;
    const cosPhi = Math.cos(phi), sinPhi = Math.sin(phi);

    // endpoints in the ellipse's rotated frame, relative to their midpoint
    const dx = (x0 - x1) / 2, dy = (y0 - y1) / 2;
    const x1p = cosPhi * dx + sinPhi * dy;
    const y1p = -sinPhi * dx + cosPhi * dy;

    const x1p2 = x1p * x1p, y1p2 = y1p * y1p;
    let rx2 = rx * rx, ry2 = ry * ry;

    // radii too small to reach both endpoints → scale them up
    const lambda = x1p2 / rx2 + y1p2 / ry2;
    if (lambda > 1) { const s = Math.sqrt(lambda); rx *= s; ry *= s; rx2 = rx * rx; ry2 = ry * ry; }

    // centre — large-arc and sweep flags pick one of the four candidate arcs
    const sign = largeArc !== sweep ? 1 : -1;
    const sq = Math.max(0, (rx2 * ry2 - rx2 * y1p2 - ry2 * x1p2) / (rx2 * y1p2 + ry2 * x1p2));
    const coef = sign * Math.sqrt(sq);
    const cxp = (coef * rx * y1p) / ry;
    const cyp = (-coef * ry * x1p) / rx;
    const cx = cosPhi * cxp - sinPhi * cyp + (x0 + x1) / 2;
    const cy = sinPhi * cxp + cosPhi * cyp + (y0 + y1) / 2;

    // start angle and sweep angle
    const ux = (x1p - cxp) / rx, uy = (y1p - cyp) / ry;
    const vx = (-x1p - cxp) / rx, vy = (-y1p - cyp) / ry;
    const startAngle = Math.atan2(uy, ux);
    let dAngle = Math.atan2(vy, vx) - startAngle;
    if (!sweep && dAngle > 0) dAngle -= 2 * Math.PI;
    if (sweep && dAngle < 0) dAngle += 2 * Math.PI;

    for (let i = 1; i <= CURVE_STEPS; i++) {
      const angle = startAngle + dAngle * (i / CURVE_STEPS);
      const x = cosPhi * rx * Math.cos(angle) - sinPhi * ry * Math.sin(angle) + cx;
      const y = sinPhi * rx * Math.cos(angle) + cosPhi * ry * Math.sin(angle) + cy;
      out.push([x, y]);
    }
  }

  // ── Tessellation ───────────────────────────────────────────────────────────
  // Vertex layout: x y t side kind (5 floats).
  // side: −1 on the +perp edge, +1 on the −perp edge. kind: 0 body, 1 join.

  tessellatePath(segments: AbsPathSegment[]): number[] {
    const verts: number[] = [];

    for (let i = 0; i < segments.length; i++) {
      verts.push(...this.tessellateSegment(segments[i]));
      if (i < segments.length - 1) {
        verts.push(...this.tessellateMiterJoin(segments[i], segments[i + 1]));
      }
    }

    if (this.isClosed(segments)) {
      verts.push(...this.tessellateMiterJoin(segments[segments.length - 1], segments[0]));
    }

    return verts;
  }

  // Body only. Each end is cut back by its setback, measured along the curve, so a setback
  // longer than one sample step can't fold the body over. The cut ends sit on the exact end
  // tangents, which is what lines them up with tessellateMiterJoin.
  tessellateSegment(seg: AbsPathSegment): number[] {
    const verts: number[] = [];
    const half = seg.options.thickness / 2;
    const pts = this.segmentPoints(seg);
    const n = pts.length;

    const arcLengths: number[] = [0];
    for (let i = 1; i < n; i++) {
      arcLengths.push(arcLengths[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    const segLen = arcLengths[n - 1] || 1;
    const tAt = (len: number) => seg.startT + (len / segLen) * (seg.endT - seg.startT);

    // capped at half the length each, so the two cuts can't cross
    const startSetback = Math.min(this.setbackOf(seg.options.start, half), segLen / 2);
    const endSetback = Math.min(this.setbackOf(seg.options.end, half), segLen / 2);

    const tStart = this.unitStartTangent(seg);
    const tEnd = this.unitEndTangent(seg);

    // trimmed centre line: cut start, interior samples between the cuts, cut end
    const wpts: Point[] = [[pts[0][0] + tStart[0] * startSetback, pts[0][1] + tStart[1] * startSetback]];
    const wlen: number[] = [startSetback];

    for (let i = 1; i < n - 1; i++) {
      if (arcLengths[i] > startSetback && arcLengths[i] < segLen - endSetback) {
        wpts.push(pts[i]);
        wlen.push(arcLengths[i]);
      }
    }

    wpts.push([pts[n - 1][0] - tEnd[0] * endSetback, pts[n - 1][1] - tEnd[1] * endSetback]);
    wlen.push(segLen - endSetback);

    // perpendiculars — exact at the two ends, averaged between neighbours inside
    const m = wpts.length;
    const perps: Point[] = [];
    for (let i = 0; i < m; i++) {
      if (i === 0) {
        perps.push(this.perpOfTangent(tStart));
      } else if (i === m - 1) {
        perps.push(this.perpOfTangent(tEnd));
      } else {
        const p1 = this.perp(wpts[i - 1], wpts[i]);
        const p2 = this.perp(wpts[i], wpts[i + 1]);
        const mx = p1[0] + p2[0];
        const my = p1[1] + p2[1];
        const len = Math.hypot(mx, my) || 1;
        perps.push([mx / len, my / len]);
      }
    }

    // one quad (two triangles) per step
    for (let i = 0; i < m - 1; i++) {
      const [ax, ay] = wpts[i];
      const [bx, by] = wpts[i + 1];
      const [anx, any] = perps[i];
      const [bnx, bny] = perps[i + 1];
      const at = tAt(wlen[i]);
      const bt = tAt(wlen[i + 1]);

      verts.push(ax + anx * half, ay + any * half, at, -1.0, 0.0);
      verts.push(ax - anx * half, ay - any * half, at, 1.0, 0.0);
      verts.push(bx + bnx * half, by + bny * half, bt, -1.0, 0.0);

      verts.push(ax - anx * half, ay - any * half, at, 1.0, 0.0);
      verts.push(bx - bnx * half, by - bny * half, bt, 1.0, 0.0);
      verts.push(bx + bnx * half, by + bny * half, bt, -1.0, 0.0);
    }

    return verts;
  }

  // Miter join — one quad, two triangles, split on the miter diagonal.
  //
  //   aConvex ─────────── mConvex        convex side (outside of the turn)
  //      │   ╲  tri A       │
  //      │      ╲           │
  //      │  tri B  ╲        │
  //   mConcave ───────── bConvex
  //
  // mConcave — where the concave-side edges cross. Both bodies already end here.
  // mConvex  — where the convex-side edges cross: the sharp miter point.
  // aConvex  — segA body end, convex side.   bConvex — segB body start, convex side.
  //
  // tri A (aConvex, mConvex, mConcave) lies on segA's edge lines → caps segA.
  // tri B (bConvex, mConvex, mConcave) lies on segB's edge lines → caps segB.
  // Past the miter limit the sharp point is dropped and the corner is bevelled.
  tessellateMiterJoin(segA: AbsPathSegment, segB: AbsPathSegment): number[] {
    const verts: number[] = [];
    const half = segA.options.thickness / 2;
    const t = segA.endT;
    const jx = segA.x1;
    const jy = segA.y1;

    const tA = this.unitEndTangent(segA);
    const tB = this.unitStartTangent(segB);
    const perpA = this.perpOfTangent(tA);
    const perpB = this.perpOfTangent(tB);

    // straight through (e.g. arc into line) — nothing to fill
    const turn = tA[0] * tB[1] - tA[1] * tB[0];
    if (Math.abs(turn) < 1e-4 && tA[0] * tB[0] + tA[1] * tB[1] > 0) return verts;

    const setback = this.setbackOf(segA.options.end, half);

    // edge point on side s: centre + s · perp · half.  s = +1 → side −1, s = −1 → side +1
    const sideOf = (s: number) => -s;
    const miterFor = (s: number): Point => {
      const pa: Point = [jx + s * perpA[0] * half, jy + s * perpA[1] * half];
      const pb: Point = [jx + s * perpB[0] * half, jy + s * perpB[1] * half];
      return this.lineIntersect(pa, tA, pb, tB) ?? pa;
    };

    // the convex side's edges meet past the join point along tA
    const mPlus = miterFor(1);
    const convex = (mPlus[0] - jx) * tA[0] + (mPlus[1] - jy) * tA[1] > 0 ? 1 : -1;
    const concave = -convex;
    const cs = sideOf(convex);
    const ks = sideOf(concave);

    const mConcave = miterFor(concave);
    const aConvex: Point = [jx - tA[0] * setback + convex * perpA[0] * half, jy - tA[1] * setback + convex * perpA[1] * half];
    const bConvex: Point = [jx + tB[0] * setback + convex * perpB[0] * half, jy + tB[1] * setback + convex * perpB[1] * half];

    if (setback > half * MITER_LIMIT) {
      // bevel: one triangle across the corner
      verts.push(aConvex[0], aConvex[1], t, cs, 1.0);
      verts.push(bConvex[0], bConvex[1], t, cs, 1.0);
      verts.push(mConcave[0], mConcave[1], t, ks, 1.0);
      return verts;
    }

    const mConvex = convex === 1 ? mPlus : miterFor(-1);

    verts.push(aConvex[0], aConvex[1], t, cs, 1.0);
    verts.push(mConvex[0], mConvex[1], t, cs, 1.0);
    verts.push(mConcave[0], mConcave[1], t, ks, 1.0);

    verts.push(bConvex[0], bConvex[1], t, cs, 1.0);
    verts.push(mConvex[0], mConvex[1], t, cs, 1.0);
    verts.push(mConcave[0], mConcave[1], t, ks, 1.0);

    return verts;
  }

  // Fill — centroid fan. Closed, convex (or mildly concave) paths only; [x, y] per vertex.
  tessellateFill(segments: AbsPathSegment[]): Point[] {
    if (!this.isClosed(segments)) return [];

    const outline: Point[] = [];
    for (const seg of segments) {
      const pts = this.segmentPoints(seg);
      // drop each segment's last point — the next segment starts there
      for (let i = 0; i < pts.length - 1; i++) outline.push(pts[i]);
    }
    if (outline.length < 3) return [];

    const cx = outline.reduce((s, p) => s + p[0], 0) / outline.length;
    const cy = outline.reduce((s, p) => s + p[1], 0) / outline.length;

    const verts: Point[] = [];
    for (let i = 0; i < outline.length; i++) {
      const a = outline[i];
      const b = outline[(i + 1) % outline.length];
      verts.push([cx, cy], [a[0], a[1]], [b[0], b[1]]);
    }
    return verts;
  }
}

// One shared instance — the role Angular's providedIn: 'root' played.
export const svgService = new SVGService();