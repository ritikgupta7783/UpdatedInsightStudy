# Ads

Ads are off. `src/components/ads/` has `AdBanner`, `InContentAd`, `SidebarAd` and `FooterAd`. None is placed on a page yet, and they render nothing while `ADS_ENABLED` is `false`.

After AdSense approves the site:

1. Add `public/ads.txt` containing the exact line AdSense gives you. Do not guess the publisher ID.
2. Add Google's official script and ad unit code, with your real IDs.
3. Set `ADS_ENABLED = true` in `AdSlot.jsx` and place the components, reserving height to avoid layout shifts.
4. Update the Privacy Policy to disclose advertising cookies, and add consent collection where the law requires it.

Approval is not guaranteed.
