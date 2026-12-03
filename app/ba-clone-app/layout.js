import "./ba.css";
import BackToEvals from "../BackToEvals";

export const metadata = {
  title: "Skylark Airways | Book Flights, Holidays, City Breaks & Check In Online",
  description: "Skylark Airways clone of British Airways: flight search and booking, Manage My Booking, online check-in, flight status and The Skylark Club.",
};

export default function BaLayout({ children }) {
  return (
    <div className="bx">
      <BackToEvals />
      {children}
    </div>
  );
}
