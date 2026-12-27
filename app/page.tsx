import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Command } from "./command";
const repo = "https://github.com/MuneerAhmed03/porth";
const npm = "https://www.npmjs.com/package/";
const build = "npx porth-cli build";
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
            <span className="label">Fig. 01　 /　 v0.1.0</span>
            <h1>Vite → APK</h1>
            <p>
              Build a signed Android APK from your Vite app. Porth runs your UI
              in a WebView.
            </p>
            <Command value={build} />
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
            <h3>Prepare your Vite project</h3>
            <p>
              Use Node.js 18 or newer with npm and start Docker. Your Vite build
              should output to <code>dist/</code>. On Apple Silicon, enable
              support for Linux AMD64 containers.
            </p>
            <h3>Run the build</h3>
            <p>
              Open a terminal in the folder containing your app’s{" "}
              <code>package.json</code>. Run the published CLI directly with
              npx.
            </p>
            <Command value={build} />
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
            <h2>Packages</h2>
          </div>
          <div>
            <h3>
              <a href={npm + "porth-cli"}>
                porth-cli <ArrowUpRight />
              </a>
            </h3>
            <p>
              To keep the CLI in your project, install it as a development
              dependency. You can then run <code>npx porth build</code> or check
              your environment with <code>npx porth doctor</code>.
            </p>
            <Command value="npm install -D porth-cli" />
            <h3>
              <a href={npm + "porth-core"}>
                porth-core <ArrowUpRight />
              </a>
            </h3>
            <p>
              Optional for APK builds. Add this library if your app needs local
              storage or SQLite in the browser and on Android.
            </p>
            <Command value="npm install porth-core" />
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
