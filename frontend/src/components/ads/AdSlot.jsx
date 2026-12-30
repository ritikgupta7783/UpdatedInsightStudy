// Ads stay off until AdSense approves the site. While off, this renders nothing
// and loads no script. See docs/ADS.md before turning it on.
const ADS_ENABLED = false;

export default function AdSlot({ className = "", children }) {
  if (!ADS_ENABLED || !children) return null;
  return <aside aria-label="Advertisement" className={className}>{children}</aside>;
}
