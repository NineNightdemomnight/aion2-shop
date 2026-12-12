import Link from "next/link";
import { notFound } from "next/navigation";
import { getAgent, getProductsByAgent, formatPrice } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default async function AgentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const agent = getAgent(id);
  if (!agent) notFound();

  const agentProducts = getProductsByAgent(agent.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link href="/agents" className="mb-6 inline-flex items-center gap-1 text-sm text-text-dim hover:text-cyan">
        ← กลับไปหน้ารายการเอเจนต์
      </Link>

      <div className="mb-10 rounded-2xl border border-border-soft bg-surface p-6 sm:p-8">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface2 text-4xl">{agent.avatar}</div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-text sm:text-3xl">{agent.name}</h1>
            <p className="mt-1 text-text-dim">{agent.bio}</p>
            <div className="mt-3 flex flex-wrap gap-4 text-sm">
              <span className="text-gold">★ {agent.rating.toFixed(2)}</span>
              <span className="text-text-faint">เข้าร่วม {agent.joinDate}</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center sm:gap-6">
            <div>
              <div className="text-xl font-bold text-cyan sm:text-2xl">{agent.totalSales}</div>
              <div className="text-xs text-text-faint">ออเดอร์</div>
            </div>
            <div>
              <div className="text-xl font-bold text-ok sm:text-2xl">{agent.successRate}%</div>
              <div className="text-xs text-text-faint">สำเร็จ</div>
            </div>
            <div>
              <div className="text-xl font-bold text-gold sm:text-2xl">{agent.rating}</div>
              <div className="text-xs text-text-faint">คะแนน</div>
            </div>
          </div>
        </div>
      </div>

      <section className="mb-12">
        <h2 className="mb-4 text-xl font-bold text-text">
          📋 Credit Log
          <span className="ml-2 text-sm font-normal text-text-faint">(เปิดให้ลูกค้าดูได้)</span>
        </h2>
        <div className="overflow-hidden rounded-2xl border border-border-soft bg-surface">
          {agent.credits.length === 0 ? (
            <div className="py-12 text-center text-text-dim">ยังไม่มีประวัติ</div>
          ) : (
            <ul className="divide-y divide-border-soft">
              {agent.credits.map((log) => (
                <li key={log.id} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`rounded px-2 py-0.5 text-[11px] font-medium ${
                        log.type === "sale" ? "bg-ok/15 text-ok" : log.type === "review" ? "bg-gold/15 text-gold" : "bg-error/15 text-error"
                      }`}>
                        {log.type === "sale" ? "ขาย" : log.type === "review" ? "รีวิว" : "คืนเงิน"}
                      </span>
                      <span className="text-xs text-text-faint">{log.date}</span>
                    </div>
                    <p className="mt-1 text-sm text-text">{log.description}</p>
                    {log.buyer && <p className="mt-0.5 text-xs text-text-faint">โดย {log.buyer}</p>}
                  </div>
                  <div className="text-right">
                    {log.amount && <div className="font-semibold text-gold">{formatPrice(log.amount)}</div>}
                    {log.rating && <div className="text-sm text-gold">{"★".repeat(log.rating)}</div>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-text">สินค้าของ {agent.name}</h2>
        {agentProducts.length === 0 ? (
          <div className="rounded-2xl border border-border-soft bg-surface py-12 text-center text-text-dim">ยังไม่มีสินค้า</div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {agentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
