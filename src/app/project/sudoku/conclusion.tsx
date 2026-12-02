"use client";

import { useState } from "react";
import styles from "./conclusion.module.css";

export default function Conclusion() {
  const [showLesson, setShowLesson] = useState(false);

  return (
    <section>
      <h2>Happily Ever After?</h2>
      <p>
        Having produced a solution that scales to every Sudoku problem possible,
        the software engineer puts down his laptop and retires from the
        game...forever. He walks out of the room triumphantly, but did he lived
        happily ever after? Something didn't feel right. Wasn't this a win? He
        created an ultra low latency solution that scales to every possible
        version of the problem. That he did, but, in his zeal, as is often the
        case, it seems the software engineer had forgotten something
        important...or perhaps someone. Somewhere in this tale, there is a{" "}
        <button
          className={styles["lesson-button"]}
          type="button"
          onClick={() => setShowLesson(true)}
        >
          lesson
        </button>{" "}
        to be learned.
      </p>
      {showLesson && (
        <div className={styles.moral}>
          <h2>The Moral of the Story</h2>
          <p>
            In our quest to build a better world through technology, science,
            and engineering, it would behoove us to remember that we are
            creating a world for people. When technology replaces people, takes
            away work that is healthy or enjoyable for humans to do, when
            technology separates and isolates people instead of uniting them, we
            should stop to think, "We can do this, but should we do this? Will
            this be good for people?" If we engineer superior systems that scale
            to the world and beyond, but in the process we forget about people,
            those whom we love, those who we pass by every day, our rivals, and
            even our enemies, is that truly <em>success</em>?
          </p>
        </div>
      )}
    </section>
  );
}
