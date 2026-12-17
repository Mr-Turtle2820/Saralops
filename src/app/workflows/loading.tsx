import { SiteShell } from "@/components/site-shell";
import { Bone, CardBones } from "@/components/skeleton";

export default function Loading() {
  return (
    <SiteShell>
      <div role="status" className="container-page pt-16 @3xl:pt-24">
        <span className="sr-only">Loading workflows</span>
        <Bone className="h-[4.5rem] w-full max-w-[34rem]" />
        <div className="mt-16 grid grid-cols-2 gap-3 @5xl:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <Bone className="col-span-2 h-12 @5xl:col-span-1" />
          {[0, 1, 2, 3].map((i) => (
            <Bone key={i} className="h-12" />
          ))}
        </div>
        <Bone className="mt-5 h-11 w-full max-w-[38rem]" />
        <div className="mt-24">
          <CardBones count={6} />
        </div>
      </div>
    </SiteShell>
  );
}
