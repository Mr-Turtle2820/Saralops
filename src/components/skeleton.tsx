/** A grey stand-in the size of what's coming. Size it with `className`. */
export const Bone = ({ className }: { className: string }) => <span className={`block animate-pulse rounded-[10px] bg-surface motion-reduce:animate-none ${className}`} />;

export function CardBones({ count }: { count: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <Bone key={i} className="h-[15.75rem] !rounded-[16px]" />
      ))}
    </div>
  );
}
