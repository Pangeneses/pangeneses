import { useLayoutEffect, useRef, useState } from "react";

import styles from "./frame.component.module.css";
import Border from "../border/border.component";

interface FrameProps {
  radius?: number;
  thickness?: number;
}

// Drop inside any positioned container: it fills the container, measures it,
// and draws the 3D border around it. Redraws whenever the container resizes,
// so containers that size themselves to their content work too.
function Frame({ radius = 24, thickness = 8 }: FrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => {
      const width = Math.round(el.clientWidth);
      const height = Math.round(el.clientHeight);
      setSize((s) => (s.width === width && s.height === height ? s : { width, height }));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles["frame-container"]}>
      {size.width > 0 && size.height > 0 && (
        <Border width={size.width} height={size.height} radius={radius} thickness={thickness} />
      )}
    </div>
  );
}

export default Frame;
