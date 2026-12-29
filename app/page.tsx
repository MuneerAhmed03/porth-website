import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  CodeXml,
  Database,
  MessagesSquare,
  MessageSquare,
  Sparkles,
  Smartphone,
  ChevronDown,
  Check,
} from "lucide-react";
import { Command, CopyPromptButton, CopySkillUrlButton } from "./command";
import { SiteHeader, SiteFooter, repo, skillUrl, setupPrompt } from "./chrome";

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
    q: "Do I need coding experience?",
    a: "No Android or mobile coding experience is needed. You just need Node.js, Docker, and comfort opening a folder in your coding agent.",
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
              Take your agent’s artifacts beyond the chat window. Install them
              on Android. Use them offline. Keep your data on your device.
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
            alt="A reading log shown in a desktop preview and as an Android app with the same weekly chart."
          />
        </section>

        <section className="band">
          <h2>Your app, on your terms.</h2>
          <p className="section-lead">
            Your data. Your structure. Your integrations.
          </p>
          <div className="features">
            <article>
              <CodeXml aria-hidden="true" />
              <h3>Build with what you know</h3>
              <p>
                Write React, use your favourite libraries, or let your coding
                agent do the work. Porth takes care of Android.
              </p>
            </article>
            <article>
              <Database aria-hidden="true" />
              <h3>Your data, your possibilities</h3>
              <p>
                Your data lives on your phone, in a database you control. Build
                your own integrations, exports, and automations.
              </p>
            </article>
            <article>
              <MessagesSquare aria-hidden="true" />
              <h3>Always yours to change</h3>
              <p>
                Change a screen, add a feature, or rethink the entire experience.
                Your app evolves with you.
              </p>
            </article>
          </div>
        </section>

        <section id="examples" className="band">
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

        <section id="setup" className="band">
          <h2 id="how">Let your agent do the work.</h2>
          <div className="prereqs">
            <div>
              <strong>Before you start:</strong> Install Node.js and start
              Docker. Porth handles the Android build environment for you.
            </div>
            <a href="/docs#prerequisites">
              Setup guide <ArrowRight />
            </a>
          </div>
          <ol className="step-list">
            <li>
              <span className="step-num" aria-hidden="true">
                1
              </span>
              <div>
                <h3>
                  <MessageSquare /> Describe what you want to build
                </h3>
                <p>
                  Tell your coding agent what your app should do. For example,
                  ‘Build me a workout log that tracks my sets and reps.’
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
                  Once your agent has built the app, paste this into the same
                  conversation.
                </p>
                <Command prompt label="Copy setup prompt" value={setupPrompt} />
                <p className="step-alt">
                  Or give the <a href={skillUrl}>SKILL</a>
                  <CopySkillUrlButton value={skillUrl} /> directly to your
                  agent.
                </p>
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
