import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { Command } from "../command";
import {
  SiteHeader,
  SiteFooter,
  repo,
  coreRepo,
  npmUrl,
} from "../chrome";

export const metadata = {
  title: "Docs — Porth",
  description:
    "Setup prerequisites, CLI builds, agent skill options, phone development, signing keys, local SQLite storage, and Drizzle migrations for Porth.",
};

export default function DocsPage() {
  return (
    <>
      <SiteHeader />
      <main className="docs-page">
        <section className="docs-hero">
          <a className="back-link" href="/">
            <ArrowLeft /> Back home
          </a>
          <span className="label">Documentation</span>
          <h1>Build with Porth</h1>
          <p>
            Prerequisites, terminal commands, agent skill options, signing, and
            local data guides for turning Vite apps into Android APKs.
          </p>
          <div className="docs-toc" aria-label="On this page">
            <a href="#prerequisites">Prerequisites</a>
            <a href="#build">Build</a>
            <a href="#skill">Agent skill</a>
            <a href="#development">Development</a>
            <a href="#signing">Signing</a>
            <a href="#storage">Storage &amp; Drizzle</a>
          </div>
        </section>

        <section id="prerequisites" className="guide">
          <div>
            <span className="label">Setup</span>
            <h2>Prerequisites</h2>
            <p>
              Your agent checks for Node.js, npm and Docker and asks before
              installing missing tools. For manual setup, use Node.js 22.12+
              with npm and npx, then start Docker.
            </p>
          </div>
          <div>
            <h3>Check your setup</h3>
            <p>
              If a build fails, run <code>doctor</code> to check your
              environment.
            </p>
            <Command value="npx porth doctor" />
          </div>
        </section>

        <section id="build" className="guide">
          <div>
            <span className="label">Terminal</span>
            <h2>Build your first APK</h2>
            <p>For Vite projects whose build outputs to <code>dist/</code>.</p>
            <p className="link-row">
              <a href={repo + "/tree/main/porth-cli#readme"}>
                CLI README <ArrowUpRight />
              </a>
              <a href={npmUrl}>
                npm <ArrowUpRight />
              </a>
            </p>
          </div>
          <div>
            <h3>Install Porth</h3>
            <p>
              From the folder containing your Vite app’s{" "}
              <code>package.json</code>, install{" "}
              <a href={coreRepo + "#readme"}>
                porth-core <ArrowUpRight />
              </a>
              . It includes both the runtime library and the <code>porth</code>{" "}
              CLI.
            </p>
            <Command value="npm install porth-core" />
            <h3>Build with Docker</h3>
            <p>
              Porth builds your web app, pulls the public builder image from
              GitHub Container Registry, and signs the APK. The first build can
              take several minutes. Subsequent builds reuse the shared{" "}
              <code>porth-build-cache-v1</code> Docker volume.
            </p>
            <Command value="npx porth build" />
            <h3>Install on Android</h3>
            <p>
              Copy <code>dist/app.apk</code> to your phone and open it to
              install. With Android Debug Bridge connected, run:
            </p>
            <Command value="adb install ./dist/app.apk" />
          </div>
        </section>

        <section id="skill" className="guide">
          <div>
            <span className="label">Coding agents</span>
            <h2>Agent skill options</h2>
            <p>
              The Porth skill ships inside <code>porth-core</code> (0.1.2+).
            </p>
          </div>
          <div>
            <h3>Use the skill directly</h3>
            <p>
              Attach <a href="https://raw.githubusercontent.com/MuneerAhmed03/porth-core/master/skills/porth/SKILL.md">SKILL.md</a> to
              your coding agent or paste its contents. Describe your app and
              ask the agent to follow the file. You can start before installing
              Node.js or Porth.
            </p>
            <h3>Install or print</h3>
            <p>
              By default, <code>install</code> detects Claude Code and Codex
              (or installs for both if neither is detected).
            </p>
            <Command value="npx porth skill install" />
            <Command value="npx porth skill print" />
            <Command value="npx porth skill install --global" />
            <Command value="npx porth skill install --agent claude" />
            <Command value="npx porth skill install --agent codex" />
            <p>
              Read the{" "}
              <a href={coreRepo + "/blob/master/skills/porth/SKILL.md"}>
                SKILL.md source <ArrowUpRight />
              </a>{" "}
              directly on GitHub.
            </p>
          </div>
        </section>

        <section id="development" className="guide">
          <div>
            <span className="label">Iteration</span>
            <h2>Test on your phone</h2>
            <p>Live reload over your local network before a release build.</p>
          </div>
          <div>
            <h3>Start the dev server</h3>
            <p>
              Connect your phone and computer to the same trusted network. Start
              Vite and leave it running.
            </p>
            <Command value="npx porth dev" />
            <h3>Build a development APK</h3>
            <p>
              With Docker running, open another terminal in your project and
              build <code>dist/app-dev.apk</code>. It loads directly from your
              dev server as you edit.
            </p>
            <Command value="npx porth dev-build" />
            <h3>Versioning</h3>
            <p>
              Run <code>npx porth version</code> to inspect the current version
              (or append <code>major</code>, <code>minor</code>, or{" "}
              <code>patch</code>). Android’s <code>versionCode</code> advances
              automatically after a successful production build.
            </p>
          </div>
        </section>

        <section id="signing" className="guide">
          <div>
            <span className="label">Updates</span>
            <h2>Signing and app identity</h2>
            <p>
              Keep your signing key safe so Android lets you install updates
              over the existing app.
            </p>
          </div>
          <div>
            <h3>Back up your managed keystore</h3>
            <p>
              On first build, Porth creates{" "}
              <code>.porth/keystore/release.p12</code> and a matching password
              file under <code>~/.porth/signing/</code> (the exact path is
              printed at creation). Back up both separately and keep them out of
              Git.
            </p>
            <p>
              Losing them means you cannot ship an update that Android will
              install on top of the previous version.
            </p>
            <h3>Custom keystores &amp; config</h3>
            <p>
              Configure app identity in <code>.porth/config.json</code> with
              optional fields like <code>appName</code>, <code>icon</code>,{" "}
              <code>splash</code>, <code>orientation</code>,{" "}
              <code>permissions</code>, and <code>deepLinks</code>. To use your
              own JKS or PKCS12 keystore, set <code>keystorePath</code> and{" "}
              <code>keystoreAlias</code> and supply{" "}
              <code>PORTH_STORE_PASSWORD</code> (plus optional{" "}
              <code>PORTH_KEY_PASSWORD</code>).
            </p>
            <pre>
              <code>{`{
  "packageName": "com.example.myapp",
  "appName": "My App",
  "versionCode": 1,
  "keystorePath": ".porth/keystore/release.p12"
}`}</code>
            </pre>
          </div>
        </section>

        <section id="storage" className="guide">
          <div>
            <span className="label">Offline data</span>
            <h2>Storage, SQLite &amp; Drizzle</h2>
            <p>Save data locally on Android without a server or account.</p>
          </div>
          <div>
            <h3>Save data offline</h3>
            <p>
              Import runtime APIs from <code>porth-core</code>. Use{" "}
              <code>Storage</code> for key-value preferences and{" "}
              <code>DB</code> for SQLite.
            </p>
            <pre>
              <code>{"import { Storage, DB } from 'porth-core'"}</code>
            </pre>
            <p>
              Android uses native SQLite offline. In a browser preview, the
              first database operation loads an integrity-checked{" "}
              <code>sql.js</code> script and WASM from{" "}
              <code>cdn.jsdelivr.net</code> and stores committed data in
              IndexedDB where available. Browser and Android databases are
              separate.
            </p>
            <h3>Use Drizzle for structured data</h3>
            <p>
              For relational tables, install Drizzle ORM separately and add
              Drizzle Kit as a dev dependency for generating migrations.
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
              After running <code>npx drizzle-kit generate</code>, bundle the
              migrations for browser and Android:
            </p>
            <Command value="npx porth drizzle bundle" />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
