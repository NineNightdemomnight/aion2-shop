import Link from "next/link";
import { Product, formatPrice, getAgent } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const agent = getAgent(product.agentId);

  const statusColor =
    product.status === "available"
      ? "bg-ok/20 text-ok"
      : product.status === "reserved"
        ? "bg-warn/20 text-warn"
        : "bg-error/20 text-error";

  const statusText =
    product.status === "available"
      ? "พร้อมขาย"
      : product.status === "reserved"
        ? "จองแล้ว"
        : "ขายแล้ว";

  return (
    <Link href={`/products/${product.id}`} className="block">
      <div className="card-hover group flex h-full flex-col overflow-hidden rounded-2xl border border-border-soft bg-surface">
        <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-surface2 to-surface3">
          <span className="text-5xl transition group-hover:scale-110">
            {product.image}
          </span>
          <span
            className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}
          >
            {statusText}
          </span>
          {product.faction !== "Any" && (
            <span className="absolute left-3 top-3 rounded-full bg-surface/80 px-2.5 py-0.5 text-xs font-medium text-cyan">
              {product.faction}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <div className="mb-1 text-xs text-text-faint">
            {product.type === "account"
              ? "ไอดี"
              : product.type === "kinah"
                ? "คินา"
                : product.type === "item"
                  ? "ไอเทม"
                  : "อื่น ๆ"}{" "}
            · {product.server}
          </div>
          <h3 className="mb-2 line-clamp-2 text-base font-semibold text-text group-hover:text-cyan">
            {product.title}
          </h3>
          <p className="mb-3 line-clamp-2 flex-1 text-sm text-text-dim">
            {product.description}
          </p>

          <div className="mb-3 flex flex-wrap gap-1.5">
            {product.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-surface2 px-2 py-0.5 text-[11px] text-text-faint"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-border-soft pt-3">
            <div>
              <div className="text-lg font-bold text-gold">
                {formatPrice(product.price)}
              </div>
              {agent && (
                <div className="text-xs text-text-faint">
                  โดย {agent.name} ★ {agent.rating}
                </div>
              )}
            </div>
            <span className="rounded-lg bg-cyan/10 px-3 py-1.5 text-xs font-medium text-cyan transition group-hover:bg-cyan group-hover:text-bg">
              ดูรายละเอียด
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
