"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Folder } from "lucide-react";
import { projects as allProjects, modules as allModules, subModules as allSubModules } from '@/lib/data';
import { useAuth } from "@/hooks/use-auth";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function ShadcnSidebar() {
  const { currentUser, hasPermission } = useAuth();
  const pathname = usePathname();
  const { isMobile } = useSidebar();

  if (!currentUser) return null;

  const userProjects = allProjects.filter(p => p.assignedUsers.includes(currentUser.id));

  const isActive = (path: string) => pathname === path || (path !== '/dashboard' && pathname.startsWith(path));

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Logo />
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Projects</SidebarGroupLabel>
          <SidebarMenu>
            {userProjects.map((project) => {
              const projectModules = allModules.filter(m => m.projectId === project.id);
              return (
                <SidebarMenuItem key={project.id}>
                  <SidebarMenuButton asChild>
                    <Link href={`/projects/${project.id}`} className={cn(isActive(`/projects/${project.id}`) && "font-medium")}>
                      <Folder className="mr-2 h-4 w-4" />
                      {project.name}
                    </Link>
                  </SidebarMenuButton>
                  {projectModules.length > 0 && (
                    <SidebarMenu>
                      {projectModules.map((module) => {
                        const moduleSubModules = allSubModules.filter(sm => sm.moduleId === module.id);
                        return (
                          <SidebarMenuItem key={module.id}>
                            <SidebarMenuButton asChild>
                              <Link href={`/projects/${project.id}?module=${module.id}`} className="ml-4">
                                {module.name}
                              </Link>
                            </SidebarMenuButton>
                            {moduleSubModules.length > 0 && (
                              <SidebarMenu>
                                {moduleSubModules.map((subModule) => (
                                  <SidebarMenuItem key={subModule.id}>
                                    <SidebarMenuButton asChild>
                                      <Link href={`/projects/${project.id}?subModule=${subModule.id}`} className="ml-8">
                                        {subModule.name}
                                      </Link>
                                    </SidebarMenuButton>
                                  </SidebarMenuItem>
                                ))}
                              </SidebarMenu>
                            )}
                          </SidebarMenuItem>
                        );
                      })}
                    </SidebarMenu>
                  )}
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        Footer
      </SidebarFooter>
    </Sidebar>
  );
}
