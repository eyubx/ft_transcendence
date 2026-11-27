type StatCardProps = {
  count: number;
  title: string;
  className: string,
};

function StatCard({count, title, className}: StatCardProps) {
  return (
    <div className={` flex border-2  gap-2 h-10 rounded-2xl py-5 p-2 justify-center items-center ${className}`}>
      <h1>{count}</h1>
      <h4>{title}</h4>
    </div>
  );
}

export default StatCard;