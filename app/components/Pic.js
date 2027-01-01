// Photo from /public/images (sources in /public/images/CREDITS.md).
// Fills its container by default. `inline` is the small square used beside text
// in cart lines; `small` fills the container from the 160px file, for icons.
export default function Pic({ name, inline = false, small = false }) {
  // Carts saved before photos existed have no image name, so show a parcel.
  const file = name || "parcel";
  return (
    <img
      src={`/images/${inline || small ? "sm/" : ""}${file}.webp`}
      alt=""
      loading="lazy"
      className={inline ? "pic pic--inline" : "pic"}
    />
  );
}
