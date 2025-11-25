"use client";

import { Space_Grotesk } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import { MenuIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import { NavbarSideBar } from "./NavbarSideBar";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-space-grotesk",
});

interface NavbarItemProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
}

const NavbarItem = ({ href, children, isActive }: NavbarItemProps) => {
  return (
    <Button
      asChild
      variant="outline"
      className={cn(
        "bg-transparent hover:bg-transparent rounded-full hover:border-primary border-transparent px-3.5 text-lg",
        isActive && "bg-black text-white hover:bg-black hover:text-white"
      )}>
      <Link href={href}>{children}</Link>
    </Button>
  );
};

const navbarItems = [
  { href: "/", children: "Home" },
  { href: "/products", children: "Products" },
  { href: "/store", children: "Store" },
  { href: "/about", children: "About" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <nav className="h-20 border-b bg-white w-screen flex  justify-between font-medium pl-12 lg:pl-24">
      <Link
        href="/"
        className={`${spaceGrotesk.className} text-xl lg:text-5xl flex items-center tracking-tight`}>
        .eNearby
      </Link>

      <NavbarSideBar
        items={navbarItems}
        open={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
      />

      <div className=" items-center gap-4 hidden lg:flex">
        {navbarItems.map((item) => (
          <NavbarItem
            key={item.href}
            href={item.href}
            isActive={pathname === item.href}>
            {item.children}
          </NavbarItem>
        ))}
      </div>

      <div className="hidden lg:flex items-center">
        <Button
          asChild
          variant="secondary"
          className="border-l border-t-0 border-b-0 border-r-0 bg-transparent h-full rounded-none px-12 hover:bg-pink-400 transition-colors text-lg">
          <Link href="/sign-in">Login</Link>
        </Button>
        <Button
          asChild
          className="border-l border-t-0 border-b-0 border-r-0 bg-black h-full px-12 rounded-none text-lg hover:bg-pink-400 hover:text-black transition-colors">
          <Link href="/sign-up">Start Selling</Link>
        </Button>
      </div>

      <div className="flex items-center justify-center lg:hidden mr-8">
        <Button
          variant="ghost"
          className="size-12 border-transparent bg-white"
          onClick={() => setIsSidebarOpen(true)}>
          <MenuIcon />
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;
