import classify from "@/lib/classify";
import styles from "./spinner.module.css";

export default function Spinner(props: { className?: string }) {
  const { className } = props;

  return (
    <span
      className={classify(styles["loader-dna-ladder"], className)}
      role="status"
      aria-label="Loading"
    ></span>
  );
}
