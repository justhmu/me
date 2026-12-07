import ExternalLink from "@/components/external-link";
import projectStyles from "../[slug]/page.module.css";
import ProjectHead from "../head";
import ProjectPager from "../pager";
import BenchmarkDataTable from "./benchmark-data-table";
import Conclusion from "./conclusion";

export default function Dashboard() {
  return (
    <article className={projectStyles.article}>
      <ProjectHead slug="runtime-showdown" />

      <div className={projectStyles.body}>
        <section>
          <h2>Introduction</h2>
          <p>
            I recently came across a claim that Bun was significantly more
            performant than both Node.js and Deno in a JS-based web service
            comparison, and I was intending to verify that claim. As I was
            thinking about the benchmark, I was also interested in pursuing a
            role which required X years of experience with a programming
            language I have virtually no experience with. That led to a shower
            thought - why limit the showdown to JS only? In an ideal software
            engineering world, we have no such limitation. We choose the
            technology that generates the most value for the business and we
            pivot quickly when technology changes later. Every advantage we fail
            to take becomes an opportunity a competitor can take advantage of.
            Consider:
          </p>
          <ul>
            <li>
              <ExternalLink href="https://bun.com/blog/bun-in-rust">
                Bun was rewritten from Zig to Rust
              </ExternalLink>
              .
            </li>
            <li>
              <ExternalLink href="https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/">
                TypeScript v7 was rewritten from JavaScript to Go
              </ExternalLink>
              .
            </li>
            <li>
              While TypeScript 7 was still stabilizing, an independent developer
              casually spent{" "}
              <ExternalLink href="https://github.com/pingdotgg/ts-rust#how-did-this-go">
                half a million US dollars in LLM tokens to rewrite TS into Rust
              </ExternalLink>
              .
            </li>
          </ul>
          <p>
            Each rewrite nets an order of magnitude in performance gains with
            corresponding benefits to a business' operating cost or scaling
            capability depending on which way you want to look at it. These
            developments usually also improve upon the developer experience
            and/or have benefits to CI/CD. The agentic developments may have
            been AI lab PR stunts, but the results are real and significant.
            This "is a thing" now, and it's time for software engineering to
            loosen our focus on language X, framework Y, and system Z and
            instead to continuously migrate to the best tool for the job. If we
            don't, someone else will. For that reason, this comparison has been
            extended to various language runtimes, and I will do the science
            without agentic stunts.
          </p>
        </section>
        <section>
          <h2>Applying the Scientific Method</h2>

          <h3>Problem</h3>
          <p>
            What tech stack is the most performant for a generic web service and
            which parts are the slowest parts of the app?
          </p>

          <h3>Hypothesis</h3>
          <p>
            The word on the street (based on rumors from the 2000's) says that
            "JavaScript is slow". Let's see if JS can escape it's own historical
            limitations and establish a new reputation.
          </p>

          <h3>Procedure</h3>
          <ol>
            <li>
              Start the app within a Docker Linux container pinned to one
              specific CPU core (<code>--cpuset-cpus="0"</code>). As much as
              possible, we want a repeatable, apples to apples comparison.
              Containerizing and pinning to a single core minimizes differences
              between testing platforms and advantages each runtime's execution
              model has against specific CPU counts. In that spirit, Python
              uvicorn should be executed with <code>--workers 4</code> to match
              Node.js's default <code>UV_THREADPOOL_SIZE</code> -- or vice
              versa.
            </li>
            <li>
              Poll the server until it is ready, i.e. it returns a single
              successful response. We do not want to count errors while the app
              is still initializing. It has been claimed repeatedly (
              <ExternalLink href="https://kanopylabs.com/blog/bun-vs-nodejs-vs-deno-javascript-runtimes">
                1
              </ExternalLink>
              ,{" "}
              <ExternalLink href="https://www.kunalganglani.com/blog/bun-vs-node-performance-2026">
                2
              </ExternalLink>
              ,{" "}
              <ExternalLink href="https://dev.to/alexcloudstar/bun-vs-nodejs-is-it-time-to-switch-in-2026-5821">
                3
              </ExternalLink>
              ,{" "}
              <ExternalLink href="https://mkabumattar.com/blog/post/bun-vs-nodejs-production-performance-comparison/">
                4
              </ExternalLink>
              , ...) that Bun's cold start advantage over Node.js is
              significant, and this step attenuates against that advantage.While
              it may seem unfair to Bun, this comparison is not strictly
              concerned with specific serverless scenarios, but steady state
              (warm) performance. On the other hand, this comparison is
              concerned with production performance, and each runtime will be
              built using every advantage they have. For example, Bun benchmarks
              will be compiled into a single-file executable with{" "}
              <code>--aot</code> and <code>--trim</code> to produce the most
              aggressively optimized executable.
            </li>
            <li>
              Simulate N concurrent users generating 5 requests per second for
              30 second runs, ramping up in 250 user increments until the app
              can no longer deliver a 99.99% success rate. The last successful
              run's RPS is recorded as the result. When the app starts to error,
              it is no longer delivering an acceptable level of service.
            </li>
          </ol>

          <h3>Benchmarks</h3>
          <p>
            The following data was collected on an M1 MacBook Pro (8P/2E cores,
            16GB RAM, OSX 27.2.1).
          </p>
          <div className={projectStyles.scroller}>
            <BenchmarkDataTable />
          </div>

          <h3>Analysis</h3>
          <p>
            The <strong>HTTP benchmark</strong> is a simple service that always
            responds with "Hello World" in plain text. This is largely a test of
            the runtime's HTTP implementation. Since every request goes through
            the HTTP module, this is a critical path. Node.js performs
            admirably, only lagging behind top competitors by 10-15%. Python
            shamefully lags behind even Node.js. Go take the crown here riding
            on its green threads.
          </p>
          <p>
            The <strong>framework benchmark</strong> adds routing magic, JSON
            serialization, and framework overhead on top of the contender's HTTP
            implementation. This benchmark doesn't use any advanced routing
            features, and the framework isn't technically necessary, so the
            benchmark exposes framework overhead that doesn't necessarily add
            value. The JS standard, Node.js + express.js, is now lagging
            noticeably behind, up to 40% behind Bun + Hono. Legacy architecture
            locked in by its massive user base is unable to keep up with the
            modern, lightweight approach.
          </p>
          <p>
            The <strong>database benchmark</strong> brings into the equation the
            cost of persistent state, the minimal network latency of a Docker
            container accessing a DBMS on the host system across a virtual
            network boundary, and the overhead of an async fulfillment for the
            database request. The mock endpoint is designed to query for and
            return a single, random social media post. Every contender loses
            about 60% of its base throughput here. Bun narrowly claims top
            throughput with its native SQL bindings which run Rust or C++ under
            the hood. The standard Node.js stack is now 30-35% behind other
            options, while Python crawls along struggling to keep up. The cost
            of IPC is real. I had briefly toyed with building this benchmark
            using SQLite so that the data access occurs in-proc and overall
            performance was significantly closer to the framework result.
            However, this is not how we scale applications today, so I have
            excluded those results. Perhaps someday in-proc design will cycle
            back in, and we'll call it "monoproc" architecture. Remember, I said
            it first.
          </p>
          <p>
            If data access and network latency typically dominate the runtime
            and determine throughput, as the data clearly supports, why do the
            HTTP and framework benchmarks still matter? Cloudflare workers led
            the world in 2023{" "}
            <ExternalLink href="https://blog.cloudflare.com/workers-pricing-scale-to-zero">
              billing only for active CPU time
            </ExternalLink>
            . Subsequently, other Cloud providers have followed suit (
            <ExternalLink href="https://vercel.com/fluid">Vercel</ExternalLink>,{" "}
            <ExternalLink href="https://docs.fastly.com/products/compute">
              Fastly
            </ExternalLink>
            ). If this is the future of serverless pricing, or if you are
            building server-based architecture, the earlier benchmarks measure
            exactly what you're paying for. Cost and efficiency will always be
            pillars of engineering, but whether they are in the foreground or
            background will depend on the merry-go-round cycles of technological
            advancement.
          </p>
          <p>
            The <strong>cache benchmark</strong> attempts to recover throughput
            lost to database access through a cache-aside pattern. There is at
            least a perception that a cache can dramatically improve
            performance, so let's see how true it is. The application checks the
            cache and returns a hit. On a miss, it reads the database and caches
            the value. The data shows that approximately 60% of throughput was
            lost to database access, but in this case the cache only recovers
            around 5% of the lost performance. Why so little? The benefit of the
            cache is more nuanced:
          </p>
          <ol>
            <li>
              Work that would otherwise be destined for the database can be
              absorbed by the cache freeing the database to do other work. That
              kind of benefit isn't quite captured by this benchmark where the
              database isn't doing any other work except to answer the same
              request.
            </li>
            <li>
              The result of frequently requested, <em>expensive</em> work can be
              cached, and answering those requests from a cache can save a lot
              of CPU and increase throughput.
            </li>
          </ol>
          <p>
            This benchmark demonstrated that, in this case, accessing database
            row by primary key is apparently not expensive relative to accessing
            those results from a cache. Caching only improve throughput by 5%.
            If anything this is a testament to the performance of modern
            databases. It also serves as a good reminder to benchmark and
            confirm peformance benefits instead of assuming. Caching is{" "}
            <em>not always</em>{" "}
            <ExternalLink href="https://md-imran-sheikh.medium.com/from-slow-to-lightning-fast-the-magic-of-caching-724ec2b3dd60">
              magically faster than accessing a database
            </ExternalLink>
            , and IPC is still expensive compared to in-proc work.
          </p>
        </section>
        <Conclusion />
      </div>

      <ProjectPager slug="runtime-showdown" />
    </article>
  );
}
