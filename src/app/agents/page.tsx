import { agents } from "@/lib/data";
import AgentCard from "@/components/AgentCard";

export default function AgentsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text">เอเจนต์ทั้งหมด</h1>
        <p className="mt-2 text-text-dim">ตรวจสอบ Credit Log และประวัติการขายของเอเจนต์ก่อนซื้อ</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <AgentCard key={a.id} agent={a} />
        ))}
      </div>
    </div>
  );
}
