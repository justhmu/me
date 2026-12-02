export interface Result {
  contender: string;
  rps?: number;
  technology: string;
  href: string;
}

export interface Benchmark {
  name: string;
  results: Result[];
}

export interface Data {
  contenders: string[];
  benchmarks: Benchmark[];
}
