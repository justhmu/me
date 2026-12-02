import { Info } from "lucide-react";
import { useId } from "react";
import { Tooltip } from "react-tooltip";
import CircularProgress from "@/components/circular-progress";
import useEasingNumber from "@/hooks/useEasingNumber";
import styles from "./instrument.module.css";
import LinearProgress from "./linear-progress";

export interface DashboardInstrumentProps {
  title: string;
  value: number;
  prefix?: string;
  maxValue?: number;
  pType?: "circular" | "linear";
  unit?: string;
  decimals?: number;
  tooltip?: string;
}

export default function DashboardInstrument(props: DashboardInstrumentProps) {
  const {
    title,
    value,
    prefix,
    maxValue,
    pType = "circular",
    unit,
    decimals = 0,
    tooltip,
  } = props;

  const v = useEasingNumber(value);
  const tooltipId = useId();

  return (
    <>
      <div className={styles.instrument}>
        {maxValue &&
          (pType === "circular" ? (
            <CircularProgress
              className={styles["circular-progress"]}
              progress={value / maxValue}
            />
          ) : (
            <LinearProgress
              className={styles["linear-progress"]}
              progress={value / maxValue}
            />
          ))}
        <div className={styles.title}>{title}</div>
        {prefix && <div className={styles.prefix}>{prefix}</div>}
        <div className={styles.value}>{v.toFixed(decimals)}</div>
        {unit && <div className={styles.unit}>{unit}</div>}
        {tooltip && (
          <Info id={tooltipId} className={styles["tooltip-anchor"]} />
        )}
      </div>
      <Tooltip
        anchorSelect={`#${tooltipId}`}
        className={styles.tooltip}
        content={tooltip}
        disableStyleInjection={true}
      />
    </>
  );
}
