import "./globals.css";

export const metadata = {
  robots: { index: false, follow: false, nocache: true },
  verification: { google: "9smqZ0DCSUEo374D0W2bjjBTwxNAtwZzKPpro7JYyjI" },
  title: "Real Evals: a testing playground of realistic web-app clones",
  description:
    "Realistic web-app clones across 8 industries with live UI flows and REST APIs, a playground for any kind of testing: functional, end-to-end, UI/visual, browser automation, API, performance and accessibility.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Every page here is a test fixture that mimics a real brand. Say so on
            every page so no visitor (or Safe Browsing) mistakes it for the real
            site. Wording avoids words the Kane tests click on. */}
        <div
          role="note"
          data-testid="demo-disclaimer"
          style={{
            background: "#111", color: "#fff", font: "12px/1.4 system-ui, sans-serif",
            textAlign: "center", padding: "4px 8px",
          }}
        >
          Testing sandbox. This is not a real bank, store or airline. Never enter real
          passwords or card numbers.
        </div>
        {children}
      </body>
    </html>
  );
}
