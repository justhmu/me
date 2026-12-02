import pageStyles from "../[slug]/page.module.css";
import ProjectHead from "../head";
import ProjectPager from "../pager";
import Conclusion from "./conclusion";
import SudokuGame from "./game";

export default function Dashboard() {
  return (
    <article className={pageStyles.article}>
      <ProjectHead slug="sudoku" />

      <div className={pageStyles.body}>
        <section>
          <h2>Once upon a time...</h2>
          <p>
            A software engineer was sitting up in bed solving a Sudoku puzzle on
            his phone going head to head with the love of his life. Who solves
            the puzzle faster? She does...every single time. Admitting defeat is{" "}
            <em>never</em> an option. So what does a software engineer do in
            that situation?
          </p>
        </section>
        <section>
          <h2>A Tale of Science and Engineering</h2>
          <p>
            When faced with a mechanical problem, a computer scientist develops
            a highly efficient algorithm to solve any variation of that
            problem...forever. The software engineer, however, remembers to Keep
            It Simple Stupid (KISS) because You Ain't Gonna Need It (YAGNI).
            With this compromise in mind, he opts to design a straightforward,
            unoptimized solution - a brute force algorithm that tests every
            possible number for every empty square. The <code>solveSudoku</code>{" "}
            function finds the first empty square, guesses numbers from 1 to 9,
            and with each guess recursively calls itself against the now smaller
            problem until there are no empty squares and checks that the board
            satisfies the Sudoku constraints. Backtrack if all of 1-9 fail.
            Done. Recursion makes the work quick and dirty. The computer
            scientist smacks the dust off his hands, but the software engineer
            shakes his finger and asks if it's really done.
          </p>
          <p>
            Basic analysis tells us that this approach results in an O(9
            <sup>n</sup>) runtime where <code>n</code> is the number of empty
            squares. This solution works when you have literally a handful of
            empty squares. A quick calculation reveals that even six empty
            squares results in a search space with 9<sup>6</sup> = 531,441
            entries. Even an "easy" Sudoku will take forever to solve under the
            brute force approach. This solution doesn't scale, and, right now,
            he <em>needs</em> to beat the person sitting next to him. Time to
            kiss YAGNI goodbye.
          </p>
          <p>
            The computer scientist kicks the software engineer out of his head
            and closes his eyes to concentrate. Foggy memories from CS 180 - the
            undergraduate algorithms class at UCLA - flash in and out of his
            mind. When he opens his eyes, he knows what he has to do. The search
            tree has to be pruned based on the three Sudoku constraints - each
            row, column, and sector must only use each number 1-9 once. After
            guessing the value of an empty square, check the constraints - if
            they are not satisfied, immediately proceed to the next number or
            backtrack after trying 9. Testing this optimization against an
            "easy" Sudoku with 43 empty squares, pruning reduces the search
            space from 9<sup>43</sup> down to 432. Testing against an empty
            board reveals an upper bound for the pruning enhanced algorithm -
            3195 iterations. The runtime goes from effectively "forever" to
            instantaneous for any Sudoku, even an empty board. Try it out for
            yourself below.
          </p>
        </section>
        <section>
          <h2>The Demo</h2>
          <p>
            This Sudoku UI is built with React.js, and so that it stays
            responsive the solve function runs in a web worker (separate
            thread). For the brute force algorithm, which would otherwise
            dominate the UI thread and then time out, the web worker is
            essential.
          </p>
          <SudokuGame />
        </section>
        <Conclusion />
      </div>

      <ProjectPager slug="sudoku" />
    </article>
  );
}
