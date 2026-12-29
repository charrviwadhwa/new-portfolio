import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-mono";
import "@fontsource-variable/dm-sans";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata = { title: "Charvi Wadhwa", description: "Software developer building AI-powered products." };

// sets the saved theme before the page paints, so there is no flash
const theme = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}`;

export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: theme }} /></head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}