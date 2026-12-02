import type { PropsWithChildren } from "react";
import classify, { type ClassifyArg } from "@/lib/classify";
import styles from "./data-table.module.css";

export default function DataTable(
  props: PropsWithChildren<{
    className?: ClassifyArg;
    headings: string[];
  }>,
) {
  const { children, className, headings } = props;
  return (
    <table className={classify(styles["data-table"], className)}>
      <thead>
        <tr>
          <th></th>
          {headings.map((c) => (
            <th key={c}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}
