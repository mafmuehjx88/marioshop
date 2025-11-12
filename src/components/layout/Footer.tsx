
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ClipboardList, Wallet, User, ShoppingCart, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/orders", icon: ClipboardList, label: "Order" },
  { href: "/wallet", icon: Wallet, label: "Wallet" },
  { href: "/profile", icon: UserCircle, label: "Account" },
];

export default function Footer() {
  const pathname = usePathname();
  const { user, loading } = useAuth();

  const isAuthPage = pathname === '/login' || pathname === '/register';

  if (isAuthPage && !user) {
    return null;
  }
  
  if (loading) {
    return (
        <footer className="fixed bottom-0 left-0 right-0 z-20 mx-auto h-16 w-full max-w-md border-t border-white/20 bg-background/80 backdrop-blur-lg">
            <div className="flex h-full items-center justify-around">
                <div className="h-8 w-1/4 animate-pulse rounded-md bg-white/20"></div>
                <div className="h-8 w-1/4 animate-pulse rounded-md bg-white/20"></div>
                <div className="h-8 w-1/4 animate-pulse rounded-md bg-white/20"></div>
                <div className="h-8 w-1/4 animate-pulse rounded-md bg-white/20"></div>
            </div>
        </footer>
    )
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-20 mx-auto h-16 w-full max-w-md border-t border-white/20 bg-background/80 backdrop-blur-lg">
      <nav className="flex h-full items-center justify-around">
        {navItems.map((item) => {
          const isActive = (pathname === "/" && item.href === "/") || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 p-2 text-xs font-medium transition-colors w-full h-full",
                isActive ? "text-white" : "text-white/60 hover:text-white"
              )}
            >
              <item.icon className="h-6 w-6" />
              <span className="font-semibold">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}
