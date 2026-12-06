export default function Loading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f6fa] text-[#1F2B5E]" aria-busy="true">
      <div role="status" className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#d9d6e4] border-t-[#6366F1]" />
        <div className="font-black">جاري التحميل...</div>
      </div>
    </main>
  );
}
