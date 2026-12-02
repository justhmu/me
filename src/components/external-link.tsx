import { ExternalLink as Icon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./external-link.module.css";

export default function ExternalLink(props: {
  children: ReactNode;
  href: string;
}) {
  const { children, ...passthrough } = props;

  return (
    <a
      className={styles["external-link"]}
      target="_blank"
      rel="noopener noreferrer"
      {...passthrough}
    >
      {children}
      <span className={styles.icon} aria-hidden="true">
        <Icon />
      </span>
      <span className={styles["screen-reader-only"]}>(opens in a new tab)</span>
    </a>
  );
}
