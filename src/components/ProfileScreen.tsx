import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Coins, LogOut, Award, CheckCircle, PlusCircle, Camera, X } from "lucide-react";
import { UserProfile } from "../types";

interface ProfileScreenProps {
  userProfile: UserProfile;
  onUpdateProfile: (updated: UserProfile) => void;
  onLogout: () => void;
}

export default function ProfileScreen({
  userProfile,
  onUpdateProfile,
  onLogout
}: ProfileScreenProps) {
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [phone, setPhone] = useState(userProfile.phone);
  const [canteenPref, setCanteenPref] = useState(userProfile.canteenPref);
  const [isSaved, setIsSaved] = useState(false);
  
  // Wallet Top-Up Simulation States
  const [showTopUp, setShowTopUp] = useState(false);
  const [customTopUpAmount, setCustomTopUpAmount] = useState("");

  // --- FITUR BARU: PROSES KONVERSI FILE GAMBAR ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          onUpdateProfile({
            ...userProfile,
            avatar: reader.result // Update foto profil langsung ke state global
          });
        }
      };
      
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...userProfile,
      name,
      email,
      phone,
      canteenPref
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleTopUpSubmit = (amount: number) => {
    if (amount <= 0) return;
    onUpdateProfile({
      ...userProfile,
      balance: userProfile.balance + amount
    });
    setShowTopUp(false);
    setCustomTopUpAmount("");
    alert(`Top up sukses! Saldo KantikuPay kamu berhasil ditambahkan sebesar ${formatPrice(amount)} ✨`);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(price);
  };

  const canteenOptions = [
    "Kantin Pusat Teknik",
    "Kantin Fisip Bersama",
    "Kantin Kedokteran Sehat",
    "Kantin Sastra Pujasera",
    "Kantin Masjid Jami'"
  ];

  const badges = [
    { title: "Gen-Z Foodie ✨", desc: "Mahasiswa aktif jajan kuliner hits", color: "bg-indigo-50 border-indigo-200 text-indigo-700" },
    { title: "Pencinta Pedas 🌶️", desc: "Pesan makanan super pedas", color: "bg-red-50 border-red-200 text-red-700" },
    { title: "Sobat Hemat 🪙", desc: "Penggemar menu kantin murah meriah", color: "bg-amber-50 border-amber-200 text-amber-700" },
    { title: "Hydro Homie 🍹", desc: "Membeli minuman segar melimpah", color: "bg-teal-50 border-teal-200 text-teal-700" }
  ];

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-32 pt-4">
      <main className="max-w-2xl mx-auto px-4 space-y-6">
        
        {/* Profile header branding */}
        <header className="flex justify-between items-center pb-2 border-b border-slate-100">
          <div>
            <h1 className="font-headline text-2xl font-extrabold text-brand-dark">Profil Saya</h1>
            <p className="text-slate-400 text-xs font-medium">Atur data diri, saldo KantikuPay, dan koleksi badge jajan</p>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-1.5 text-xs text-red-500 font-bold px-3 py-1.5 rounded-xl hover:bg-red-50 transition-colors focus:outline-none cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </header>

        {/* WALLET / KANTIKUPAY CARD */}
        <section className="bg-gradient-to-br from-brand-primary to-brand-primary-light text-white p-5 rounded-2xl shadow-lg relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
          
          <div className="flex justify-between items-start relative z-10">
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-white/70 font-semibold uppercase tracking-wider flex items-center gap-1">
                <Coins className="w-3.5 h-3.5" /> Dompet Digital Mahasiswa
              </span>
              <p className="text-2xl font-mono font-bold leading-none">
                {formatPrice(userProfile.balance)}
              </p>
              <p className="text-[11px] text-white/80 mt-1">Gunakan KantikuPay untuk bayar instan di kantin tanpa kembalian.</p>
            </div>
            
            <button
              onClick={() => setShowTopUp(true)}
              className="bg-white/20 hover:bg-white text-white hover:text-brand-primary text-xs font-headline font-bold px-4 py-2 rounded-xl transition-all active:scale-95 flex items-center gap-1 cursor-pointer focus:outline-none"
            >
              <PlusCircle className="w-4 h-4" /> Top Up
            </button>
          </div>
        </section>

        {/* PROFILE EDITOR FORM */}
        <section className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-4">Informasi Akun</h2>

          {/* --- FITUR BARU: AVATAR DISPLAY DENGAN HOVER CAMERA INTERAKTIF --- */}
          <div className="flex flex-col items-center mb-6">
            <input 
              type="file" 
              id="profile-avatar-input" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="hidden" 
            />
            <label 
              htmlFor="profile-avatar-input" 
              className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-brand-primary/20 shadow-md group cursor-pointer block"
              title="Klik untuk ubah foto profil"
            >
              <img 
                src={userProfile.avatar} 
                alt={userProfile.name} 
                className="w-full h-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:brightness-50"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Camera className="w-5 h-5 text-white" />
              </div>
            </label>
            <span className="text-[11px] text-slate-400 font-medium mt-2">Klik foto untuk mengganti</span>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Nama Lengkap */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-brand-primary" /> Nama Lengkap
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-1 focus:ring-brand-primary focus:bg-white focus:outline-none transition-all"
                  placeholder="Alex"
                  required
                />
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-brand-primary" /> Alamat Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-1 focus:ring-brand-primary focus:bg-white focus:outline-none transition-all"
                  placeholder="alex@email.com"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone Number */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-brand-primary" /> Nomor Telepon / WA
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-1 focus:ring-brand-primary focus:bg-white focus:outline-none transition-all"
                  placeholder="081234567890"
                />
              </div>

              {/* Canteen Preference */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-brand-dark flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-primary" /> Preferensi Lokasi Kantin
                </label>
                <select
                  value={canteenPref}
                  onChange={(e) => setCanteenPref(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:ring-1 focus:ring-brand-primary focus:bg-white focus:outline-none transition-all"
                >
                  {canteenOptions.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-between items-center">
              {isSaved ? (
                <span className="text-xs text-emerald-600 font-bold flex items-center gap-1.5 animate-fadeIn">
                  <CheckCircle className="w-4 h-4" /> Profil kamu berhasil disimpan!
                </span>
              ) : (
                <span></span>
              )}
              
              <button
                type="submit"
                className="bg-brand-primary text-white font-headline font-bold text-xs px-6 py-3 rounded-xl hover:bg-brand-primary-light active:scale-95 shadow transition-all focus:outline-none cursor-pointer"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        </section>

        {/* BADGES / COLLECTIONS LIST */}
        <section className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
          <div className="flex justify-between items-center mb-1">
            <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Award className="w-4 h-4 text-brand-primary" /> Koleksi Badge Jajan
            </h2>
            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full">
              4 Badges
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {badges.map((badge, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl border flex flex-col gap-1 hover:scale-[1.01] transition-transform duration-200 ${badge.color}`}
              >
                <h4 className="font-headline text-xs font-bold flex items-center gap-1">{badge.title}</h4>
                <p className="text-[9px] opacity-80 leading-relaxed font-sans">{badge.desc}</p>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* TOP-UP PRESET SELECTION DIALOG MODAL */}
      {showTopUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-5 space-y-4 animate-scaleUp">
            <div className="flex justify-between items-center">
              <h3 className="font-headline text-base font-extrabold text-brand-dark flex items-center gap-1.5">
                <Coins className="text-brand-primary w-5 h-5" /> Top Up Saldo KantikuPay
              </h3>
              <button
                onClick={() => setShowTopUp(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-brand-gray">Pilih nominal Top Up instan untuk mengisi ulang dompet digital kamu:</p>

            <div className="grid grid-cols-2 gap-2">
              {[10000, 20000, 50000, 100000].map((amt) => (
                <button
                  key={amt}
                  onClick={() => handleTopUpSubmit(amt)}
                  className="py-2.5 rounded-xl border border-slate-200 hover:border-brand-primary hover:bg-brand-primary/5 text-brand-dark hover:text-brand-primary text-xs font-mono font-bold transition-all focus:outline-none cursor-pointer"
                >
                  +{formatPrice(amt)}
                </button>
              ))}
            </div>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-3 text-[10px] font-mono text-slate-400 uppercase tracking-widest">Atau Manual</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            {/* Custom Input */}
            <div className="space-y-2">
              <input
                type="number"
                value={customTopUpAmount}
                onChange={(e) => setCustomTopUpAmount(e.target.value)}
                placeholder="Masukkan nominal lainnya..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary"
              />
              
              <button
                onClick={() => handleTopUpSubmit(parseInt(customTopUpAmount) || 0)}
                className="w-full bg-brand-primary text-white font-headline font-bold py-3 rounded-xl shadow hover:bg-brand-primary-light active:scale-95 transition-all focus:outline-none cursor-pointer text-xs"
              >
                Top Up Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}