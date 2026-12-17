import { SiteShell } from "@/components/site-shell";
import { Bone } from "@/components/skeleton";

export default function Loading() {
  return (
    <SiteShell>
      <div role="status" className="container-page pt-28 @3xl:pt-32">
        <span className="sr-only">Loading workflow</span>
        <div className="grid grid-cols-1 gap-x-16 gap-y-10 @5xl:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            <Bone className="h-28 w-full max-w-[36rem]" />
            <Bone className="mt-5 h-7 w-full max-w-[30rem]" />
            <Bone className="mt-24 h-64 w-full !rounded-[16px]" />
          </div>
          <Bone className="h-[32rem] !rounded-[16px]" />
        </div>
      </div>
    </SiteShell>
  );
}
