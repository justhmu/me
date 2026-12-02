import projectStyles from "../[slug]/page.module.css";
import ProjectHead from "../head";
import ProjectPager from "../pager";
import Conclusion from "./conclusion";
import SudokuGame from "./game";

export default function Dashboard() {
  return (
    <article className={projectStyles.article}>
      <ProjectHead slug="sudoku" />

      <div className={projectStyles.body}>
        <section>
          <h2>A Tale of Science and Engineering</h2>
          <p className={projectStyles["fairy-tale"]}>
            <span className={projectStyles["first-letter"]}>O</span>
            nce upon a time...a software engineer was sitting up in bed solving
            a Sudoku puzzle on his phone going head to head with the love of his
            life. Who solves the puzzle faster? She does...every single time.
            Admitting defeat is <em>never</em> an option. So what does a
            software engineer do in that situation?
          </p>
        </section>
        <section>
          <h2>The Demo</h2>
          <p>
            He builds a Sudoku solver starting with a working Sudoku board. This
            UI is built with React.js within a Next.js (this) site. So that the
            UI stays responsive the solve functions run within a web worker
            (separate thread). Otherwise, the UI hangs while the algorithm is
            running on the main thread, preventing updates such as showing
            toasts and disabling any kind of interactivity. For the brute force
            algorithm, which would lock up the UI until it hit the time out, the
            web worker is essential.
          </p>
          <SudokuGame />
        </section>
        <section>
          <h2>Brute Force Search Algorithm</h2>
          <p>
            When faced with a mechanical problem, a computer scientist develops
            a highly efficient algorithm to solve any variation of that
            problem...forever. The software engineer, however, remembers to Keep
            It Simple Stupid (KISS) because You Ain't Gonna Need It (YAGNI).
            With both directives in mind, he opts to design a straightforward,
            unoptimized solution - a brute force algorithm that tests every
            possible number for every empty square:
          </p>
          <ol>
            <li>Find the first empty square.</li>
            <li>
              If an empty square is found,
              <ol>
                <li>Guess a value for the square (1 through 9).</li>
                <li>
                  With each guess recursively calls itself against the now
                  smaller problem.
                </li>
              </ol>
            </li>
            <li>
              If there are no empty squares, check if the board satisfies the
              Sudoku constraints. If no, then the board has no solution. If yes,
              then the board is solved!
            </li>
          </ol>
          <p>
            Done. Recursion makes the work quick and dirty. The computer
            scientist smacks the dust off his hands, but the software engineer
            shakes his finger and asks if it's really done.
          </p>
          <p>
            Basic analysis tells us that this approach results in an{" "}
            <code>
              O(9
              <sup>n</sup>)
            </code>{" "}
            runtime where <code>n</code> is the number of empty squares. This
            solution works when you have literally a handful of empty squares. A
            quick calculation reveals that even six empty squares results in a
            search space with 9<sup>6</sup> = 531,441 entries. Even an "easy"
            Sudoku will take forever to solve under the brute force approach.
            This solution doesn't scale, and, right now, he <em>needs</em> to
            beat the person sitting next to him. Time to kiss YAGNI goodbye.
          </p>
          <h2>Search Space Pruning Algorithm</h2>
          <p>
            The computer scientist kicks the software engineer out of his head
            and closes his eyes to concentrate. Foggy memories from CS 180 - the
            undergraduate algorithms class at UCLA - flash in and out of his
            mind. When he opens his eyes, he knows what he has to do. The search
            tree has to be pruned based on the three Sudoku constraints - each
            row, column, and sector must only use each number 1-9 once. After
            guessing the value of an empty square, check the constraints - if
            any one constraint is violated, immediately proceed to the next
            number or backtrack after guessing 9. Testing this optimization
            against an "easy" Sudoku with 43 empty squares, pruning reduces the
            search space from 9<sup>43</sup> down to 432. Testing against an
            empty board reveals an upper bound for the pruning enhanced
            algorithm - 3195 iterations. The runtime goes from effectively
            "forever" to instantaneous for any Sudoku, even an empty board.
          </p>
        </section>
        <section>
          <h2>Solve Like a Human</h2>
          <p>
            In the current age of AI where we emulate the capabilities of
            humans, it seems appropriate to include another algorithm which
            solves the Sudoku puzzle as a human would. Unlike the brute force
            algorithm and the pruning algorithm which are guessing at solutions
            and backtracking when it determines the guess was wrong, the
            human-like algorithm does not guess. Instead it attempts to find
            squares which have only one possible value, sets that value, and
            repeats the process. It gets stuck on puzzles that require you to
            guess (see Hard Board). The key differences between the machine
            oriented algorithm and the human oriented algorithm ironically does
            not come down to runtime, but rather, the human algorithm is more
            complex:
          </p>
          <ul>
            <li>it has more parts and steps</li>
            <li>it has approximately 3x the lines of code</li>
            <li>
              it utilizes a variety of of data structures and more memory in
              general
            </li>
          </ul>
          <p>
            The complexity of the human Sudoku algorithm bears a similarity to
            LLM-based systems such as chatbots, image generation, and the like.
            There are many parts to such systems, especially when you consider
            retrieval augmented generation and the variety of databases that
            might be accessed in the process. High quality models are often
            multiple gigabytes in size. Compared to other algorithms that's a
            ridiculous level of memory usage. All of this ultimately reflects
            the complexity of the human mind. We may not be as fast as computers
            at raw arithmetic, but we have a vast memory array, the ability to
            obtain additional data (e.g. learning from others, reading books,
            doing science), and a variety of thought processes that we chain
            together in order to solve the problems before us. This gives us a
            hint in our pursuit of AI and the dream of AGI. It should also
            boggle our minds - yes, our mind is boggled by its own
            complexity...let that sink in, and then let's get back to the story.
          </p>
        </section>
        <Conclusion />
      </div>

      <ProjectPager slug="sudoku" />
    </article>
  );
}
