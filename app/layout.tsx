import "./style.css";
export const metadata = {
  title: "Porth — From Vite to Android",
  description:
    "Package a Vite project as a signed Android APK with Porth. Build locally with Docker and test on your phone.",
  icons: { icon: "/icon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
