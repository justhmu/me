import DataTable from "@/components/data-table";
import styles from "@/components/data-table.module.css";
import ExternalLink from "@/components/external-link";
import classify from "@/lib/classify";
import data from "./data.json";
import type { Data } from "./types";

export default function BenchmarkDataTable() {
  const { contenders, benchmarks } = data as Data;
  return (
    <DataTable className={styles["benchmark-data-table"]} headings={contenders}>
      {benchmarks.map(({ name, results }) => {
        let baseRps: number;
        return (
          <tr key={name}>
            <th>{name}</th>
            {results.map(({ contender, rps = 0, technology, href }, index) => {
              if (!baseRps) {
                baseRps = rps;
              }

              const delta = rps ? (100 * (rps - baseRps)) / baseRps : 0;

              return (
                <td key={`${contender}-${technology}`}>
                  {rps ? (
                    <>
                      <span className={styles.rps}>
                        <span className={styles.value}>
                          {rps.toLocaleString()}
                        </span>{" "}
                        req/s
                      </span>
                      <br />
                      {rps ? (
                        <span
                          className={classify(
                            styles.delta,
                            delta > 0
                              ? styles.positive
                              : delta < 0
                                ? styles.negative
                                : null,
                          )}
                        >
                          {delta > 0 ? "+" : null}
                          {index === 0 ? "(baseline)" : `${delta.toFixed(2)}%`}
                        </span>
                      ) : null}
                      <br />
                    </>
                  ) : null}
                  {href ? (
                    <ExternalLink href={href}>{technology}</ExternalLink>
                  ) : (
                    technology
                  )}
                </td>
              );
            })}
          </tr>
        );
      })}
    </DataTable>
  );
}
