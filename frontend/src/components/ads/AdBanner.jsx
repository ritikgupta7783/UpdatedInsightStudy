import AdSlot from "./AdSlot.jsx";

// Pass the official AdSense markup as children once it is available.
export default function AdBanner({ children }) {
  return <AdSlot className="my-4">{children}</AdSlot>;
}
