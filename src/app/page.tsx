import Link from "next/link";
import { products, agents } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import AgentCard from "@/components/AgentCard";

export default function HomePage() {
  const featured = products.filter((p) => p.status === "available").slice(0, 4);
  const topAgents = agents.slice(0, 3);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border-soft">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--surface3)_0%,_transparent_60%)] opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-4 py-1.5 text-sm text-cyan">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
              Aion 2 · Official Style
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              <span className="text-gradient">AION2 SHOP</span>
            </h1>
            <p className="mb-8 text-lg text-text-dim sm:text-xl">
              ขายไอดี · ไอเทม · คินา
              <br />
              โปร่งใส มี <span className="text-cyan font-medium">Credit Log</span> ของเอเจนต์ให้ตรวจสอบได้จริง
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/products"
                className="rounded-xl bg-gradient-to-r from-gold-lo to-gold px-8 py-3.5 text-base font-semibold text-[#1a1405] transition hover:from-gold hover:to-gold-hi glow-gold"
              >
                ดูสินค้าทั้งหมด
              </Link>
              <Link
                href="/agents"
                className="rounded-xl border border-border bg-surface2 px-8 py-3.5 text-base font-medium text-text transition hover:border-cyan hover:text-cyan"
              >
                ดูเอเจนต์ & Credit
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border-soft bg-surface/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:grid-cols-4 sm:px-6">
          {[
            { label: "สินค้าพร้อมขาย", value: products.filter((p) => p.status === "available").length },
            { label: "เอเจนต์", value: agents.length },
            { label: "ออเดอร์สำเร็จ", value: agents.reduce((s, a) => s + a.totalSales, 0) },
            { label: "คะแนนเฉลี่ย", value: "4.9★" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-gold sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-sm text-text-faint">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-text">สินค้าแนะนำ</h2>
            <p className="mt-1 text-text-dim">ไอดีและไอเทมคุณภาพจากเอเจนต์ที่ไว้ใจได้</p>
          </div>
          <Link href="/products" className="hidden text-sm font-medium text-cyan hover:underline sm:block">
            ดูทั้งหมด →
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="border-t border-border-soft bg-surface/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-text">เอเจนต์แนะนำ</h2>
              <p className="mt-1 text-text-dim">ตรวจสอบ Credit Log และประวัติการขายได้ทุกคน</p>
            </div>
            <Link href="/agents" className="hidden text-sm font-medium text-cyan hover:underline sm:block">
              ดูทั้งหมด →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topAgents.map((a) => (
              <AgentCard key={a.id} agent={a} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl border border-border-soft bg-surface p-8 sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-2xl font-bold text-text">ทำไมต้องซื้อที่นี่?</h2>
            <p className="mb-8 text-text-dim">
              ระบบ Credit Log โปร่งใส ลูกค้าสามารถเปิดดูประวัติการขายของเอเจนต์ได้ทันที ก่อนตัดสินใจซื้อ
            </p>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                { icon: "📋", title: "Credit Log", desc: "ประวัติการขายจริง เปิดดูได้" },
                { icon: "🛡️", title: "ปลอดภัย", desc: "เอเจนต์ผ่านการตรวจสอบ" },
                { icon: "⚡", title: "ส่งไว", desc: "ส่วนใหญ่ส่งภายใน 15-30 นาที" },
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <div className="mb-3 text-3xl">{item.icon}</div>
                  <div className="font-semibold text-text">{item.title}</div>
                  <div className="mt-1 text-sm text-text-faint">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
