/* eslint-disable react/no-unescaped-entities */
import WritingShell from '@/components/WritingShell';

export default function DoesAIEnableEverything() {
  return (
    <WritingShell>
      <div className="space-y-10">
{/* meta */}

          <section className="space-y-2">
            <p className="text-[14px] tracking-[0.25em] text-[var(--ink-muted)]">
              Issue 008 — December 20, 2026
            </p>
            <h1 className="text-[var(--ink)] text-[2rem] font-bold tracking-tight">
              Does AI Enable Everything?
            </h1>
          </section>


        {/* body */}

          <section className="space-y-4 leading-relaxed">
            <p>
              A friend of mine is building a hiring platform. His whole pitch is that LeetCode, HackerRank, and
              every online assessment are useless now, and the only thing that still measures technical ability is
              a timed build. Give someone a task and a clock, see what they ship.
            </p>
            <p>
              We argued about it for an hour, and it pushed me into a bigger question I haven't been able to
              shake. With how good AI is at technical work now, can anyone do any technical job? Drop a business
              major into trading at Jane Street or research at Anthropic tomorrow. Give them unlimited models to
              code, think, and run their workflows. Could they figure it out?
            </p>
            <p>
              My gut said yes. That's what scared me.
            </p>
            <p>
              Because the case for yes is real. I see 16-year-olds who have never touched LeetCode vibecode
              something into production faster than people who've written code by hand for years. Implementation
              used to be the barrier. It isn't anymore. If I were hiring for a startup tomorrow, I wouldn't screen
              for dynamic programming or sliding windows. I'd want someone who ships.
            </p>
            <p>
              But here's where I pushed back on him. Say me and two friends all get the same timed challenge:
              build Wordle. Clock running, AI in hand. We'd all hand in the same app. Same grid, same colors, same
              logic. A timed build with a measurable answer stops measuring anything once everyone can reach the
              answer. If everyone passes the test, the test isn't a verifier anymore.
            </p>
            <p>
              The only way to separate us is to make the task ambiguous. Build me something. Anything. Now the
              differences show up, because now there's a decision to make before there's any code to write.
            </p>
            <p>
              That's the part I keep coming back to. AI enables anything with a checkable answer. It gets weaker
              exactly where the answer isn't checkable.
            </p>
            <p>
              I spent my summer at Intel building an evaluation suite, and the implementation side was where AI
              crushed it. Harness code, wiring up metrics, scaffolding tests, all faster than I ever could have
              done alone. But the job wasn't the implementation. The job was deciding. Haystack, DeepEval, or
              RAGAS? AI can summarize the docs for all three. It can't tell me which one actually works best for
              our corpus, because that answer doesn't exist anywhere until someone runs it and interprets it. It
              only knows the data it's given, and if that data misrepresents anything, it's confidently wrong.
            </p>
            <p>
              Debugging was worse. When the eval metrics started looking off, the AI would find something wrong
              and cite it, and sometimes it was a real problem, just not the problem. It had no idea whether the
              drop came from a PR shipped two months earlier, because it didn't know the project had a history. I
              had to hold that. Every conversation, I was re-explaining what changed in June, what we decided in
              July, what my manager cared about now. I was the memory layer. The project lived in my head, and the
              AI only ever saw the slice I pasted in. (That was the core Intel problem. Pun fully intended.)
            </p>
            <p>
              So what actually moved? The barrier went from doing to knowing. Knowing which of three plausible
              tools fits your problem. Knowing that a broken metric might be a two-month-old change and not
              today's bug. Knowing what your manager actually cares about after the third meeting where it quietly
              changed. It's the same thing I wrote about in The Verifier Is the Product, just from the other side.
              The model generates. Somebody still has to be able to tell.
            </p>
            <p>
              And here's the twist. AI also makes that kind of knowing cheaper to build. A business major can
              learn trading or retrieval evals faster than any generation before them. So the differentiator isn't
              the degree or the years of experience. It's whether you go deep enough to have actual judgment, or
              stop the second the thing runs. AI makes depth cheaper to get and easier to skip. Most people skip.
            </p>
            <p>
              So for my friend's platform, and for anyone hiring right now, I don't think the test is "can you
              build Wordle in 45 minutes." It's "here's something messy with no right answer, what do you do
              first, and why." I want people who ship fast and can tell when the thing they shipped is wrong. The
              engineer with 20 years of backend and the 16-year-old vibecoder each have half of that. The person
              with both wins.
            </p>
            <p>
              Does AI enable everything? It enables the doing. For now, it doesn't enable the knowing. And "for
              now" is carrying that whole sentence. I spent a summer being the memory for a system that couldn't
              hold its own history. Someone's going to fix that, maybe soon. When they do, I honestly don't know
              what's left that's mine.
            </p>
          </section>


        {/* closing */}

          <section className="border-t border-[var(--rule)] pt-6 space-y-3">
            <p className="text-[14px] tracking-[0.2em] text-[var(--ink-muted)] pt-2">
              — Vaibhav Hariram
            </p>
          </section>


        {/* footer nav */}

          <section className="border-t border-[var(--rule)] pt-6">
            </section>
      </div>
    </WritingShell>
  );
}
