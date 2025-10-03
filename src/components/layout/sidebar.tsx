"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import { projects as allProjects, modules as allModules, subModules as allSubModules } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Grid, Folder, Settings, PanelLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

function NavContent() {
  const { currentUser } = useAuth();
  const pathname = usePathname();

  if (!currentUser) return null;

  const userProjects = allProjects.filter(p => p.assignedUsers.includes(currentUser.id));
  const isAdmin = currentUser.role === 'Administrator';

  const isActive = (path: string) => pathname === path || (path !== '/dashboard' && pathname.startsWith(path));

  return (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      <Link
        href="/dashboard"
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
          isActive('/dashboard') && 'bg-muted text-primary'
        )}
      >
        <Grid className="h-4 w-4" />
        Dashboard
      </Link>
      
      <Accordion type="multiple" className="w-full">
        {userProjects.map(project => {
          const projectModules = allModules.filter(m => m.projectId === project.id);
          return (
            <AccordionItem value={`project-${project.id}`} key={project.id}>
              <AccordionTrigger 
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary hover:no-underline",
                  isActive(`/projects/${project.id}`) && 'text-primary'
                )}
              >
                <Link href={`/projects/${project.id}`} className="flex items-center gap-3">
                  <Folder className="h-4 w-4" />
                  {project.name}
                </Link>
              </AccordionTrigger>
              <AccordionContent className="pl-8">
                {projectModules.map(module => {
                  const moduleSubModules = allSubModules.filter(sm => sm.moduleId === module.id);
                  if (moduleSubModules.length > 0) {
                    return (
                      <Accordion type="multiple" key={module.id}>
                        <AccordionItem value={`module-${module.id}`}>
                           <AccordionTrigger className="hover:no-underline text-muted-foreground text-xs">
                             {module.name}
                           </AccordionTrigger>
                           <AccordionContent className="pl-4">
                              {moduleSubModules.map(sm => (
                                <Link key={sm.id} href={`/projects/${project.id}?subModule=${sm.id}`} className="flex items-center gap-3 rounded-lg py-2 text-muted-foreground transition-all hover:text-primary text-xs">
                                  {sm.name}
                                </Link>
                              ))}
                           </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    )
                  }
                  return (
                     <Link key={module.id} href={`/projects/${project.id}?module=${module.id}`} className="flex items-center gap-3 rounded-lg py-2 text-muted-foreground transition-all hover:text-primary text-xs">
                        {module.name}
                      </Link>
                  )
                })}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>

      {isAdmin && (
        <div className="mt-auto pt-4 border-t border-muted">
           <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Admin</h3>
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                isActive('/admin') && 'bg-muted text-primary'
              )}
            >
              <Settings className="h-4 w-4" />
              Admin
            </Link>
        </div>
      )}
    </nav>
  )
}

export function AppSidebar() {
  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
              <Logo />
            </Link>
          </div>
          <div className="flex-1 overflow-auto py-2">
            <NavContent />
          </div>
        </div>
      </div>
      {/* Mobile Sidebar Trigger */}
      <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6 md:hidden">
        <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                  <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
                      <Logo />
                  </Link>
              </div>
              <div className="flex-1 overflow-auto py-2">
                <NavContent />
              </div>
            </SheetContent>
          </Sheet>
      </header>
    </>
  );
}
