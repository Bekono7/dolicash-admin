import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Banknote, 
  PhoneCall, 
  Settings, 
  Shield,
  ChevronRight,
  DollarSign
} from "lucide-react";
import { NavLink } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { 
    title: "Dashboard", 
    url: "/", 
    icon: LayoutDashboard,
    description: "Vue d'ensemble"
  },
  { 
    title: "Utilisateurs", 
    url: "/users", 
    icon: Users,
    description: "Gestion des clients"
  },
  { 
    title: "Prêts", 
    url: "/loans", 
    icon: Banknote,
    description: "Gestion des prêts"
  },
  { 
    title: "Relances", 
    url: "/reminders", 
    icon: PhoneCall,
    description: "Suivi des paiements"
  },
  { 
    title: "Configuration", 
    url: "/config", 
    icon: Settings,
    description: "Taux et conditions"
  },
  { 
    title: "Sécurité", 
    url: "/security", 
    icon: Shield,
    description: "Supervision système"
  },
];

export function AppSidebar() {
  const getNavClasses = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-lg px-3 py-2 transition-all ${
      isActive 
        ? "bg-primary text-primary-foreground shadow-sm" 
        : "text-muted-foreground"
    }`;

  return (
    <Sidebar className="w-72" collapsible="none">
      <SidebarContent className="border-r bg-card">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-6 border-b">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <DollarSign className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-foreground">DoliCash</h1>
            <p className="text-xs text-muted-foreground">Administration</p>
          </div>
        </div>

        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-2">
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="h-auto p-0">
                    <NavLink to={item.url} end className={getNavClasses}>
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{item.title}</div>
                        <div className="text-xs opacity-70">{item.description}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 opacity-40" />
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* User section */}
        <div className="mt-auto p-4 border-t">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-muted">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-xs font-medium text-primary-foreground">AD</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">Admin</p>
              <p className="text-xs text-muted-foreground">admin@dolicash.com</p>
            </div>
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}