import CopyButton from "./CopyButton";

const REPO = "https://github.com/mobeloper/better-oss";

const steps = [
  ["Find", "Pick an issue that is free, small and worth your time."],
  ["Plan", "Check your repro and plan before you write code."],
  ["Ship", "Open a PR the maintainers will want to review."],
];

const pipeline = [
  "issue-scout",
  "issue-select",
  "repro-check",
  "plan-check",
  "pr-precheck",
];

const does = [
  ["Grades", "Each step is held to a written rubric before it goes out."],
  ["Drafts", "It writes the first version. You edit it."],
  ["Guards", "voice-guard checks outgoing comments; ship-gate runs before gh pr create."],
  ["Watches", "pr-monitor reads your open PR and drafts your next move."],
];

const doesNot = [
  ["Post for you", "You post every comment and open every pull request yourself."],
  ["Write to GitHub", "The monitor's gh access is a read-only allowlist in code."],
  ["Fail open", "If a hook crashes, the command is blocked."],
  ["Touch your settings", "Your files live in ~/.claude/better-oss/. It never edits settings.json."],
];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="bar">
        <a className="brand" href="#top">
          <img src="/icon.png" alt="" width="28" height="28" />
          better-oss
        </a>
        <nav aria-label="Primary">
          <a href="#install">Install</a>
          <a href="#how">How it works</a>
          <a href="#contribute">Contribute</a>
          <a href={REPO}>GitHub</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <p className="eyebrow">A Claude Code plugin</p>
          <h1>Reliable open source contributions.</h1>
          <p className="lede">
            Find, claim, plan and ship a pull request to someone else&apos;s
            repository, and hold every draft to a written rubric before it goes
            out. It grades and drafts. <strong>You post every word yourself.</strong>
          </p>
          <div className="actions">
            <a className="btn solid" href="#install">Install</a>
            <a className="btn" href={REPO}>View on GitHub</a>
          </div>
        </section>

        <section className="band" id="install">
          <h2>Install</h2>
          <div className="code">
            <code>npx better-oss-cli init</code>
            <CopyButton text="npx better-oss-cli init" />
          </div>
          <p className="note">
            Or inside Claude Code:{" "}
            <code>/plugin install better-oss --marketplace mobeloper/better-oss</code>
          </p>
          <p className="note">
            Needs Claude Code, Python 3.9+, git, and gh (logged in). Works with any language.
          </p>
        </section>

        <section className="grid3" aria-label="Find, plan, ship">
          {steps.map(([title, text], i) => (
            <article key={title}>
              <span className="num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </section>

        <section className="pipeline" id="how">
          <h2>One path, five checks</h2>
          <ol>
            {pipeline.map((name) => (
              <li key={name}>
                <code>{name}</code>
              </li>
            ))}
            <li className="end">your PR</li>
          </ol>
          <p className="note">
            Two hooks sit on the path (voice-guard and ship-gate), and a
            read-only monitor watches the PR once it is open.
          </p>
        </section>

        <section className="split">
          <div>
            <h2>It does</h2>
            <dl>
              {does.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="invert">
            <h2>It does not</h2>
            <dl>
              {doesNot.map(([t, d]) => (
                <div key={t}>
                  <dt>{t}</dt>
                  <dd>{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="cta" id="contribute">
          <h2>Contribute</h2>
          <p>
            Early, and moving. The roadmap is in the open and good first issues
            are labeled.
          </p>
          <div className="actions">
            <a
              className="btn solid-inv"
              href={`${REPO}/labels/good%20first%20issue`}
            >
              Good first issues
            </a>
            <a className="btn inv" href={`${REPO}/blob/main/CONTRIBUTING.md`}>
              Contributing guide
            </a>
            <a className="btn inv" href={`${REPO}/blob/main/docs/ROADMAP.md`}>
              Roadmap
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>
          Apache-2.0. Logo and artwork are not covered by that license; see{" "}
          <a href={`${REPO}/blob/main/BRANDING.md`}>BRANDING.md</a>.
        </p>
        <p>
          This site uses Vercel Web Analytics and Speed Insights, which count
          page views and measure load speed without cookies.
        </p>
        <p>
          better-oss is an independent open-source project. It is not
          affiliated with or endorsed by Anthropic. Claude and Claude Code are
          named only to describe the tool it plugs into.
        </p>
      </footer>
    </>
  );
}
