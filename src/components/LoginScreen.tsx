import React, { useState, useEffect } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Utensils, IceCream, User, Phone } from "lucide-react";
import { UserProfile } from "../types";

interface LoginScreenProps {
  onLoginSuccess: (profile: UserProfile) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  // Set default state to Login first as requested ("masuk dulu baru daftar")
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  // Load remembered email if exists
  useEffect(() => {
    const savedEmail = localStorage.getItem("kantinku_remembered_email");
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const validateEmail = (val: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(val);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email tidak boleh kosong.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Format email tidak valid (contoh: kamu@email.com).");
      return;
    }

    if (isRegister) {
      if (!username.trim()) {
        setError("Username / Nama Pengguna tidak boleh kosong.");
        return;
      }
      if (username.trim().length < 3) {
        setError("Username minimal 3 karakter.");
        return;
      }
      if (password.length < 6) {
        setError("Password minimal harus 6 karakter untuk keamanan.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Konfirmasi password tidak cocok.");
        return;
      }
    } else {
      if (password.length < 6) {
        setError("Password minimal harus 6 karakter.");
        return;
      }
    }

    // Save or clear remembered email
    if (rememberMe) {
      localStorage.setItem("kantinku_remembered_email", email);
    } else {
      localStorage.removeItem("kantinku_remembered_email");
    }

    // --- LOGIKA UTAMA: DETEKSI ROLE BERDASARKAN EMAIL (SUDAH KANTINKU) ---
    const inputEmail = email.trim().toLowerCase();
    const isAdmin = inputEmail === "admin@kantinku.com" || inputEmail === "admin@kantiku.com";

    const profile: UserProfile = {
      name: isRegister ? username.trim() : (isAdmin ? "Owner Kantin" : "Alex"),
      email: email.trim(),
      phone: phone.trim() || "081234567890",
      avatar: isAdmin 
        ? "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150" // Foto profil bapak/ibu kantin admin
        : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150", // Foto profil mahasiswa
      canteenPref: "Kantin Pusat Teknik",
      balance: isAdmin ? 0 : 150000, // Admin saldo 0, user dapet Rp 150.000 starting budget
      role: isAdmin ? "admin" : "user" // <--- MENENTUKAN ROLE MASUK
    };

    onLoginSuccess(profile);
  };

  const handleSocialLogin = (platform: "Google" | "Facebook") => {
    const profile: UserProfile = {
      name: platform === "Google" ? "Alex G-User" : "Alex F-User",
      email: `${platform.toLowerCase()}_user@gmail.com`,
      phone: "081234567890",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150",
      canteenPref: "Kantin Fisip",
      balance: 200000,
      role: "user" // Login sosmed otomatis dianggap user biasa
    };
    onLoginSuccess(profile);
  };

  const toggleMode = () => {
    setIsRegister(!isRegister);
    setError("");
    setPassword("");
    setConfirmPassword("");
    setUsername("");
    setPhone("");
  };

  return (
    <div id="login-container" className="relative min-h-screen bg-[#faf8ff] text-[#131b2e] font-sans flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Atmosphere Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-[#0058be]/5 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-[#495899]/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Login / Registration Card Container */}
      <main className="relative w-full max-w-[420px] z-10 my-auto animate-fadeIn">
        <div className="backdrop-blur-md bg-white/80 rounded-xl shadow-2xl p-6 flex flex-col gap-6 border border-white/50">
          
          {/* Header branding */}
          <header className="text-center space-y-2">
            <h1 className="font-headline text-3xl font-extrabold tracking-tighter text-brand-primary flex items-center justify-center gap-2">
              <span className="text-2xl">🏪</span> Kantinku
            </h1>
            <div className="bg-blue-50 border border-blue-100 rounded-xl py-1.5 px-3 text-[11px] text-brand-primary font-mono inline-block mx-auto">
              💡 Tips Admin: ketik <span className="font-bold">admin@kantinku.com</span>
            </div>
            <p className="font-sans text-sm text-brand-gray leading-tight">
              {isRegister 
                ? "Daftar gratis sekarang untuk jelajahi jajanan kantin hits!" 
                : "Makan kuy! Masuk dulu biar bisa kepoin menu kantin."}
            </p>
          </header>

          {/* Form */}
          <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-xs px-3 py-2.5 rounded-xl text-center font-medium leading-relaxed animate-pulse">
                {error}
              </div>
            )}

            {isRegister && (
              <>
                {/* Username Input */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase text-brand-light-gray tracking-wider px-2 block">
                    USERNAME / NAMA PENGGUNA
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-4 text-brand-light-gray w-5 h-5" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => { setUsername(e.target.value); setError(""); }}
                      className="w-full bg-slate-100/80 border-none rounded-2xl py-3.5 pl-12 pr-4 font-sans focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all placeholder:text-slate-400 text-sm"
                      placeholder="Username baru kamu"
                      required
                    />
                  </div>
                </div>

                {/* Optional Phone Input */}
                <div className="space-y-1">
                  <label className="font-mono text-[10px] uppercase text-brand-light-gray tracking-wider px-2 block">
                    NOMOR TELEPON / WA (OPSIONAL)
                  </label>
                  <div className="relative flex items-center">
                    <Phone className="absolute left-4 text-brand-light-gray w-5 h-5" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); setError(""); }}
                      className="w-full bg-slate-100/80 border-none rounded-2xl py-3.5 pl-12 pr-4 font-sans focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all placeholder:text-slate-400 text-sm"
                      placeholder="Contoh: 0812XXXXXXXX"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Email Address Input */}
            <div className="space-y-1">
              <label className="font-mono text-[10px] uppercase text-brand-light-gray tracking-wider px-2 block">
                EMAIL ADDRESS
              </label>
              <div className="relative flex items-center">
                <Mail className="absolute left-4 text-brand-light-gray w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(""); }}
                  className="w-full bg-slate-100/80 border-none rounded-2xl py-3.5 pl-12 pr-4 font-sans focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all placeholder:text-slate-400 text-sm"
                  placeholder="kamu@email.com"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1">
              <label className="font-mono text-[10px] uppercase text-brand-light-gray tracking-wider px-2 block">
                PASSWORD (MIN. 6 KARAKTER)
              </label>
              <div className="relative flex items-center">
                <Lock className="absolute left-4 text-brand-light-gray w-5 h-5" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setError(""); }}
                  className="w-full bg-slate-100/80 border-none rounded-2xl py-3.5 pl-12 pr-12 font-sans focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all placeholder:text-slate-400 text-sm"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 text-brand-light-gray hover:text-brand-primary transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {isRegister && (
              /* Confirm Password Input */
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-brand-light-gray tracking-wider px-2 block">
                  KONFIRMASI PASSWORD
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-4 text-brand-light-gray w-5 h-5" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => { setConfirmPassword(e.target.value); setError(""); }}
                    className="w-full bg-slate-100/80 border-none rounded-2xl py-3.5 pl-12 pr-12 font-sans focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all placeholder:text-slate-400 text-sm"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 text-brand-light-gray hover:text-brand-primary transition-colors focus:outline-none"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            )}

            {/* Remember Me & Forget Password Section */}
            <div className="flex justify-between items-center px-1 py-1.5 text-xs text-brand-gray">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-brand-primary focus:ring-brand-primary/20 border-slate-300 rounded cursor-pointer"
                />
                <span>Ingat Saya</span>
              </label>

              {!isRegister && (
                <button
                  type="button"
                  onClick={() => alert("Simulasi: Link reset password dikirim ke email kamu! ✨")}
                  className="font-mono text-[11px] text-brand-primary hover:underline transition-all focus:outline-none cursor-pointer"
                >
                  Lupa password?
                </button>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-pulse mt-2 w-full bg-gradient-to-r from-brand-primary to-brand-primary-light text-white font-headline font-bold text-[16px] py-4 rounded-2xl shadow-lg shadow-brand-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isRegister ? "Daftar Sekarang" : "Masuk Sekarang"}
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center py-1">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 font-mono text-[#131b2e] uppercase tracking-widest text-[10px]">
              atau gas lewat
            </span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          {/* Social Logins */}
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleSocialLogin("Google")}
              className="w-full bg-white border border-slate-200 text-[#131b2e] font-sans py-3.5 rounded-2xl flex items-center justify-center gap-3 hover:bg-slate-50 transition-colors shadow-sm active:scale-[0.98] cursor-pointer"
            >
              <svg fill="none" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"></path>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
              </svg>
              Google
            </button>
            <button
              onClick={() => handleSocialLogin("Facebook")}
              className="w-full bg-[#1877F2] text-white font-sans py-3.5 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#166fe5] transition-colors shadow-md shadow-[#1877F2]/20 active:scale-[0.98] cursor-pointer"
            >
              <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path>
              </svg>
              Facebook
            </button>
          </div>

          {/* Footer link */}
          <footer className="text-center mt-1">
            <p className="font-sans text-sm text-brand-gray">
              {isRegister ? "Sudah punya akun? " : "Belum punya akun? "}
              <button
                type="button"
                onClick={toggleMode}
                className="text-brand-primary font-bold hover:underline cursor-pointer focus:outline-none"
              >
                {isRegister ? "Masuk yuk!" : "Daftar yuk!"}
              </button>
            </p>
          </footer>
        </div>

        {/* Floating Decoration Ornaments */}
        <div className="absolute -z-10 -top-12 -right-8 w-24 h-24 rotate-12 opacity-40">
          <div className="w-full h-full bg-white/80 rounded-xl backdrop-blur-md shadow-xl p-3 flex flex-col items-center justify-center border border-white">
            <Utensils className="text-brand-primary w-10 h-10" />
          </div>
        </div>
        <div className="absolute -z-10 -bottom-8 -left-12 w-20 h-20 -rotate-12 opacity-30">
          <div className="w-full h-full bg-white/80 rounded-xl backdrop-blur-md shadow-xl p-3 flex flex-col items-center justify-center border border-white">
            <IceCream className="text-brand-accent w-8 h-8" />
          </div>
        </div>
      </main>

      {/* Page Footer */}
      <div className="mt-8 text-center">
        <p className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">
          © 2026 Kantinku • Curated for Gen-Z
        </p>
      </div>
    </div>
  );
}