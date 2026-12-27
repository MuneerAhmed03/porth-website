import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Command } from "./command";
const repo = "https://github.com/MuneerAhmed03/porth";
const install = "npm install porth@npm:porth-core";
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
          <a href="#setup">01 Setup</a>
          <a href="#docs">02 Docs</a>
          <a href={repo}>
            GitHub <ArrowUpRight />
          </a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div>
            <span className="label">Fig. 01　 /　 v0.1.1</span>
            <h1>Vite → APK</h1>
            <p>
              Build a signed Android APK from your Vite app. Porth runs your UI
              in a WebView.
            </p>
            <Command value={install} />
            <a className="start" href="#setup">
              Set up Node.js and Docker <ArrowUpRight />
            </a>
          </div>
          <img
            className="diagram"
            src="/blueprint.svg"
            width="355"
            height="374"
            alt="Porth packages a Vite reading log into an Android APK. The same reading history appears in the browser and on the phone."
          />
        </section>
        <div className="flow">
          <span>01　Vite project</span>
          <span>02　WebView</span>
          <span>03　dist/app.apk</span>
        </div>
        <section id="setup" className="guide">
          <div>
            <span className="label">01 / Setup</span>
            <h2>Build your first APK</h2>
          </div>
          <div>
            <h3>Install Porth</h3>
            <p>
              From the folder containing your Vite app’s{" "}
              <code>package.json</code>, install{" "}
              <a href="https://www.npmjs.com/package/porth-core">
                porth-core <ArrowUpRight />
              </a>{" "}
              under the name <code>porth</code>. Version 0.1.1 includes both the
              runtime and the CLI.
            </p>
            <Command value={install} />
            <p>
              Already using <code>porth-core</code>? Upgrade to 0.1.1 or later
              without the alias to keep your existing imports.
            </p>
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
          </div>
        </section>
        <section id="docs" className="guide">
          <div>
            <span className="label">02 / Docs</span>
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
              Import runtime APIs from <code>porth</code>. For example, use{" "}
              <code>Storage</code> for the last book you opened and{" "}
              <code>DB</code> for a SQLite reading journal.
            </p>
            <pre>
              <code>{"import { Storage, DB } from 'porth'"}</code>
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
                {"import { createPorthDrizzle } from 'porth/drizzle'"}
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
