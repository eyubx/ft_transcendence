import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  icon: LucideIcon;
  count: number;
  title: string;
  className: string,
};

function StatCard({ icon: Icon, count, title, className}: StatCardProps) {
  return (
    <div className={`w-1/3 gap-2 flex flex-col p-3  rounded-2xl ${className}`}>
      <Icon />
      <h1 className="text-black">{count}</h1>
      <h4>{title}</h4>
    </div>
  );
}

export default StatCard;