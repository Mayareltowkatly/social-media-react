import { useState } from "react";
import { Label, ListBox } from "@heroui/react";
import type { IconType } from "react-icons";
import { LuNewspaper, LuSparkles, LuGlobe, LuBookmark } from "react-icons/lu";

interface SidebarLink {
  id: string;
  label: string;
  icon: IconType;
}

const links: SidebarLink[] = [
  { id: "feed", label: "Feed", icon: LuNewspaper },
  { id: "my-posts", label: "My Posts", icon: LuSparkles },
  { id: "community", label: "Community", icon: LuGlobe },
  { id: "saved", label: "Saved", icon: LuBookmark },
];

interface SidebarProps {
  onChange?: (id: string) => void;
}

function Sidebar({ onChange }: SidebarProps) {
  const [selected, setSelected] = useState<string>("feed");

  return (
    <aside className="w-full rounded-2xl border border-indigo-100 bg-white/80 p-2 shadow-lg shadow-indigo-100/60 backdrop-blur">
      <ListBox
        aria-label="Sidebar navigation"
        selectionMode="single"
        disallowEmptySelection
        selectedKeys={new Set([selected])}
        onSelectionChange={(keys) => {
          const id = Array.from(keys as Set<string>)[0];
          if (!id) return;
          setSelected(id);
          onChange?.(id);
        }}
      >
        {links.map(({ id, label, icon: Icon }) => (
          <ListBox.Item
            key={id}
            id={id}
            textValue={label}
            className="flex cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 font-semibold text-slate-600 transition-all duration-200 data-[hovered=true]:bg-violet-50 data-[hovered=true]:text-violet-600 data-[selected=true]:bg-linear-to-r data-[selected=true]:from-blue-500 data-[selected=true]:to-violet-500 data-[selected=true]:text-white data-[selected=true]:shadow-md data-[selected=true]:shadow-violet-300/50"
          >
            <Icon className="h-5 w-5 shrink-0" />
            <Label className="text-inherit">{label}</Label>
          </ListBox.Item>
        ))}
      </ListBox>
    </aside>
  );
}

export default Sidebar;
