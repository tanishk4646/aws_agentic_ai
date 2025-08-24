"use client";

import Link from "next/link";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";

export default function Navbar() {
  return (
    <nav className="w-full shadow-md bg-white dark:bg-gray-900 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
          AWS-Agentic
        </Link>

        {/* Navigation Links */}
        <NavigationMenu>
          <NavigationMenuList className="flex gap-6 text-gray-700 dark:text-gray-200">
            <NavigationMenuItem>
              <Link href="/features/auth">Auth</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/features/dashboard">Dashboard</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/features/aws">AWS</Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </nav>
  );
}
