import AdSlot from "./AdSlot.jsx";

// Pass the official AdSense markup as children once it is available.
export default function FooterAd({ children }) {
  return <AdSlot className="mx-auto my-8 max-w-page px-4">{children}</AdSlot>;
}
