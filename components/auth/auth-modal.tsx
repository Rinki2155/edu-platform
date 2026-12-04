
"use client";

import { useEffect, useState, FormEvent } from "react";
import {
  X,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";

type AuthMode = "login" | "register";

export default function AuthModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const openLogin = () => {
      setMode("login");
      setIsOpen(true);
    };

    const openRegister = () => {
      setMode("register");
      setIsOpen(true);
    };

    window.addEventListener("open-login", openLogin);
    window.addEventListener("open-register", openRegister);

    const timer = window.setTimeout(() => {
      setMode("login");
      setIsOpen(true);
    }, 5000);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("open-login", openLogin);
      window.removeEventListener("open-register", openRegister);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // UI only: connect authentication API here.
    alert(
      mode === "login"
        ? "Login API अभी connect करना बाकी है।"
        : "Registration API अभी connect करना बाकी है।"
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#020817]/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) setIsOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-yellow-400/20 bg-[#071426] shadow-2xl shadow-black/50"
      >
        <div className="h-1 w-full bg-gradient-to-r from-yellow-500 via-amber-300 to-yellow-600" />

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close authentication popup"
          className="absolute right-4 top-4 z-10 rounded-full p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X size={21} />
        </button>

        <div className="px-7 pb-7 pt-8 sm:px-9">
          <div className="mb-5 flex justify-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-400/30 bg-yellow-400/10">
              <GraduationCap className="h-8 w-8 text-yellow-400" />
            </div>
          </div>

          <div className="text-center">
            <h2
              id="auth-title"
              className="text-2xl font-bold text-white"
            >
              {mode === "login" ? "Welcome Back!" : "Create Your Account"}
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              {mode === "login"
                ? "Login to continue your learning journey."
                : "Join EduPlatform and start learning today."}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 rounded-xl bg-[#020C1A] p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === "login"
                  ? "bg-yellow-400 text-[#071426]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Login
            </button>

            <button
              type="button"
              onClick={() => setMode("register")}
              className={`rounded-lg py-2.5 text-sm font-semibold transition ${
                mode === "register"
                  ? "bg-yellow-400 text-[#071426]"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === "register" && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                  <input
                    required
                    type="text"
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-white/10 bg-[#020C1A] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                <input
                  required
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/10 bg-[#020C1A] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Password
              </label>
              <div className="relative">
                <LockKeyhole className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-yellow-400" />
                <input
                  required
                  minLength={8}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-white/10 bg-[#020C1A] py-3 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-yellow-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-yellow-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Minimum 8 characters
              </p>
            </div>

            {mode === "login" && (
              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 text-slate-400">
                  <input type="checkbox" className="accent-yellow-400" />
                  Remember me
                </label>
                <button
                  type="button"
                  className="font-semibold text-yellow-400 hover:text-yellow-300"
                  onClick={() => alert("Forgot Password feature अभी connect करना बाकी है।")}
                >
                  Forgot Password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 py-3.5 text-sm font-bold text-[#071426] shadow-lg shadow-yellow-500/10 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              {mode === "login" ? "Login to Account" : "Create Account"}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={15} className="text-yellow-400" />
            Secure learning experience with EduPlatform
          </div>

          <p className="mt-5 text-center text-sm text-slate-400">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() =>
                setMode(mode === "login" ? "register" : "login")
              }
              className="font-bold text-yellow-400 hover:text-yellow-300"
            >
              {mode === "login" ? "Register Now" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
