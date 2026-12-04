import "./ba.css";
import BackToEvals from "../BackToEvals";

export const metadata = {
  title: "Skylark Airways (demo) | Flight booking test sandbox",
  description: "Fictional airline test sandbox for Kane CLI: flight search and booking, Manage My Booking, online check-in, flight status and The Skylark Club.",
};

export default function BaLayout({ children }) {
  return (
    <div className="bx">
      <BackToEvals />
      {children}
    </div>
  );
}
