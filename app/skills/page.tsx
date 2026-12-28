import { readFileSync } from "node:fs";
import { join } from "node:path";
import Markdown from "react-markdown";
import { FileText } from "lucide-react";
import { SiteHeader, SiteFooter } from "../chrome";
import { Command, CopyPromptButton } from "../command";

export const metadata = {
  title: "Porth skill for coding agents — Porth",
  description:
    "Read or copy the instructions Porth gives your coding agent to build an Android app from a Vite project.",
};

const root = join(process.cwd(), "node_modules/porth-core/skills/porth");
const read = (file: string) => readFileSync(join(root, file), "utf8");
const { version } = JSON.parse(read("../../package.json"));
const skill = read("SKILL.md");
const guides = [
  ["drizzle-setup", "Drizzle setup"],
  ["raw-setup", "Raw SQL setup"],
  ["design-principles", "Design principles"],
];

function DocumentBody({ source }: { source: string }) {
  return (
    <Markdown
      components={{
        h1: ({ children }) => <h2>{children}</h2>,
        h2: ({ children }) => {
          const title = String(children);
          const id = /^\d+\. /.test(title)
            ? title.toLowerCase().replace(".", "").replaceAll(" ", "-")
            : undefined;
          return <h3 id={id}>{children}</h3>;
        },
        h3: ({ children }) => <h4>{children}</h4>,
        a: ({ href, children }) => (
          <a
            href={href
              ?.replace(/^references\/(.+)\.md$/, "#$1")
              .replace("../SKILL.md#", "#")}
          >
            {children}
          </a>
        ),
      }}
    >
      {source.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")}
    </Markdown>
  );
}

export default function Skills() {
  return (
    <>
      <SiteHeader skills />
      <main className="skills">
        <section className="docs-hero">
          <span className="label">Skills / porth-core {version}</span>
          <h1>Porth for coding agents</h1>
          <p>
            Read the instructions your agent follows to build an Android app,
            save data on your phone, and test the result.
          </p>
          <div className="skill-actions">
            <CopyPromptButton
              value={skill}
              label="Copy SKILL.md"
              text="Copy SKILL.md"
            />
            <details>
              <summary>
                <FileText /> View Markdown
              </summary>
              <pre>{skill}</pre>
            </details>
          </div>
        </section>
        <div className="skill-layout">
          <aside>
            <div className="skill-index">
              <strong className="label">On this page</strong>
              <a href="#instructions">SKILL.md</a>
              <a href="#1-prepare-the-consumer">Project setup</a>
              <a href="#2-define-the-database">Database</a>
              <a href="#3-package-and-verify">Build and test</a>
              <strong className="label">Reference guides</strong>
              {guides.map(([id, title]) => (
                <a key={id} href={"#" + id}>
                  {title}
                </a>
              ))}
            </div>
          </aside>
          <div className="skill-content">
            <section className="skill-install">
              <h3>Install in your project</h3>
              <Command value="npm install porth-core" />
              <Command value="npx porth skill install" />
              <a href="/docs#skill">More install options →</a>
            </section>
            <article id="instructions">
              <DocumentBody source={skill} />
            </article>
            {guides.map(([id]) => {
              const file = id + ".md";
              const source = read("references/" + file);
              return (
                <article key={id} id={id}>
                  <DocumentBody source={source} />
                  <CopyPromptButton
                    value={source}
                    label={"Copy " + file}
                    text={"Copy " + file}
                  />
                </article>
              );
            })}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
