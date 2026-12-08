"use client";
import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error("NUMO page error", error); }, [error]);
  return (
    <main dir="rtl" style={{minHeight:"70vh",display:"grid",placeItems:"center",padding:24,fontFamily:"Arial,sans-serif",color:"#1F2B5E",background:"#f8f9fd"}}>
      <section role="alert" style={{maxWidth:520,width:"100%",textAlign:"center",background:"#fff",border:"1px solid #dfe3ef",borderRadius:24,padding:28}}>
        <p style={{color:"#B1785C",fontWeight:700}}>NUMO | محاكي نُمو</p>
        <h1 style={{fontSize:24,fontWeight:800}}>تعذر عرض هذه الصفحة</h1>
        <p style={{lineHeight:1.8}}>حدث خلل غير متوقع في المتصفح. حاول إعادة عرض الصفحة. إذا كنت داخل اختبار، لا تغلق الصفحة قبل التواصل مع الدعم عند استمرار المشكلة.</p>
        <button type="button" onClick={reset} style={{background:"#1F2B5E",color:"#fff",padding:"12px 24px",borderRadius:12,border:0,cursor:"pointer",margin:6}}>إعادة المحاولة</button>
        <button type="button" onClick={()=>window.location.reload()} style={{background:"#fff",color:"#1F2B5E",padding:"12px 24px",borderRadius:12,border:"1px solid #1F2B5E",cursor:"pointer",margin:6}}>تحديث الصفحة</button>
        <p><a href="https://wa.me/966542758318" target="_blank" rel="noopener noreferrer" style={{color:"#1F2B5E",textDecoration:"underline"}}>التواصل مع الدعم الفني</a></p>
      </section>
    </main>
  );
}
