import AdSlot from "./AdSlot.jsx";

// Pass the official AdSense markup as children once it is available.
export default function SidebarAd({ children }) {
  return <AdSlot className="sticky top-20">{children}</AdSlot>;
}
