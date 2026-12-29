import { useEffect } from "react";

export function useNoIndex() {
  useEffect(() => {
    document.head.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex, follow");
  }, []);
}
