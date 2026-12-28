import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  ArrowDown,
  Smartphone,
  WifiOff,
  MessagesSquare,
  Database,
  FolderOpen,
  Sparkles,
  BookOpen,
  Sprout,
  CookingPot,
} from "lucide-react";
import { Command } from "./command";
const repo = "https://github.com/MuneerAhmed03/porth";
const install = "npm install porth-core";
function Brand() {
  return (
    <a className="brand" href="#top">
      <img src="/icon.svg" alt="" width="32" height="32" />
      Porth
    </a>
  );
}
export default function Home() {
  return (
    <>
      <header id="top">
        <Brand />
        <nav>
          <a href="#how">How it works</a>
          <a href="#examples">Examples</a>
          <a href="#docs">Docs</a>
          <a href={repo}>
            GitHub <ArrowUpRight />
          </a>
        </nav>
      </header>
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
            alt="A reading log made in chat, shown in a desktop preview and as an Android app with the same weekly chart."
          />
        </section>
        <section className="band">
          <h2>Built for everyday use</h2>
          <div className="features">
            <article>
              <Smartphone />
              <h3>Open with a tap</h3>
              <p>
                Pin your app to your <span>home screen.</span> Jump back in
                without finding the original chat.
              </p>
            </article>
            <article>
              <WifiOff />
              <h3>Use it offline</h3>
              <p>
                Log a chapter on the train. Features that use cloud services
                still need a connection.
              </p>
            </article>
            <article>
              <MessagesSquare />
              <h3>Keep editing</h3>
              <p>
                Ask your agent to add a reading goal or change the layout. Build
                and install the update.
              </p>
            </article>
            <article>
              <Database />
              <h3>Save on your phone</h3>
              <p>
                Ask your agent to save entries on the device so you can keep a
                journal without an account.
              </p>
            </article>
          </div>
        </section>
        <section id="setup" className="band">
          <span className="label" id="how">
            How it works
          </span>
          <h2>
            Already built something?
            <br />
            You’re halfway there.
          </h2>
          <div className="steps">
            <article>
              <FolderOpen />
              <h3>1. Share the files</h3>
              <p>
                Open your project in a coding agent on your computer. If you
                built it in chat, export the code first. A chat link alone won’t
                work, and chat data won’t transfer automatically.
              </p>
            </article>
            <article>
              <Sparkles />
              <h3>2. Ask for your app</h3>
              <p>
                Copy this prompt into your coding agent. It installs{" "}
                <code>porth-core</code> and adds the bundled skill so your agent
                can adapt exported code to Vite and build your app.
              </p>
              <Command
                prompt
                value="Run npm install porth-core && npx porth skill install in this project, read the SKILL.md path it prints, and use Porth to build my Android APK."
              />
            </article>
            <article>
              <Smartphone />
              <h3>3. Build and install</h3>
              <p>
                Start Docker on your computer for the build. Transfer the
                finished APK to your Android phone and open it to install.
              </p>
            </article>
          </div>
        </section>
        <section id="examples" className="band">
          <span className="label">Examples</span>
          <h2>What would you take with you?</h2>
          <div className="steps">
            <article>
              <BookOpen />
              <h3>Reading journal</h3>
              <p>
                Record pages as you read and see your progress over the week.
              </p>
            </article>
            <article>
              <Sprout />
              <h3>Plant diary</h3>
              <p>
                Check when you last watered each pot and jot down new growth.
              </p>
            </article>
            <article>
              <CookingPot />
              <h3>Recipe book</h3>
              <p>
                Keep family recipes handy and adjust portions while you cook.
              </p>
            </article>
          </div>
        </section>
        <section id="docs" className="guide">
          <div>
            <span className="label">For developers</span>
            <h2>Build your first APK</h2>
            <p>For existing Vite projects with Docker running.</p>
            <p>
              <a href={repo + "/tree/main/porth-cli#readme"}>
                CLI docs <ArrowUpRight />
              </a>
              　
              <a href={repo + "#readme"}>
                Porth guide <ArrowUpRight />
              </a>
            </p>
          </div>
          <div>
            <h3>Install Porth</h3>
            <p>
              From the folder containing your Vite app’s{" "}
              <code>package.json</code>, install{" "}
              <a href="https://github.com/MuneerAhmed03/porth-core#readme">
                porth-core <ArrowUpRight />
              </a>
              . The package includes the runtime and the <code>porth</code> CLI.
            </p>
            <Command value={install} />
            <h3>Build with Docker</h3>
            <p>
              Start Docker and make sure your Vite build writes to{" "}
              <code>dist/</code>. On Apple Silicon, enable support for Linux
              AMD64 containers.
            </p>
            <Command value="npx porth build" />
            <p>
              Porth builds your web app, pulls the Android builder image from
              GitHub Container Registry and signs the APK. The first build can
              take several minutes.
            </p>
            <h3>Install on Android</h3>
            <p>
              Copy <code>dist/app.apk</code> to your phone and open it to
              install. If you use Android Debug Bridge, connect your device and
              run
            </p>
            <Command value="adb install ./dist/app.apk" />
            <p>
              Keep a private backup of your signing key and password. You’ll
              need them to update the installed app.
            </p>
            <h3>Agent skill commands</h3>
            <p>
              The Porth skill ships inside <code>porth-core</code>. After
              installing <code>porth-core</code>, you can also print the
              instructions directly, install the skill globally, or target
              Claude or Codex.
            </p>
            <Command value="npx porth skill print" />
            <Command value="npx porth skill install --global" />
            <Command value="npx porth skill install --agent claude" />
            <Command value="npx porth skill install --agent codex" />
          </div>
        </section>
        <section id="data" className="guide">
          <div>
            <span className="label">For developers</span>
            <h2>Development and data</h2>
          </div>
          <div>
            <h3>Test on your phone</h3>
            <p>
              Connect your phone and computer to the same trusted network. Start
              Vite and leave it running.
            </p>
            <Command value="npx porth dev" />
            <p>
              With Docker running, open another terminal in your project and
              build a development APK.
            </p>
            <Command value="npx porth dev-build" />
            <p>
              Install <code>dist/app-dev.apk</code> on your phone. It loads the
              app from your development server so you can see changes as you
              edit.
            </p>
            <h3>Save data offline</h3>
            <p>
              Import runtime APIs from <code>porth-core</code>. For example, use{" "}
              <code>Storage</code> for the last book you opened and{" "}
              <code>DB</code> for a SQLite reading journal.
            </p>
            <pre>
              <code>{"import { Storage, DB } from 'porth-core'"}</code>
            </pre>
            <h3>Use Drizzle for structured data</h3>
            <p>
              For a journal with books and reading sessions, we recommend
              Drizzle. Install the ORM separately and add Drizzle Kit as a
              development dependency for migrations.
            </p>
            <Command value="npm install drizzle-orm" />
            <Command value="npm install -D drizzle-kit" />
            <p>Import the adapter from Porth’s Drizzle entry point.</p>
            <pre>
              <code>
                {"import { createPorthDrizzle } from 'porth-core/drizzle'"}
              </code>
            </pre>
            <p>
              After generating migrations with Drizzle Kit, bundle them for the
              browser and Android.
            </p>
            <Command value="npx porth drizzle bundle" />
          </div>
        </section>
      </main>
      <footer>
        <Brand />
        <a href="#top">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
