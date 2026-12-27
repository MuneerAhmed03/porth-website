import "./style.css";
export const metadata = {
  title: "Porth — From your chat to your home screen.",
  description:
    "Turn a tool you built in chat into an Android app with Porth. Give your coding agent the project files and the Porth skill to build an app you can use offline.",
  icons: { icon: "/icon.svg" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
