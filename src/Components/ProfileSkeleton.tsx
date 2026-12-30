
import { Skeleton } from "@heroui/react";

export default function ProfileSkeleton() {
  return (
    <main>
      <div className="mx-auto max-w-7xl p-6">
        <div className="overflow-hidden rounded-3xl bg-white pb-10 shadow-lg">

          {/* Cover */}
          <Skeleton className="h-40 sm:h-80 w-full rounded-none" />

          {/* Profile Card */}
          <div className="relative mx-12 -mt-24 rounded-3xl bg-white p-8 shadow-lg">

            {/* Identity + Stats */}
            <div className="flex flex-wrap items-start justify-between gap-6">

              <div className="flex items-center gap-5">
                {/* Avatar */}
                <Skeleton className="h-32 w-32 shrink-0 rounded-full" />

                {/* User Info */}
                <div className="flex flex-col gap-3">
                  <Skeleton className="h-9 w-56 rounded-lg" />
                  <Skeleton className="h-6 w-40 rounded-lg" />
                  <Skeleton className="h-8 w-44 rounded-full" />
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="min-w-24 flex-1 sm:min-w-36 sm:flex-none rounded-2xl border border-slate-100 p-4"
                  >
                    <Skeleton className="mx-auto h-4 w-20 rounded-md" />
                    <Skeleton className="mx-auto mt-3 h-8 w-12 rounded-md" />
                  </div>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* About */}
              <div className="col-span-2 rounded-2xl bg-slate-100 p-5">
                <Skeleton className="h-5 w-24 rounded-md" />
                <Skeleton className="mt-5 h-5 w-64 rounded-md" />
                <Skeleton className="mt-4 h-5 w-48 rounded-md" />
              </div>

              {/* Counters */}
              <div className="col-span-1 flex flex-col gap-5">
                {[1, 2].map((item) => (
                  <div key={item} className="flex-1 rounded-2xl bg-slate-100 p-5">
                    <Skeleton className="h-4 w-24 rounded-md" />
                    <Skeleton className="mt-3 h-8 w-12 rounded-md" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex items-center justify-between rounded-3xl bg-white p-4 shadow-lg">
          <div className="flex gap-3">
            <Skeleton className="h-12 w-32 rounded-xl" />
            <Skeleton className="h-12 w-28 rounded-xl" />
          </div>
          <Skeleton className="h-7 w-10 rounded-full" />
        </div>

        {/* Posts */}
        <div className="mt-5 rounded-3xl bg-white p-6 shadow-lg">
          <Skeleton className="h-5 w-48 rounded-md" />
          <Skeleton className="mt-4 h-32 w-full rounded-2xl" />
        </div>
      </div>
    </main>
  );
}
