"use client";

import Link from "next/link";
import { useState } from "react";
import { FaApple } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { Button } from "../ui/button";

export default function NavSection() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { name: "Store", href: "/store" },
    { name: "Mac", href: "/mac" },
    { name: "iPad", href: "/ipad" },
    { name: "iPhone", href: "/iphone" },
    { name: "Watch", href: "/watch" },
    { name: "AirPods", href: "/airpods" },
    { name: "TV & Home", href: "/tv-home" },
    { name: "Entertainment", href: "/entertainment" },
    { name: "Accessories", href: "/accessories" },
    { name: "Support", href: "/support" },
  ];

  return (
    <header className="bg-[#181818] sticky top-0 z-50 text-[rgba(255,255,255,0.85)]">
      {/* TOP BAR */}
      <div className="container">
        <div className="flex justify-between items-center py-3 px-4 md:px-0">
          {/* Left - Apple Logo */}
          <Link href="/" className="w-6 h-6 text-white">
            <FaApple className="w-full h-full" />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-10 text-[13px]">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link href={item.href}>{item.name}</Link>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Icon */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white text-[22px]"
            onClick={() => setOpen(!open)}
          >
            {open ? <IoClose /> : <RxHamburgerMenu />}
          </Button>
        </div>
      </div>

      {/* MOBILE SLIDE MENU */}
      <div
        className={`lg:hidden bg-[#181818] transition-all duration-300 ease-in-out overflow-hidden ${
          open ? "max-h-[500px] py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-6 text-center text-[15px]">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-1"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
