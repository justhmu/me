import type { ReactNode } from "react";

import styles from "./linear-progress.module.css";

export default function LinearProgress(props: {
  progress: number;
  className?: string;
  children?: ReactNode;
}) {
  const { progress = 0.5, className, children } = props;
  return (
    <div
      className={[styles["linear-progress"], className]
        .filter((x) => x)
        .join(" ")}
    >
      <div
        className={styles.bar}
        style={{ height: `${(progress * 100).toFixed(3)}%` }}
      ></div>
      {children && <div className="content">{children}</div>}
    </div>
  );
}
