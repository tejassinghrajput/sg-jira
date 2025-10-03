"use client";

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Module, SubModule } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ModuleNavigatorProps {
  modules: Module[];
  subModules: SubModule[];
  onFilterChange: (filter: { type: 'all' | 'module' | 'sub-module'; id: number | null }) => void;
  activeFilter: { type: 'all' | 'module' | 'sub-module'; id: number | null };
}

export function ModuleNavigator({ modules, subModules, onFilterChange, activeFilter }: ModuleNavigatorProps) {
  
  const handleFilterClick = (type: 'all' | 'module' | 'sub-module', id: number | null) => {
    onFilterChange({ type, id });
  };
  
  const getButtonClass = (type: 'all' | 'module' | 'sub-module', id: number | null) => {
    return cn(
        "w-full justify-start font-normal h-8",
        activeFilter.type === type && activeFilter.id === id ? "bg-accent text-accent-foreground" : "hover:bg-accent/50",
    );
  };

  return (
    <Card className="w-64 flex-shrink-0 h-full flex flex-col">
      <CardHeader>
        <Button variant="ghost" className={getButtonClass('all', null)} onClick={() => handleFilterClick('all', null)}>
          Show All
        </Button>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        <Accordion type="multiple" className="w-full">
          {modules.map(module => {
            const childrenSubModules = subModules.filter(sm => sm.moduleId === module.id);
            return (
              <AccordionItem value={`module-${module.id}`} key={module.id}>
                <div className={cn("rounded-md", activeFilter.type === 'module' && activeFilter.id === module.id && "bg-accent")}>
                    <div className="flex items-center"
                        onClick={(e) => {
                            if (e.target === e.currentTarget) handleFilterClick('module', module.id);
                        }}
                    >
                        <span 
                            className={cn("flex-1 p-2 cursor-pointer text-sm font-medium", activeFilter.type === 'module' && activeFilter.id === module.id && "text-accent-foreground")}
                            onClick={() => handleFilterClick('module', module.id)}
                        >
                            {module.name}
                        </span>
                        {childrenSubModules.length > 0 && (
                            <AccordionTrigger className={cn("py-2 pr-2 w-auto", activeFilter.type === 'module' && activeFilter.id === module.id && "text-accent-foreground hover:no-underline")} />
                        )}
                    </div>
                </div>

                {childrenSubModules.length > 0 && (
                  <AccordionContent>
                    <div className="pl-4 mt-2 space-y-1">
                      {childrenSubModules.map(subModule => (
                        <Button
                          key={subModule.id}
                          variant="ghost"
                          className={getButtonClass('sub-module', subModule.id)}
                          onClick={() => handleFilterClick('sub-module', subModule.id)}
                        >
                          {subModule.name}
                        </Button>
                      ))}
                    </div>
                  </AccordionContent>
                )}
              </AccordionItem>
            );
          })}
        </Accordion>
      </CardContent>
    </Card>
  );
}
