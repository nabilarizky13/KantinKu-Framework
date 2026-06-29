import React, { useState, useMemo } from "react";
import { Search, ShoppingCart, Star, Clock, Plus, Minus, X, Camera } from "lucide-react";
import { MenuItem, UserProfile } from "../types";
import { MENU_ITEMS, CATEGORIES } from "../data/menu";

interface ExploreScreenProps {
  userProfile: UserProfile;
  cartCount: number;
  onAddToCart: (item: MenuItem, quantity: number, note?: string) => void;
  onOpenCart: () => void;
  onUploadAvatar: (base64Image: string) => void; // Prop Baru dari App.tsx untuk simpan foto
  menuItemsOverride?: MenuItem[];
}

export default function ExploreScreen({
  userProfile,
  cartCount,
  onAddToCart,
  onOpenCart,
  onUploadAvatar,
  menuItemsOverride
}: ExploreScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDetailItem, setActiveDetailItem] = useState<MenuItem | null>(null);
  const [detailQuantity, setDetailQuantity] = useState(1);
  const [detailNote, setDetailNote] = useState("");

  // --- LOGIKA FITUR BARU: PROSES KONVERSI GAMBAR UNTUK UPLOAD ---
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          onUploadAvatar(reader.result); // Mengirim string gambar ke state global di App.tsx
        }
      };
      
      reader.readAsDataURL(file); // Membaca file gambar lokal komputer/HP
    }
  };

  // Filtering Logic
  const filteredItems = useMemo(() => {
    const items = menuItemsOverride || MENU_ITEMS;
    return items.filter((item) => {
      // Category Match
      let matchesCategory = true;
      if (selectedCategory !== "all") {
        if (selectedCategory === "murmer") {
          matchesCategory = item.price <= 18000;
        } else {
          matchesCategory = item.category === selectedCategory;
        }
      }

      // Search Match
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tagText.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, menuItemsOverride]);

  const handleOpenDetail = (item: MenuItem) => {
    setActiveDetailItem(item);
    setDetailQuantity(1);
    setDetailNote("");
  };

  const handleAddFromDetail = () => {
    if (activeDetailItem) {
      onAddToCart(activeDetailItem, detailQuantity, detailNote);
      setActiveDetailItem(null);
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-32">
      {/* Top Header */}
      <header className="sticky top-0 w-full z-40 bg-white/75 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="flex justify-between items-center px-4 py-3.5 w-full max-w-7xl mx-auto">
          
          {/* User Info & FITUR UPLOAD AVATAR INTERAKTIF */}
          <div className="flex items-center gap-3">
            <input 
              type="file" 
              id="explore-avatar-input" 
              accept="image/*" 
              onChange={handleFileChange} 
              className="hidden" 
            />
            
            <label 
              htmlFor="explore-avatar-input" 
              className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-brand-primary/20 bg-slate-100 shadow-inner group/avatar cursor-pointer block"
              title="Klik untuk ganti foto profil kamu"
            >
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-full h-full object-cover transition-all duration-300 group-hover/avatar:scale-105 group-hover/avatar:brightness-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-200">
                <Camera className="w-3.5 h-3.5 text-white" />
              </div>
            </label>

            <div>
              <p className="text-slate-400 text-[11px] font-sans font-medium">Selamat makan,</p>
              <h1 className="font-headline text-base font-bold leading-none text-brand-dark">
                Hey, {userProfile.name}! ✨
              </h1>
            </div>
          </div>

          {/* Cart Icon with badge */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 rounded-full bg-slate-100 hover:scale-105 transition-transform duration-200 cursor-pointer focus:outline-none"
          >
            <ShoppingCart className="text-brand-primary w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold shadow-md animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4">
        
        {/* Search Section */}
        <section className="mt-4">
          <div className="relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-6 rounded-2xl border-none bg-white shadow-md shadow-slate-100 focus:ring-2 focus:ring-brand-primary/20 transition-all duration-300 font-sans focus:outline-none text-sm text-brand-dark"
              placeholder="Cari menu ter-hits di kantimu... 🍜"
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-primary">
              <Search className="w-5 h-5" />
            </div>
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </section>

        {/* Category Quick Chips */}
        <section className="mt-5 overflow-x-auto flex gap-2.5 no-scrollbar py-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-full font-mono text-xs whitespace-nowrap transition-all duration-200 cursor-pointer focus:outline-none ${
                selectedCategory === cat.id
                  ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/25"
                  : "bg-slate-100 hover:bg-slate-200 text-brand-gray"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </section>

        {/* Menu Grid section */}
        <section className="mt-6">
          <div className="flex justify-between items-end mb-4">
            <h2 className="font-headline text-lg font-extrabold text-brand-dark flex items-center gap-1.5">
              Menu Hits <span className="text-orange-500 animate-bounce">🔥</span>
            </h2>
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className="text-brand-primary font-mono text-xs hover:underline cursor-pointer focus:outline-none"
            >
              Lihat Semua
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-slate-100">
              <p className="text-slate-400 text-sm">Yah, menu yang kamu cari tidak ditemukan 😢</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-3 text-xs text-brand-primary font-bold hover:underline"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between border border-slate-50 cursor-pointer"
                  onClick={() => handleOpenDetail(item)}
                >
                  <div>
                    {/* Food Image Container */}
                    <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-slate-50 border border-slate-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className={`absolute top-2 left-2 font-sans font-semibold text-[10px] px-2.5 py-1 rounded-full backdrop-blur-sm shadow-sm ${item.tagBg}`}>
                        {item.tagText}
                      </span>
                    </div>

                    {/* Food Details */}
                    <h3 className="font-headline text-sm font-bold text-brand-dark mb-1 line-clamp-1 group-hover:text-brand-primary transition-colors">
                      {item.name}
                    </h3>
                  </div>

                  <div className="mt-2">
                    <p className="text-brand-primary font-mono font-bold text-sm mb-3">
                      {formatPrice(item.price)}
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(item, 1);
                      }}
                      className="w-full bg-slate-50 hover:bg-brand-primary hover:text-white text-brand-primary py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm focus:outline-none"
                    >
                      Pesan Sekarang
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Detail Menu Dialog Modal */}
      {activeDetailItem && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-0 md:items-center md:p-4 animate-fadeIn">
          <div className="bg-white w-full rounded-t-3xl md:rounded-2xl max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh] md:max-h-[85vh] animate-slideUp">
            {/* Modal Header Image */}
            <div className="relative h-56 md:h-64 bg-slate-100">
              <img
                src={activeDetailItem.image}
                alt={activeDetailItem.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setActiveDetailItem(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 text-white hover:bg-black/60 rounded-full transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
              <span className={`absolute bottom-4 left-4 font-sans font-bold text-xs px-3 py-1.5 rounded-full backdrop-blur-sm shadow-md ${activeDetailItem.tagBg}`}>
                {activeDetailItem.tagText}
              </span>
            </div>

            {/* Modal Body */}
            <div className="p-5 flex-1 overflow-y-auto space-y-4">
              <div>
                <h3 className="font-headline text-xl font-extrabold text-brand-dark">
                  {activeDetailItem.name}
                </h3>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 font-medium">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span>{activeDetailItem.rating || 4.7}</span>
                  </div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>±{activeDetailItem.estimatedTime || 10} Menit</span>
                  </div>
                  <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                  <span className="capitalize text-brand-primary font-mono">{activeDetailItem.category}</span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">Deskripsi Menu</h4>
                <p className="text-sm text-brand-gray leading-relaxed">{activeDetailItem.description}</p>
              </div>

              {/* Note Input */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Catatan Khusus (Opsional)</h4>
                <input
                  type="text"
                  value={detailNote}
                  onChange={(e) => setDetailNote(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-100 rounded-xl text-sm text-brand-dark focus:ring-2 focus:ring-brand-primary/20 focus:outline-none transition-all placeholder:text-slate-400"
                  placeholder="Contoh: Sangat pedas, tanpa sayur, telur matang..."
                />
              </div>

              {/* Price and Quantity Controller */}
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                <div>
                  <span className="text-xs text-slate-400 font-mono">Subtotal</span>
                  <p className="text-brand-primary font-mono text-lg font-bold">
                    {formatPrice(activeDetailItem.price * detailQuantity)}
                  </p>
                </div>

                <div className="flex items-center gap-3.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setDetailQuantity(Math.max(1, detailQuantity - 1))}
                    className="p-1 text-slate-400 hover:text-brand-primary hover:bg-slate-50 rounded-full transition-colors focus:outline-none"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono font-bold text-base text-brand-dark w-4 text-center">
                    {detailQuantity}
                  </span>
                  <button
                    onClick={() => setDetailQuantity(detailQuantity + 1)}
                    className="p-1 text-slate-400 hover:text-brand-primary hover:bg-slate-50 rounded-full transition-colors focus:outline-none"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer Button */}
            <div className="p-4 bg-slate-50 border-t border-slate-100">
              <button
                onClick={handleAddFromDetail}
                className="w-full bg-brand-primary text-white font-headline font-bold py-3.5 rounded-2xl shadow-lg shadow-brand-primary/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
              >
                Masukkan ke Keranjang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}