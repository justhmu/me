"use client";

import { useState } from "react";
import ExternalLink from "@/components/external-link";
import styles from "./conclusion.module.css";

export default function Conclusion() {
  const [showLesson, setShowLesson] = useState(false);

  return (
    <section>
      <h2>Conclusion</h2>
      <p>
        While Node.js itself has come a long way, we can see that modern
        runtimes and frameworks have clearly surpassed the Node.js + express.js
        standard. The old snake, Python, is getting tired as well. While it has
        a strong AI ecosystem, Python likely needs a re-evaluation using newer,
        high performance components such as{" "}
        <ExternalLink href="https://docs.astral.sh/uv/">uv</ExternalLink> and{" "}
        <ExternalLink href="https://github.com/emmett-framework/granian">
          granian
        </ExternalLink>
        . Rust is poised to become the underlying foundation of web services,
        and here it boosts Bun to the peak of performance while making certain
        security guarantees under the hood. The future is looking bright for
        JavaScript, and Bun shatters the "JavaScript is slow" stereotype in a
        set of benchmarks that don't even utilize one of Bun's greatest
        advantages - cold start latency. The future is bright outside of
        JavaScript as well. Bun, Go, and .NET are all highly competitive with
        each other, and the choice will depend on other factors such as
        ecosystem.
      </p>
      <figure>
        <blockquote>
          What’s in a name? That which we call a rose
          <br />
          By any other name would smell as sweet;
        </blockquote>
        <hr />
        <figcaption>
          <strong>Juliet</strong>, in William Shakespeare's{" "}
          <cite>Romeo and Juliet</cite> (Act II, Scene ii)
        </figcaption>
      </figure>
      <p>
        What's in a software stack? That which we call a service with any other
        stack would perform as well. We don't have to be divided by software
        stacks. Think of the technological romances that have been tragically
        prevented by our legacy mindset. The tech world is starting to move fast
        again due in part to agentic software development, and{" "}
        <button
          className={styles["lesson-button"]}
          type="button"
          onClick={() => setShowLesson(true)}
        >
          the best software company and their engineers
        </button>{" "}
        will be the ones who can adapt just as quickly to make the most of it.
      </p>
      {showLesson && (
        <div className={styles.moral}>
          <h2>Software Engineering in 2027 and beyond</h2>
          <p>
            I have for a long time felt that software companies have a lot of
            legacy processes in that we are locking in to specific technologies
            and programming languages rather than strong computer science
            fundamentals and a flexible, business-value-first approach to
            technology usage. Let me explain:
          </p>
          <ul>
            <li>
              Excellent computer science fundamentals span all technologies and
              programming languages. I recall one of my first Computer Science
              professors at UCLA discussing why they teach introductory CS using
              C++ rather than Java. The professor's main point was that the
              specific language is not important compared to the CS theory,
              which will remain relevant "forever". Many years and multiple
              career roles later, I strongly agree with this thinking.
              Technologies come and go, and, if you are able to see past the
              marketing, you will see that there is a cycle of established CS
              theory being applied to produce these technological eras. CS
              fundamentals enable the engineer to quickly grok the strengths and
              weaknesses of any language, technology, or platform because they
              fit into theoretical patterns he is already familiar with. He will
              find the best solution and prove it with empirical data.
            </li>
            <li>
              Technologies are ephemeral. Hardware capabilities have multiplied.
              Programming languages evolve and new ones are occasionally born
              with specific advantages, frameworks have matured and then aged
              out, being superceded by better ones built on the latest
              technology. The best software companies will adopt new
              technologies in order to harness the business value.
            </li>
            <li>
              Agentic software development greatly attenuates the value of
              specific expertise and shifts the key skill of the software
              engineer toward his theoretical foundations. You can instruct the
              coding agent to develop a product within the given codebase and
              the chosen technologies, and the agent will conjure up the
              specific expertise in order to complete the task. After designing
              and maintaining the agentic development loop, the software
              engineer's other main task is code review. He provides
              senior-level oversight in order to ensure correctness,
              performance, and security...for any software technology, library,
              or language.
            </li>
          </ul>
          <p>
            I can easily imagine a software company that does not commit to
            specific technologies. They are continuously building on and
            migrating to the best technologies in order to maximize business
            value. They have no intention of ever being outdone or phased out. I
            have this vision because I have sought to be that kind of software
            engineer and I have carried and tested that attitude in my own
            companies and projects. I have very little production experience
            with Python, Go, and modern .NET, but I believe I have done due
            diligence here in a few short days to develop benchmarks reflecting
            production level performance. Engineers who have{" "}
            <ExternalLink href="https://www.youtube.com/watch?v=g8vHhgh6oM0">
              The Knack
            </ExternalLink>{" "}
            will build production grade software using the latest technology.
            That's just how they're wired.
          </p>
        </div>
      )}
    </section>
  );
}
