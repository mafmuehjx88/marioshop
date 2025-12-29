
"use client";

import { Button } from '../ui/button';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { Menu, ShieldCheck } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
    Newspaper, 
    BellRing, 
    Users, 
    Megaphone, 
    ShoppingBag, 
    Wallet, 
    CheckCheck,
    Lock,
    Shield,
    Info,
    Package,
    Image as ImageIcon
} from "lucide-react";
import { cn } from '@/lib/utils';
import NotificationBell from './NotificationBell';

const adminNavItems = [
    { title: "All Orders", href: "/admin/orders", icon: ShoppingBag },
    { title: "Product Management", href: "/admin/products", icon: Package },
    { title: "Image Management", href: "/admin/images", icon: ImageIcon },
    { title: "User Management", href: "/admin/users", icon: Users },
    { title: "Manual Top-Up", href: "/admin/manual-top-up", icon: Wallet },
    { title: "Top-Up Requests", href: "/admin/top-up-requests", icon: CheckCheck },
    { title: "Home Notice", href: "/admin/home-notice", icon: Megaphone },
    { title: "Announce Notice", href: "/admin/announce-notice", icon: Newspaper },
    { title: "Send Notification", href: "/admin/send-notification", icon: BellRing }
];

const userNavItems = [
    { title: "How to Use", href: "/how-to-use", icon: Info },
    { title: "Change Password", href: "/settings/change-password", icon: Lock },
    { title: "Privacy Policy", href: "/privacy", icon: Shield },
];


function AdminSheet() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                    <ShieldCheck className="h-6 w-6 text-white" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0">
                 <SheetHeader className="p-6 pb-0 sr-only">
                    <SheetTitle>Admin Panel</SheetTitle>
                 </SheetHeader>
                 <div className="p-6">
                    <h2 className="text-lg font-semibold text-primary">Admin Panel</h2>
                    <div className="mt-6 flex flex-col gap-2">
                        {adminNavItems.map(item => (
                            <Button key={item.href} variant="ghost" className="justify-start" asChild>
                                <Link href={item.href}>
                                    <item.icon className="mr-2 h-5 w-5" />
                                    {item.title}
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}

function UserSheet() {
     return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className='text-white'>
                    <Menu className="h-6 w-6" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0">
                 <SheetHeader className="p-6 pb-0 sr-only">
                    <SheetTitle>Menu</SheetTitle>
                 </SheetHeader>
                 <div className="p-6">
                    <h2 className="text-lg font-semibold text-primary">Menu</h2>
                    <div className="mt-6 flex flex-col gap-2">
                        {userNavItems.map(item => (
                            <Button key={item.href} variant="ghost" className="justify-start" asChild>
                                <Link href={item.href}>
                                    <item.icon className="mr-2 h-5 w-5" />
                                    {item.title}
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}

export default function Header() {
  const { user, isAdmin } = useAuth();
  
  return (
    <header className={cn(
        "sticky top-0 z-20 flex h-16 items-center justify-between px-4 bg-background"
    )}>
      {/* Left Section */}
      <div className="flex items-center gap-2">
        { user && <UserSheet /> }
      </div>
      
      {/* Right Section */}
      <div className="flex items-center gap-2">
        { user && isAdmin && <AdminSheet /> }
        { user && <NotificationBell /> }
        { !user && <div className="w-10 h-10"></div> }
      </div>
    </header>
  );
}
