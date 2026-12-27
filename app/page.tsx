import {
  ArrowUpRight,
  ArrowDown,
  Wifi,
  BatteryFull,
  Signal,
  ArrowUp,
  BookOpen,
} from "lucide-react";
import { Command } from "./command";
const repo = "https://github.com/MuneerAhmed03/porth";
const build = "npx porth build --no-pull";
function Brand() {
  return (
    <a className="brand" href="#top">
      <i className="logo" />
      Porth
    </a>
  );
}
function Diagram() {
  return (
    <figure aria-label="Porth packages the same Vite landscape app into an Android APK">
      <div className="device web">
        <div className="browser">
          <div className="bar">
            <b />
            <b />
            <b />
            <small>localhost:5173</small>
          </div>
          <div className="scene" />
        </div>
        <span className="caption">
          <img src="/vite.svg" alt="" />
          Vite app
        </span>
      </div>
      <div className="link" />
      <div className="hub">
        <i className="logo" />
      </div>
      <div className="link" />
      <div className="device android">
        <div className="phone">
          <div className="scene">
            <div className="status">
              9:41
              <Wifi />
              <Signal />
              <BatteryFull />
            </div>
          </div>
        </div>
        <span className="caption">
          <svg viewBox="0 0 24 16" aria-hidden="true">
            <path
              fill="#37bf78"
              d="M0 15a12 12 0 0 1 5.6-9.7L3.4 1.5Q3 .4 4.3.9l2.4 3.9a12 12 0 0 1 10.6 0L19.7.9q1.3-.5.9.6l-2.2 3.8A12 12 0 0 1 24 15Z"
            />
            <circle cx="6.5" cy="10.5" r="1.2" fill="white" />
            <circle cx="17.5" cy="10.5" r="1.2" fill="white" />
          </svg>
          Android APK
        </span>
      </div>
    </figure>
  );
}
export default function Home() {
  return (
    <>
      <header id="top">
        <Brand />
        <nav>
          <a href="#setup">Quickstart</a>
          <a href={repo + "/tree/main/porth-cli#readme"}>
            Docs <ArrowUpRight />
          </a>
          <a className="git" href={repo}>
            <img src="/github.svg" alt="" />
            GitHub
          </a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <span className="badge">Pre-alpha</span>
          <h1>
            Your Vite app, <span>on Android.</span>
          </h1>
          <p>
            Build a signed APK from your existing Vite project. <br />
            Porth packages your web UI in an Android WebView.
          </p>
          <div className="actions">
            <Command value={build} />
            <a className="start" href="#setup">
              Get started <ArrowDown />
            </a>
          </div>
          <a className="note" href="#setup">
            Requires local CLI and Docker setup
          </a>
          <Diagram />
        </section>
        <section id="setup">
          <h2>Build your first APK</h2>
          <p>
            Start in your Vite project with Node.js 18+, Git and Docker running.
            The npm release is still a placeholder, so install the CLI from
            source.
          </p>
          <h3>1. Install the CLI</h3>
          <p>
            Clone Porth beside your project and add the local CLI as a
            development dependency.
          </p>
          <Command
            value={
              "git clone --recurse-submodules " +
              repo +
              ".git ../porth\n(cd ../porth && npm ci && npm run build --workspace=porth-cli)\nnpm install -D ../porth/porth-cli"
            }
          />
          <h3>2. Build the Android image</h3>
          <p>
            Run this once to prepare the local builder. Docker needs linux/amd64
            support, including emulation on Apple Silicon.
          </p>
          <Command
            value={
              "docker build --platform linux/amd64 -f ../porth/porth-shell/builder/Dockerfile --build-arg ANDROID_CMDLINE_TOOLS_SHA256=2d2d50857e4eb553af5a6dc3ad507a17adf43d115264b1afc116f95c92e5e258 -t ghcr.io/muneerahmed03/porth-builder:0.2.0 ../porth/porth-shell"
            }
          />
          <h3>3. Package your app</h3>
          <Command value={build} />
          <p>
            Transfer <code>dist/app.apk</code> to your Android device and open
            it to install. Keep the signing key for future updates.
          </p>
          <a className="docs" href={repo + "/tree/main/porth-cli#readme"}>
            <BookOpen /> Read the CLI docs <ArrowUpRight />
          </a>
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
