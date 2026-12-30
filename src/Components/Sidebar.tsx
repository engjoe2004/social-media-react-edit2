import { useSearchParams } from "react-router-dom";
import { Newspaper, Sparkles, Globe, Bookmark } from "lucide-react";

const items = [
  { key: "feed", label: "Feed", icon: Newspaper },
  { key: "mine", label: "My Posts", icon: Sparkles },
  { key: "community", label: "Community", icon: Globe },
  { key: "saved", label: "Saved", icon: Bookmark },
];

export default function Sidebar() {
  const [params, setParams] = useSearchParams();
  const active = params.get("tab") ?? "feed";

  return (
    <div className="grid w-full grid-cols-2 gap-1 rounded-3xl bg-white p-3 shadow-lg lg:block">
      {items.map((item) => (
        <button
          key={item.label}
          onClick={() => setParams(item.key === "feed" ? {} : { tab: item.key })}
          aria-current={item.key === active ? "page" : undefined}
          className={
            item.key === active
              ? "flex w-full items-center gap-3 rounded-2xl bg-blue-50 px-4 py-3 text-base font-bold text-blue-500"
              : "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-base font-bold text-slate-700 hover:bg-slate-50"
          }
        >
          <item.icon size={22} />
          {item.label}
        </button>
      ))}
    </div>
  );
}