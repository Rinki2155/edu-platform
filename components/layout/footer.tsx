"use client";
import Link from "next/link";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUp,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";
import {
  footerMenus,
  siteInfo,
  socialLinks,
} from "@/lib/navigation";

const socialIcons = [
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
  FaWhatsapp,
  FaXTwitter,
];

export default function Footer() {
  return (
    <footer className="bg-[#050d1b] text-slate-300">

      {/* Footer Main */}
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">

        {/* Company Information */}
        <div>
          <Link href="/" className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500 bg-gradient-to-br from-yellow-300 to-yellow-700 font-bold text-[#071426]">
              E
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {siteInfo.name}
              </h2>
              <p className="text-xs text-yellow-400">
                {siteInfo.tagline}
              </p>
            </div>
          </Link>

          <p className="mb-6 text-sm leading-7 text-slate-400">
            Your trusted learning platform for professional courses,
            master classes and digital skills. Learn new skills and
            build your future with us.
          </p>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin size={19} className="mt-1 shrink-0 text-yellow-500" />
              <span>{siteInfo.address}</span>
            </div>

            <a
              href={`tel:${siteInfo.phone}`}
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <Phone size={18} className="text-yellow-500" />
              {siteInfo.phone}
            </a>

            <a
              href={`mailto:${siteInfo.email}`}
              className="flex items-center gap-3 hover:text-yellow-400"
            >
              <Mail size={18} className="text-yellow-500" />
              {siteInfo.email}
            </a>

            <div className="flex items-center gap-3">
              <Clock size={18} className="text-yellow-500" />
              {siteInfo.workingHours}
            </div>
          </div>
        </div>

        {/* Dynamic Footer Columns */}
        {footerMenus.map((column) => (
          <div key={column.title}>
            <h3 className="mb-6 flex items-center gap-2 font-bold text-white">
              <span className="h-5 w-1 rounded-full bg-yellow-500" />
              {column.title}
            </h3>

            <ul className="space-y-3">
              {column.items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-start gap-2 text-sm text-slate-400 transition hover:translate-x-1 hover:text-yellow-400"
                  >
                    <span className="text-yellow-500">›</span>
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Social Media */}
      <div className="border-y border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-8 text-center">
          <h3 className="mb-5 text-sm font-bold text-yellow-400">
            CONNECT WITH US
          </h3>

          <div className="flex justify-center gap-3">
            {socialLinks.map((social, index) => {
              const Icon = socialIcons[index];

              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0d1b30] text-white transition hover:border-yellow-500 hover:bg-yellow-500 hover:text-[#071426]"
                >
                  <Icon size={17} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-slate-500 md:flex-row">
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-yellow-500">
            {siteInfo.name}
          </span>
          . All rights reserved.
        </p>

        <div className="flex items-center gap-2">
          <span>Designed & Developed with care</span>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="ml-3 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-white transition hover:bg-yellow-500 hover:text-[#071426]"
          >
            <ArrowUp size={14} />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
