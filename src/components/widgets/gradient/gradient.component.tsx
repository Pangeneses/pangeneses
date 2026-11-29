import { useEffect, useRef } from "react";

import styles from "./gradient.component.module.css";
import { type GradientStop } from "../../../services/svg.service";
import { GradientPathRenderer } from "./gradient.renderer";

interface GradientPathProps {
  canvasWidth: number;
  canvasHeight: number;
  path: string;
  stops: GradientStop[];
  thickness?: number;
  fill: [number, number, number, number];
  dpr?: number;
  debug?: boolean;
}

function GradientPath({
  canvasWidth,
  canvasHeight,
  path,
  stops,
  thickness = 6,
  fill,
  dpr = window.devicePixelRatio || 1,
  debug = false,
}: GradientPathProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<GradientPathRenderer>(null);

  // Mount / unmount — Angular's ngAfterViewInit + ngOnDestroy.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    rendererRef.current = new GradientPathRenderer(canvas);
    return () => {
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
  }, []);

  // Draw whenever an input changes — Angular's ngOnChanges.
  // Also redraw when the parent resizes, like the old ResizeObserver.
  useEffect(() => {
    const canvas = canvasRef.current;
    const renderer = rendererRef.current;
    if (!canvas || !renderer) return;

    const draw = () =>
      renderer.draw({
        canvasWidth,
        canvasHeight,
        path,
        stops,
        thickness,
        fill,
        dpr,
        debug,
      });

    const frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(draw);
    if (canvas.parentElement) observer.observe(canvas.parentElement);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [canvasWidth, canvasHeight, path, stops, thickness, fill, dpr, debug]);

  return <canvas ref={canvasRef} className={styles["gradient-path-canvas"]} />;
}

export default GradientPath;
