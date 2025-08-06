import * as React from "react"; 
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import { sidebarMenu } from "./sidebar/sidebar";
import logoSima from "@/assets/logo_sima2.png"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {

  return (
    <Sidebar collapsible="icon" {...props} variant="inset" className="bg-blue-950 text-white">
      <SidebarHeader className="bg-blue-950 text-white">
        <TeamSwitcher teams={[{ name: "SIMA", logo: logoSima, plan: "" }]} />
      </SidebarHeader >
      <SidebarContent className="bg-blue-950 text-white">
        <NavMain items={sidebarMenu}/>
     </SidebarContent>
      <SidebarRail /> 
    </Sidebar>
  );
}