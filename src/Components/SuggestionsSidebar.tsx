import { Link } from "react-router-dom";
import { Users, Search, UserPlus } from "lucide-react";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { followUser, getSuggestions } from "../Services/userService";
export default function SuggestionsSidebar() {
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(5);
  const client = useQueryClient();
  const { data: list = [], isLoading } = useQuery({
    queryKey: ["suggestions", limit],
    queryFn: () => getSuggestions(limit),
    select: (res): any[] => res.data.data.suggestions ?? res.data.data.users ?? [],
  });
  const follow = useMutation({
    mutationFn: followUser,
    onSuccess: () => { toast.success("Followed"); client.invalidateQueries({ queryKey: ["suggestions"] }); },
    onError: () => toast.error("Could not follow. Try again."),
  });
  const friends = list.filter((f) => `${f.name} ${f.username ?? ""}`.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="rounded-3xl bg-white p-5 shadow-lg">
      {/* header */}
      <div className="mb-5 flex items-center gap-3">
        <Users size={20} className="text-blue-500" />
        <h2 className="flex-1 text-base font-bold text-slate-900">
          Suggested Friends
        </h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-sm font-bold text-slate-600">
          {friends.length}
        </span>
      </div>

      {/* search */}
      <div className="relative mb-5">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search friends..."
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm placeholder:text-slate-400"
        />
      </div>

      {/* list */}
      <div className="space-y-4">
        {isLoading && <p className="text-sm text-slate-500">Loading…</p>}
        {friends.map((friend) => (
          <div
            key={friend._id}
            className="rounded-2xl border border-slate-200 p-4"
          >
            <div className="flex items-center gap-3">
              <img src={friend.photo} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-slate-900">
                  <Link to={`/profile/${friend._id}`} className="hover:underline">{friend.name}</Link>
                </p>
                <p className="truncate text-xs text-slate-400">@{friend.username}</p>
              </div>

              <button disabled={follow.isPending} onClick={() => follow.mutate(friend._id)} className="flex shrink-0 items-center gap-1.5 rounded-xl bg-blue-50 px-3 py-2 text-sm font-bold text-blue-500 hover:bg-blue-100">
                <UserPlus size={14} />
                Follow
              </button>
            </div>

            <span className="mt-3 inline-block rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
              {friend.followersCount ?? 0} followers
            </span>
          </div>
        ))}
      </div>

      {/* footer */}
      <button onClick={() => setLimit(limit + 5)} className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-100">
        View more
      </button>
    </div>
  );
}