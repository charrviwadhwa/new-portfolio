import "@fontsource/instrument-serif";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-mono";
import "@fontsource-variable/dm-sans";
import "lenis/dist/lenis.css";
import "./globals.css";

export const metadata = { title: "Charvi Wadhwa", description: "Software developer building AI-powered products." };

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><body suppressHydrationWarning>{children}</body></html>;
}