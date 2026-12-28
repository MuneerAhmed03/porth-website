import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  WifiOff,
  HardDrive,
  MessagesSquare,
  FolderOpen,
  Sparkles,
  Smartphone,
  ChevronDown,
  Check,
} from "lucide-react";
import { Command, CopyPromptButton } from "./command";
import { SiteHeader, SiteFooter, repo, setupPrompt } from "./chrome";

const examples = [
  {
    id: "expense",
    title: "Expense tracker",
    caption: "Log daily spending and watch your monthly budget.",
    prompt:
      "Build an offline expense tracker as an Android app using Porth. Track daily spending, categories, and a monthly budget saved locally on the device. Run npm install porth-core && npx porth skill install, read the installed skill, and follow its instructions to build my app.",
  },
  {
    id: "workout",
    title: "Workout log",
    caption: "Track sets, reps, and weights between rests.",
    prompt:
      "Build an offline workout log as an Android app using Porth. Log exercises, sets, reps, and weights with workout history saved locally on the device. Run npm install porth-core && npx porth skill install, read the installed skill, and follow its instructions to build my app.",
  },
  {
    id: "reading",
    title: "Reading journal",
    caption: "Jot down pages and see your weekly pace.",
    prompt:
      "Build an offline reading journal as an Android app using Porth. Track books, daily pages, and weekly reading progress saved locally on the device. Run npm install porth-core && npx porth skill install, read the installed skill, and follow its instructions to build my app.",
  },
];

const faqs = [
  {
    q: "How much does Porth cost?",
    a: "Porth is free to use. The porth-core and porth-cli npm packages and the Docker builder image are all free. Your coding agent may have its own subscription or usage costs.",
  },
  {
    q: "Is Porth open source?",
    a: "The source code is publicly viewable on GitHub, though the repositories and npm packages do not declare a software license yet, so we don’t call it open source.",
  },
  {
    q: "Does it work with Claude and Codex?",
    a: "Yes. It works with Claude Code, Codex, and any AI coding agent that can read files and run terminal commands. The skill installer detects Claude Code and Codex automatically.",
  },
  {
    q: "Do I need coding experience?",
    a: "No Android or mobile coding experience is needed. You just need Node.js, Docker, and comfort opening a folder in your coding agent.",
  },
  {
    q: "Can I use a chat share link instead of project files?",
    a: "No. Export or download your source files into a local folder first. Existing data inside a chat preview does not transfer automatically to the app.",
  },
  {
    q: "Do I need to host my app anywhere?",
    a: "No. Porth packages your app as an APK you install directly on your Android phone—no web host or Play Store account required.",
  },
  {
    q: "How do I update my app later?",
    a: "Ask your agent for changes, rebuild with Porth, and install the new APK over the old one. Back up .porth/keystore/release.p12 and your signing password so Android accepts updates.",
  },
  {
    q: "Does Porth send my app data anywhere?",
    a: "No. Data saved with Porth stays on your phone. Your coding agent uses the internet while building, Docker pulls the builder image once, and any external APIs your own app calls still use the network.",
  },
  {
    q: "Are there offline limits?",
    a: "Local screens and data saved on your device work offline on Android. Cloud APIs, logins, and remote databases still need a connection—Porth doesn’t make cloud services offline automatically.",
  },
  {
    q: "What about iOS?",
    a: "Not yet. Porth currently builds sideloadable Android APKs only.",
  },
];

function ExampleScreen({ id }: { id: string }) {
  if (id === "expense") {
    return (
      <div className="mock-screen" aria-hidden="true">
        <div className="mock-notch" />
        <div className="mock-top">
          <span>March budget</span>
          <span className="mock-pill">68%</span>
        </div>
        <div className="mock-metric">
          $412.60 <span>of $600</span>
        </div>
        <div className="mock-bar">
          <i style={{ width: "68%" }} />
        </div>
        <ul className="mock-list">
          <li>
            <span>Groceries</span>
            <b>$52.10</b>
          </li>
          <li>
            <span>Transit pass</span>
            <b>$38.00</b>
          </li>
          <li>
            <span>Coffee</span>
            <b>$4.50</b>
          </li>
        </ul>
      </div>
    );
  }
  if (id === "workout") {
    return (
      <div className="mock-screen" aria-hidden="true">
        <div className="mock-notch" />
        <div className="mock-top">
          <span>Push day</span>
          <span className="mock-pill">45 min</span>
        </div>
        <div className="mock-metric">
          3 <span>exercises</span>
        </div>
        <ul className="mock-list">
          <li>
            <span>Bench press · 3×8</span>
            <b>60 kg</b>
          </li>
          <li>
            <span>Overhead press</span>
            <b>3×10</b>
          </li>
          <li className="mock-done">
            <span>
              <Check /> Dips
            </span>
            <b>3×12</b>
          </li>
        </ul>
        <div className="mock-days">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className={i === 0 || i === 2 || i === 4 ? "on" : ""}>
              {d}
            </span>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mock-screen" aria-hidden="true">
      <div className="mock-notch" />
      <div className="mock-top">
        <span>Reading log</span>
        <span className="mock-pill">7 days</span>
      </div>
      <div className="mock-metric">
        140 <span>pages</span>
      </div>
      <div className="mock-chart">
        {[35, 58, 44, 78, 52, 95, 86].map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mock-progress-row">
        <span>Current book</span>
        <b>p. 214 / 412</b>
      </div>
      <div className="mock-bar">
        <i style={{ width: "52%" }} />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main>
        <section className="hero">
          <div>
            <h1>
              From your chat
              <br /> to your <span>home screen.</span>
            </h1>
            <p>
              Porth turns what you’ve built with Claude, Codex, or your
              favourite AI coding agent into an Android app. Apps can work
              offline and save your data right on your phone.
            </p>
            <div className="actions">
              <a className="primary start" href="#setup">
                Get started <ArrowRight />
              </a>
              <a href="#how">
                See how it works <ArrowDown />
              </a>
            </div>
          </div>
          <img
            className="diagram"
            src="/blueprint.svg"
            width="355"
            height="374"
            alt="A reading log made in chat, shown in a desktop preview and as an Android app with the same weekly chart."
          />
        </section>

        <section className="band">
          <h2>Your app, on your terms.</h2>
          <div className="features">
            <article>
              <WifiOff />
              <h3>Works offline</h3>
              <p>
                Local screens and saved data work without a signal. Cloud
                features still need a connection.
              </p>
            </article>
            <article>
              <HardDrive />
              <h3>Stored on your device</h3>
              <p>
                No server or account needed for local data—it stays right on
                your phone.
              </p>
            </article>
            <article>
              <MessagesSquare />
              <h3>Always yours to change</h3>
              <p>
                Ask your agent to tweak a screen or add a feature, rebuild, and
                install the update.
              </p>
            </article>
          </div>
        </section>

        <section id="examples" className="band">
          <span className="label">Examples</span>
          <h2>Made for an audience of one.</h2>
          <p className="section-lead">
            Illustrative previews of personal apps you can build and keep on
            your phone.
          </p>
          <div className="examples-grid">
            {examples.map((ex) => (
              <figure key={ex.id} className="example-card">
                <div className="mock-frame">
                  <ExampleScreen id={ex.id} />
                </div>
                <figcaption>
                  <h3>{ex.title}</h3>
                  <p>{ex.caption}</p>
                  <CopyPromptButton
                    example={ex.id}
                    value={ex.prompt}
                    label={`Copy ${ex.title.toLowerCase()} prompt`}
                  />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="how" className="band">
          <span className="label">How it works</span>
          <h2>Let your agent do the work.</h2>
          <p className="section-lead">
            The Porth skill teaches your coding agent how to add local storage
            and package your Android APK.
          </p>
          <div className="prereqs">
            <div>
              <strong>Before you start:</strong> Node.js 18+ (22.12+
              recommended) and Docker running on your computer.
            </div>
            <a href="/docs#prerequisites">
              Setup guide <ArrowRight />
            </a>
          </div>
          <ol className="step-list" id="setup">
            <li>
              <span className="step-num" aria-hidden="true">
                1
              </span>
              <div>
                <h3>
                  <FolderOpen /> Open your project
                </h3>
                <p>
                  Built it in chat? Export the source files into a folder first,
                  then open it in your coding agent.
                </p>
              </div>
            </li>
            <li>
              <span className="step-num" aria-hidden="true">
                2
              </span>
              <div>
                <h3>
                  <Sparkles /> Paste this prompt
                </h3>
                <p>
                  If your export isn’t a Vite project yet, your agent will set
                  one up before building.
                </p>
                <Command prompt label="Copy setup prompt" value={setupPrompt} />
              </div>
            </li>
            <li>
              <span className="step-num" aria-hidden="true">
                3
              </span>
              <div>
                <h3>
                  <Smartphone /> Install your app
                </h3>
                <p>
                  Send the finished APK to your Android phone and open it to
                  install.
                </p>
              </div>
            </li>
          </ol>
        </section>

        <section id="terminal" className="guide">
          <div>
            <span className="label">For developers</span>
            <h2>Prefer the terminal?</h2>
            <p>
              From a Vite project with Docker running. The signed APK writes to{" "}
              <code>dist/app.apk</code>.
            </p>
            <p className="link-row">
              <a href="/docs">
                Docs <ArrowRight />
              </a>
              <a href={repo}>
                GitHub <ArrowUpRight />
              </a>
            </p>
          </div>
          <div>
            <Command value="npm install porth-core" />
            <Command value="npx porth build" />
          </div>
        </section>

        <section id="faq" className="band">
          <span className="label">FAQ</span>
          <h2>Questions, answered.</h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>
                  <span>{item.q}</span>
                  <ChevronDown aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter home />
    </>
  );
}
