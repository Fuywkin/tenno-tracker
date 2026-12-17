import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import {
  CalendarDays,
  Orbit,
  PanelsTopLeft,
  Skull,
  Swords,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const data = {
  navMain: [
    {
      title: "Navigation",
      items: [
        {
          title: "Overview",
          url: "/",
          icon: PanelsTopLeft,
        },
        {
          title: "Active Fissures",
          url: "/fissures",
          icon: Orbit,
        },
        {
          title: "Höllvania Calendar",
          url: "/calendar",
          icon: CalendarDays,
        },
        {
          title: "Deep Archimedea",
          url: "/archimedeas",
          icon: Skull,
        },
        {
          title: "Duviri Circuit",
          url: "/duviri",
          icon: Swords,
        },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const pathname = usePathname();

  return (
    <Sidebar {...props}>
      <SidebarHeader className="px-3 py-3">
        <Link
          href={"/"}
          className="hover:bg-sidebar-accent rounded-lg transition duration-200 py-1"
        >
          <div className="flex items-center gap-2.5 px-1">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Orbit className="size-4" />
            </div>
            <div className="min-w-0 space-y-0.5">
              <p className="truncate text-sm font-semibold tracking-tight">
                Warframe Tracker
              </p>
              <p className="text-[11px] text-muted-foreground">Origin System</p>
            </div>
          </div>
        </Link>
      </SidebarHeader>
      <SidebarContent className="gap-1 px-2">
        {data.navMain.map((group) => (
          <SidebarGroup key={group.title} className="py-2">
            <SidebarGroupLabel className="px-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
              {group.title}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="gap-1">
                {group.items.map((item) => {
                  const isActive =
                    pathname === item.url ||
                    pathname.startsWith(`${item.url}/`);

                  return (
                    <SidebarMenuItem key={item.title}>
                      <Link href={item.url}>
                        <SidebarMenuButton
                          isActive={isActive}
                          tooltip={item.title}
                          className="h-9 px-2.5 transition-colors"
                        >
                          {item.icon && (
                            <item.icon className="size-4 shrink-0" />
                          )}
                          <span className="text-sm font-medium">
                            {item.title}
                          </span>
                        </SidebarMenuButton>
                      </Link>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
