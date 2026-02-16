import React from "react";
import { Home, BarChart2, Zap, Settings } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
export function AppSidebar(): JSX.Element {
  const location = useLocation();
  const navigation = [
    { name: "Sanctuary", href: "/", icon: Home },
    { name: "Archive", href: "/archive", icon: BarChart2 },
  ];
  return (
    <Sidebar collapsible="icon" className="border-r border-border/40">
      <SidebarHeader>
        <div className="flex items-center gap-3 px-3 py-4">
          <div className="h-8 w-8 flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 shadow-glow">
            <Zap className="h-4 w-4 text-white fill-white" />
          </div>
          <span className="text-lg font-display font-bold tracking-tight">Luminalist</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {navigation.map((item) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  asChild
                  isActive={location.pathname === item.href}
                  tooltip={item.name}
                  className={cn(
                    "transition-all duration-200",
                    location.pathname === item.href ? "bg-primary/10 text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Link to={item.href}>
                    <item.icon className="h-4 w-4" />
                    <span>{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <div className="px-4 py-4 space-y-4">
          <div className="p-3 rounded-xl bg-secondary/30 border border-border/50">
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 mb-1">Status</p>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium">Synced Locally</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-muted-foreground/40 font-medium px-1">
            <span>v0.8.2</span>
            <Settings className="h-3 w-3 hover:text-foreground cursor-pointer transition-colors" />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}