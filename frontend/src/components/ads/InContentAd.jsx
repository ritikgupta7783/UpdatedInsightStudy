import AdSlot from "./AdSlot.jsx";

// Pass the official AdSense markup as children once it is available.
export default function InContentAd({ children }) {
  return <AdSlot className="my-8">{children}</AdSlot>;
}
