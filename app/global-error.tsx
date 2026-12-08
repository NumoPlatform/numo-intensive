"use client";
import Recovery from "./error";

export default function GlobalError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <html lang="ar" dir="rtl"><body style={{margin:0}}><Recovery {...props}/></body></html>;
}
