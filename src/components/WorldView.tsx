import { useEffect, useRef } from "react";
import { createWorld } from "../world/createWorld";
import styles from "./WorldView.module.css";

export function WorldView() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const world = createWorld(container);
    return () => world.dispose();
  }, []);
  return <div ref={containerRef} className={styles.world} />;
}
