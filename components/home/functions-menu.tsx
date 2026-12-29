'use client';

import * as NavigationMenu from '@radix-ui/react-navigation-menu';
import Link from 'next/link';
import { ChevronDown, Sigma, Braces } from 'lucide-react';

interface FunctionsMenuProps {
  excelCount: number;
  powerQueryCount: number;
}

export function FunctionsMenu({ excelCount, powerQueryCount }: FunctionsMenuProps) {
  return (
    <NavigationMenu.Root className="relative" delayDuration={100}>
      <NavigationMenu.List className="flex">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="group flex items-center gap-1 text-sm text-fd-muted-foreground outline-none transition-colors hover:text-fd-foreground data-[state=open]:text-fd-foreground">
            Functions
            <ChevronDown className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content
            className="absolute top-full left-1/2 mt-3 w-[380px] -translate-x-1/2 rounded-xl border border-fd-border bg-fd-card p-4 shadow-lg data-[motion=from-end]:animate-in data-[motion=from-end]:fade-in data-[motion=from-start]:animate-in data-[motion=from-start]:fade-in data-[motion=to-end]:animate-out data-[motion=to-end]:fade-out data-[motion=to-start]:animate-out data-[motion=to-start]:fade-out"
          >
            <span className="px-2.5 text-[10px] font-mono tracking-wider text-fd-muted-foreground uppercase">
              Function references
            </span>
            <ul className="mt-1.5 flex flex-col gap-1.5">
              <li>
                <NavigationMenu.Link asChild>
                  <Link
                    href="/functions"
                    className="flex items-start gap-3 rounded-lg border border-fd-border p-3 transition-colors hover:bg-fd-background"
                  >
                    <Sigma className="mt-0.5 size-4 shrink-0 text-fd-primary" />
                    <span className="flex flex-col">
                      <span className="flex items-center gap-2 text-sm font-medium text-fd-foreground">
                        Excel Functions
                        <span className="font-mono text-xs font-normal text-fd-muted-foreground">
                          {excelCount}
                        </span>
                      </span>
                      <span className="text-xs text-fd-muted-foreground">
                        Worksheet functions, VBA, and custom functions.
                      </span>
                    </span>
                  </Link>
                </NavigationMenu.Link>
              </li>
              <li>
                <NavigationMenu.Link asChild>
                  <Link
                    href="/power-query-functions"
                    className="flex items-start gap-3 rounded-lg border border-fd-border p-3 transition-colors hover:bg-fd-background"
                  >
                    <Braces className="mt-0.5 size-4 shrink-0 text-fd-primary" />
                    <span className="flex flex-col">
                      <span className="flex items-center gap-2 text-sm font-medium text-fd-foreground">
                        Power Query
                        <span className="font-mono text-xs font-normal text-fd-muted-foreground">
                          {powerQueryCount}
                        </span>
                      </span>
                      <span className="text-xs text-fd-muted-foreground">
                        M-language functions for shaping and loading data.
                      </span>
                    </span>
                  </Link>
                </NavigationMenu.Link>
              </li>
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}
