"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Phone,
  Mail,
  Clock,
  ArrowRight,
} from "lucide-react";
import { navigation, siteInfo, type MenuItem } from "@/lib/navigation";

function DesktopMenu({ item }: { item: MenuItem }) {
  return (
    <div className="group relative">
      <Link
        href={item.href || "#"}
        className="flex items-center gap-1 py-5 text-sm font-medium text-slate-200 transition hover:text-yellow-400"
      >
        {item.title}
        {item.children && <ChevronDown size={14} />}
      </Link>

      {item.children && (
        <div className="invisible absolute left-0 top-full z-50 min-w-64 translate-y-2 rounded-xl border border-yellow-500/20 bg-[#071426] p-2 opacity-0 shadow-2xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {item.children.map((child) => (
            <Link
              key={child.href || child.title}
              href={child.href || "#"}
              className="block rounded-lg px-4 py-3 text-sm text-slate-300 transition hover:bg-yellow-500/10 hover:text-yellow-400"
            >
              {child.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileMenuItem({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <div className="flex items-center justify-between">
        <Link
          href={item.href || "#"}
          className="flex-1 py-3 text-sm font-medium text-slate-200"
        >
          {item.title}
        </Link>

        {item.children && (
          <button
            onClick={() => setOpen(!open)}
            className="p-3 text-yellow-400"
            aria-label={`Toggle ${item.title} submenu`}
            aria-expanded={open}
          >
            <ChevronDown
              size={18}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      {item.children && open && (
        <div className="mb-3 ml-4 border-l border-yellow-500/30 pl-4">
          {item.children.map((child) => (
            <Link
              key={child.href || child.title}
              href={child.href || "#"}
              className="block py-2 text-sm text-slate-400 hover:text-yellow-400"
            >
              {child.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#050d1b] shadow-lg">
      {/* Top Contact Bar */}
      <div className="hidden border-b border-white/10 bg-[#0a1425] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs text-slate-300">
          <p className="text-yellow-400">
            {siteInfo.name} • {siteInfo.tagline}
          </p>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock size={13} className="text-yellow-400" />
              {siteInfo.workingHours}
            </span>

            <a
              href={`tel:${siteInfo.phone}`}
              className="flex items-center gap-2 hover:text-yellow-400"
            >
              <Phone size={13} className="text-yellow-400" />
              {siteInfo.phone}
            </a>

            <a
              href={`mailto:${siteInfo.email}`}
              className="flex items-center gap-2 hover:text-yellow-400"
            >
              <Mail size={13} className="text-yellow-400" />
              {siteInfo.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 py-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500 bg-gradient-to-br from-yellow-300 to-yellow-700 text-lg font-bold text-[#071426]">
              E
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-wide text-white">
                {siteInfo.name}
              </h2>
              <p className="text-[10px] tracking-widest text-yellow-400">
                {siteInfo.tagline}
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 xl:flex">
            {navigation.map((item) => (
              <DesktopMenu key={item.title} item={item} />
            ))}
          </nav>

          {/* Auth Buttons */}
<div className="hidden items-center gap-3 lg:flex">
  <button
    type="button"
    onClick={() => window.dispatchEvent(new Event("open-login"))}
    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-400 to-amber-500 px-6 py-2.5 text-sm font-bold text-[#050D1B] shadow-lg shadow-yellow-500/20 transition-all duration-300 hover:-translate-y-0.5"
  >
    Login
    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </button>

  <button
    type="button"
    onClick={() => window.dispatchEvent(new Event("open-register"))}
    className="flex items-center gap-2 rounded-full border border-yellow-400 px-5 py-2.5 text-sm font-bold text-yellow-400 transition hover:bg-yellow-400 hover:text-[#071426]"
  >
    Register
    <ArrowRight size={16} />
  </button>
</div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg border border-white/10 p-2 text-white xl:hidden"
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-white/10 bg-[#071426] px-5 py-4 xl:hidden">
          {navigation.map((item) => (
            <MobileMenuItem key={item.title} item={item} />
          ))}

          <div className="flex gap-3 pt-5">
            <Link
              href="/login"
              className="flex-1 rounded-lg border border-yellow-500 py-3 text-center text-sm text-white"
              onClick={() => setMobileOpen(false)}
            >
              Login
            </Link>

            <Link
              href="/register"
              className="flex-1 rounded-lg bg-yellow-500 py-3 text-center text-sm font-bold text-[#071426]"
              onClick={() => setMobileOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
