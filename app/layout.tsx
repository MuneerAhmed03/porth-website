import "./style.css";
export const metadata = {
  title: "Porth — From Vite to Android",
  description:
    "Run npm install porth-core in your Vite project, then use npx porth build to create a signed Android APK locally with Docker.",
  icons: { icon: "/icon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
