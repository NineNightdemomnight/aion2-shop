import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; faction?: string }>;
}) {
  const params = await searchParams;
  const type = params?.type;
  const faction = params?.faction;

  let filtered = products;
  if (type) filtered = filtered.filter((p) => p.type === type);
  if (faction) filtered = filtered.filter((p) => p.faction === faction || p.faction === "Any");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text">สินค้าทั้งหมด</h1>
        <p className="mt-2 text-text-dim">พบ {filtered.length} รายการ</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <a href="/products" className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${!type && !faction ? "bg-cyan text-bg" : "border border-border bg-surface2 text-text-dim hover:border-cyan hover:text-cyan"}`}>ทั้งหมด</a>
        <a href="/products?type=account" className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${type === "account" ? "bg-cyan text-bg" : "border border-border bg-surface2 text-text-dim hover:border-cyan hover:text-cyan"}`}>ไอดี</a>
        <a href="/products?type=item" className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${type === "item" ? "bg-cyan text-bg" : "border border-border bg-surface2 text-text-dim hover:border-cyan hover:text-cyan"}`}>ไอเทม</a>
        <a href="/products?type=kinah" className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${type === "kinah" ? "bg-cyan text-bg" : "border border-border bg-surface2 text-text-dim hover:border-cyan hover:text-cyan"}`}>คินา</a>
        <a href="/products?faction=Elyos" className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${faction === "Elyos" ? "bg-cyan text-bg" : "border border-border bg-surface2 text-text-dim hover:border-cyan hover:text-cyan"}`}>Elyos</a>
        <a href="/products?faction=Asmodian" className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${faction === "Asmodian" ? "bg-cyan text-bg" : "border border-border bg-surface2 text-text-dim hover:border-cyan hover:text-cyan"}`}>Asmodian</a>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border-soft bg-surface py-20 text-center text-text-dim">ไม่พบสินค้าในหมวดนี้</div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
