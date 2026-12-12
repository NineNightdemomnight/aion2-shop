import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getAgent, formatPrice } from "@/lib/data";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const agent = getAgent(product.agentId);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link href="/products" className="mb-6 inline-flex items-center gap-1 text-sm text-text-dim hover:text-cyan">
        ← กลับไปหน้ารายการ
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="flex aspect-square items-center justify-center rounded-2xl border border-border-soft bg-gradient-to-br from-surface2 to-surface3 text-8xl">
          {product.image}
        </div>

        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <span className="rounded-full bg-surface2 px-3 py-1 text-xs text-text-faint">
              {product.type === "account" ? "ไอดี" : product.type === "kinah" ? "คินา" : "ไอเทม"}
            </span>
            {product.faction !== "Any" && (
              <span className="rounded-full bg-cyan/15 px-3 py-1 text-xs text-cyan">{product.faction}</span>
            )}
            <span className={`rounded-full px-3 py-1 text-xs ${
              product.status === "available" ? "bg-ok/20 text-ok" : product.status === "reserved" ? "bg-warn/20 text-warn" : "bg-error/20 text-error"
            }`}>
              {product.status === "available" ? "พร้อมขาย" : product.status === "reserved" ? "จองแล้ว" : "ขายแล้ว"}
            </span>
          </div>

          <h1 className="mb-3 text-3xl font-bold text-text">{product.title}</h1>
          <p className="mb-6 text-text-dim">{product.description}</p>

          <div className="mb-6 grid grid-cols-2 gap-4 rounded-xl border border-border-soft bg-surface p-4">
            <div>
              <div className="text-xs text-text-faint">เซิร์ฟเวอร์</div>
              <div className="font-medium text-text">{product.server}</div>
            </div>
            {product.class && (
              <div>
                <div className="text-xs text-text-faint">อาชีพ</div>
                <div className="font-medium text-text">{product.class}</div>
              </div>
            )}
            {product.level && (
              <div>
                <div className="text-xs text-text-faint">เลเวล</div>
                <div className="font-medium text-text">{product.level}</div>
              </div>
            )}
            <div>
              <div className="text-xs text-text-faint">วันที่ลง</div>
              <div className="font-medium text-text">{product.createdAt}</div>
            </div>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-surface2 px-2.5 py-1 text-xs text-text-faint">{tag}</span>
            ))}
          </div>

          <div className="mb-8 text-3xl font-bold text-gold">{formatPrice(product.price)}</div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              className="flex-1 rounded-xl bg-gradient-to-r from-gold-lo to-gold py-3.5 text-center font-semibold text-[#1a1405] transition hover:from-gold hover:to-gold-hi glow-gold disabled:opacity-50"
              disabled={product.status !== "available"}
            >
              {product.status === "available" ? "ติดต่อซื้อเลย" : "ไม่พร้อมขาย"}
            </button>
            {agent && (
              <Link href={`/agents/${agent.id}`} className="rounded-xl border border-border bg-surface2 px-6 py-3.5 text-center font-medium text-text transition hover:border-cyan hover:text-cyan">
                ดูเอเจนต์
              </Link>
            )}
          </div>

          {agent && (
            <Link href={`/agents/${agent.id}`} className="mt-8 flex items-center gap-4 rounded-xl border border-border-soft bg-surface p-4 transition hover:border-cyan">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface2 text-2xl">{agent.avatar}</div>
              <div className="flex-1">
                <div className="font-semibold text-text">{agent.name}</div>
                <div className="text-sm text-text-faint">★ {agent.rating} · {agent.totalSales} ขาย · สำเร็จ {agent.successRate}%</div>
              </div>
              <span className="text-sm text-cyan">ดู Credit →</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
