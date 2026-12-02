import projectStyles from "../[slug]/page.module.css";
import ProjectHead from "../head";
import ProjectPager from "../pager";
import KeyPerformanceIndicators from "./key-performance-indicators";

export default function Dashboard() {
  return (
    <article className={projectStyles.article}>
      <ProjectHead slug="dashboard" />

      <div className={projectStyles.body}>
        <section>
          <h2>Motivation</h2>
          <p>
            An analytics team with a company that was known for its eCommerce
            was seeking an engineer to join. I was interested but it had been a
            while since I built a statistical dashboard, so I wanted to create a
            proof of concept. I saw this as an opportunity to utilize pure,
            modern CSS and SVG on top of React.js. Unlike supplementary
            technologies that have been superceded, core web technologies are
            here to stay and at times they evolve enough to subsume their
            would-be replacements. Barring more specialized UIs, do we still
            need JS animation libraries? Do CSS preprocessors like SASS and LESS
            or frameworks like Tailwind still earn their place in our build
            pipelines? Let us find out (conclusion at the bottom).
          </p>
        </section>
        <section>
          <h2>Product</h2>
          <p>
            This dashboard helps users understand and grow their eCommerce
            through key performance indicators. It (as well as the entire
            portfolio) has been built using React.js, CSS, and SVG.
          </p>
          <p>
            Native CSS variables enable consistency and semantic styling
            throughout the app. CSS functions further enable meaningful variants
            and combinations of those variables. Nesting enables the developer
            to avoid unnecessary repetition when creating multiple layered
            rules.
          </p>
          <p>
            SVG provides vector graphics which can be subjected to CSS styling
            and manipulation by React.js. In this dashboard, the circular
            progress bars are SVG circles styled by CSS with their length
            controlled through React.js state.
          </p>
          <p>
            These now native features enable pure CSS to combine with SVG and
            React.js to become a powerful UI language for software applications.
          </p>
          <KeyPerformanceIndicators />
        </section>
        <section>
          <h2>Conclusion</h2>
          <p>
            After building the PoC, I believe we no longer require the services
            of CSS preprocessors such as SASS and LESS nor frameworks such as
            Tailwind. Native CSS variables, functions, and nesting provide the
            key benefits previously exclusive to preprocessors and frameworks. I
            reserve judgment on Next.js' CSS modules since it minimizes payload
            size via code splitting. Otherwise, modern CSS and SVG stand strong
            on their own.
          </p>
        </section>
      </div>

      <ProjectPager slug="dashboard" />
    </article>
  );
}
