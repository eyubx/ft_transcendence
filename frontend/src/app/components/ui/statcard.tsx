type StatCardProps = {
  count: number;
  title: string;
  className: string,
};

function StatCard({count, title, className}: StatCardProps) {
  return (
    <div className={`w-1/3 flex border-2  gap-2 h-10 rounded-2xl p-4 justify-center items-center ${className}`}>
      <h1>{count}</h1>
      <h4>{title}</h4>
    </div>
  );
}

export default StatCard;