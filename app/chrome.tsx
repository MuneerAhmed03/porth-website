import { ArrowUpRight } from "lucide-react";

export const repo = "https://github.com/MuneerAhmed03/porth";
export const coreRepo = "https://github.com/MuneerAhmed03/porth-core";
export const npmUrl = "https://www.npmjs.com/package/porth-core";
export const setupPrompt =
  "Turn this project into an Android app using Porth. Run npm install porth-core && npx porth skill install, read the installed skill, and follow its instructions to build my app.";

export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a className="brand" href={href}>
      <img src="/icon.svg" alt="" width="32" height="32" />
      Porth
    </a>
  );
}

export function SiteHeader({
  home = false,
  skills = false,
}: {
  home?: boolean;
  skills?: boolean;
}) {
  const prefix = home ? "" : "/";
  return (
    <header id="top">
      <Brand href={home ? "#top" : "/"} />
      <nav aria-label="Main navigation">
        <a href={prefix + "#examples"}>Examples</a>
        <a href={prefix + "#how"}>How it works</a>
        <a href="/skills" aria-current={skills ? "page" : undefined}>
          Skills
        </a>
        <a href="/docs" aria-current={home || skills ? undefined : "page"}>
          Docs
        </a>
        <a href={repo}>
          GitHub <ArrowUpRight />
        </a>
        <a className="nav-cta" href={prefix + "#setup"}>
          Get started
        </a>
      </nav>
    </header>
  );
}

export function SiteFooter({ home = false }: { home?: boolean }) {
  return (
    <footer>
      <Brand href={home ? "#top" : "/"} />
      <div className="footer-links">
        <a href="/skills">Skills</a>
        <a href="/docs">Docs</a>
        <a href={repo}>
          GitHub <ArrowUpRight />
        </a>
        <a href={npmUrl}>
          npm <ArrowUpRight />
        </a>
      </div>
    </footer>
  );
}
