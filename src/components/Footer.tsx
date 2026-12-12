export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border-soft bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center gap-2">
            <span className="text-xl">🪽</span>
            <span className="font-bold text-gradient">AION2 SHOP</span>
          </div>
          <p className="text-center text-sm text-text-faint">
            เว็บขายไอดี · ไอเทม · คินา Aion 2 · ปลอดภัย โปร่งใส มี Credit Log
          </p>
          <div className="flex gap-4 text-sm text-text-dim">
            <a href="#" className="hover:text-cyan">
              Discord
            </a>
            <a href="#" className="hover:text-cyan">
              Facebook
            </a>
            <a href="#" className="hover:text-cyan">
              Line
            </a>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-text-faint">
          © 2026 AION2 SHOP · ไม่เกี่ยวข้องกับ NCSOFT · ใช้เพื่อการซื้อขายในชุมชนเท่านั้น
        </div>
      </div>
    </footer>
  );
}
