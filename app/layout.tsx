import "./style.css";

export const metadata = {
  title: "Porth — From your chat to your home screen.",
  description:
    "Turn what you’ve built with Claude, Codex, or your favourite AI coding agent into an Android app you can install and use offline with local data.",
  icons: { icon: "/icon.svg" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
