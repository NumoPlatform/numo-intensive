import type { Metadata, Viewport } from "next";
import { BRAND } from "@/lib/brand";
import "./globals.css";
import "./login-deluxe.css";
import NumoMotionOverride from "./components/NumoMotionOverride";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1F2B5E",
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://numo-intensive-two.vercel.app"),
  title: {
    default: `${BRAND.nameAr} | ${BRAND.nameEn}`,
    template: `%s | ${BRAND.nameAr}`,
  },
  applicationName: BRAND.nameAr,
  description: BRAND.metadataDescription,
  openGraph: {
    title: "محاكي نُمو | NUMO Academic Simulator",
    description: BRAND.metadataDescription,
    siteName: BRAND.nameAr,
    url: "https://numo-intensive-two.vercel.app/",
    type: "website",
    locale: "ar_SA",
    images: [{ url: "https://d2ol7oe51mr4n9.cloudfront.net/user_387CgECRaZUrXUVQQOH52f4rZ37/9b3afed2-b6d1-4426-9f1c-08289354042c.png", width: 1536, height: 864, alt: "محاكي نُمو — محاكاة الاختبارات والتدريب الأكاديمي" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "محاكي نُمو | NUMO Academic Simulator",
    description: BRAND.metadataDescription,
    images: ["https://d2ol7oe51mr4n9.cloudfront.net/user_387CgECRaZUrXUVQQOH52f4rZ37/9b3afed2-b6d1-4426-9f1c-08289354042c.png"],
  },
  manifest: "/manifest.webmanifest",
  robots: { index: false, follow: false },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head><script id="numo-chunk-recovery-script" dangerouslySetInnerHTML={{ __html: "(function(){\n  var recovered=false;\n  function recover(){\n    if(recovered)return;\n    recovered=true;\n    var u=new URL(location.href);\n    var atEntry=u.pathname===\"/\"&&u.searchParams.get(\"enter\")===\"1\";\n    var inputs=document.querySelectorAll(\"#numo-login-form input\");\n    var entered=false;\n    for(var i=0;i<inputs.length;i++){if(inputs[i].type!==\"checkbox\"&&inputs[i].value){entered=true;break;}}\n    if(atEntry&&!entered&&!u.searchParams.has(\"_numo_reload\")){\n      u.searchParams.set(\"_numo_reload\",String(Date.now()));\n      location.replace(u.toString());\n      return;\n    }\n    function show(){\n      if(!document.body||document.getElementById(\"numo-chunk-recovery\"))return;\n      var box=document.createElement(\"section\");\n      box.id=\"numo-chunk-recovery\";\n      box.setAttribute(\"role\",\"alert\");\n      box.dir=\"rtl\";\n      box.style.cssText=\"position:fixed;z-index:2147483647;bottom:16px;left:16px;right:16px;max-width:620px;margin:auto;padding:18px;background:#fff;border:2px solid #B1785C;border-radius:18px;box-shadow:0 10px 40px #1F2B5E40;color:#1F2B5E;font:16px/1.7 Arial,sans-serif;text-align:center\";\n      var p=document.createElement(\"p\");\n      p.textContent=\"تعذر تحميل بعض ملفات المحاكي. إذا كنت داخل اختبار، تواصل مع الدعم قبل تحديث الصفحة.\";\n      var btn=document.createElement(\"button\");\n      btn.type=\"button\";\n      btn.textContent=\"تحميل النسخة الحالية\";\n      btn.style.cssText=\"background:#1F2B5E;color:white;border:0;padding:10px 18px;border-radius:10px;cursor:pointer;margin:6px\";\n      btn.onclick=function(){var fresh=new URL(location.href);fresh.searchParams.set(\"_numo_reload\",String(Date.now()));location.replace(fresh.toString());};\n      var a=document.createElement(\"a\");\n      a.href=\"https://wa.me/966542758318\";\n      a.target=\"_blank\";a.rel=\"noopener noreferrer\";a.textContent=\"الدعم الفني\";\n      a.style.cssText=\"color:#1F2B5E;margin:6px;text-decoration:underline\";\n      box.appendChild(p);box.appendChild(btn);box.appendChild(a);document.body.appendChild(box);\n    }\n    if(document.body)show();else document.addEventListener(\"DOMContentLoaded\",show,{once:true});\n  }\n  function chunkError(v){return /ChunkLoadError|Loading chunk [^ ]+ failed|Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(String(v||\"\"));}\n  window.addEventListener(\"error\",function(e){\n    var t=e.target;\n    if(t&&t.tagName===\"SCRIPT\"&&t.src){try{var s=new URL(t.src,location.href);if(s.origin===location.origin&&s.pathname.indexOf(\"/_next/static/\")===0){recover();return;}}catch(_){}}\n    if(chunkError(e.message)||(e.error&&chunkError(e.error.name)))recover();\n  },true);\n  window.addEventListener(\"unhandledrejection\",function(e){var r=e.reason;if(chunkError(r&&(r.name+\" \"+r.message)||r))recover();});\n})();" }} /></head>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-xl bg-[#1F2B5E] px-4 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:right-4 focus:top-4"
        >
          تجاوز إلى المحتوى الرئيسي
        </a>
        <NumoMotionOverride />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
      </body>
    </html>
  );
}
