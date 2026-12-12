import Link from "next/link";
import { Agent } from "@/lib/data";

export default function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link href={`/agents/${agent.id}`} className="block">
      <div className="card-hover flex h-full flex-col rounded-2xl border border-border-soft bg-surface p-5">
        <div className="mb-4 flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface2 text-3xl">
            {agent.avatar}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-text">{agent.name}</h3>
            <div className="flex items-center gap-1 text-sm text-gold">
              ★ {agent.rating.toFixed(2)}
              <span className="text-text-faint">
                · {agent.totalSales} ขาย
              </span>
            </div>
          </div>
        </div>

        <p className="mb-4 line-clamp-2 flex-1 text-sm text-text-dim">
          {agent.bio}
        </p>

        <div className="grid grid-cols-2 gap-3 border-t border-border-soft pt-4 text-center">
          <div>
            <div className="text-lg font-bold text-cyan">{agent.successRate}%</div>
            <div className="text-xs text-text-faint">สำเร็จ</div>
          </div>
          <div>
            <div className="text-lg font-bold text-gold">{agent.totalSales}</div>
            <div className="text-xs text-text-faint">ออเดอร์</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
