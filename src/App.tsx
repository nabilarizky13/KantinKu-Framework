import React, { useState, useEffect } from "react";
import { Compass, Search, ShoppingBag, User, BarChart2, PlusCircle, Trash2, Edit3, Upload, Save, X, ShieldAlert } from "lucide-react";
import { MenuItem, CartItem, Order, UserProfile, ActiveTab } from "./types";
import LoginScreen from "./components/LoginScreen";
import ExploreScreen from "./components/ExploreScreen";
import CartDrawer from "./components/CartDrawer";
import OrdersScreen from "./components/OrdersScreen";
import ProfileScreen from "./components/ProfileScreen";

const LOCAL_STORAGE_KEY_PROFILE = "kantiku_profile";
const LOCAL_STORAGE_KEY_CART = "kantiku_cart_v1";
const LOCAL_STORAGE_KEY_ORDERS = "kantiku_orders_v1";
const LOCAL_STORAGE_KEY_MENU = "kantiku_menu_v1";

// Menu awal default sesuai gambar yang kamu unggah (image_e50122.jpg)
const MENU_AWAL_DEFAULT: MenuItem[] = [
  { id: "1", name: "Nasi Goreng Special", price: 25000, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=500", category: "populer", tagText: "Terlaris", tagBg: "bg-blue-500/10 text-blue-600", description: "Nasi goreng bumbu special dengan telur mata sapi." },
  { id: "2", name: "Mie Ayam Bakso", price: 18000, image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=500", category: "populer", tagText: "Favorit", tagBg: "bg-emerald-500/10 text-emerald-600", description: "Mie ayam kenyal dipadu bumbu gurih dengan bakso sapi." },
  { id: "3", name: "Soto Betawi Daging", price: 30000, image: "https://images.unsplash.com/photo-1626804475315-9644b37a2f4b?q=80&w=500", category: "populer", tagText: "Hangat", tagBg: "bg-amber-500/10 text-amber-600", description: "Soto kuah santan gurih melimpah daging sapi." },
  { id: "4", name: "Sate Ayam Madura", price: 22000, image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=500", category: "populer", tagText: "Terlaris", tagBg: "bg-blue-500/10 text-blue-600", description: "Sate ayam bumbu kacang manis gurih meresap." },
  { id: "5", name: "Gado-Gado Betawi", price: 15000, image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=500", category: "sehat", tagText: "Sehat", tagBg: "bg-emerald-500/10 text-emerald-600", description: "Sayuran segar siram bumbu kacang khas betawi asli." },
  { id: "6", name: "Martabak Telur", price: 20000, image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=500", category: "snack", tagText: "Snack", tagBg: "bg-purple-500/10 text-purple-600", description: "Martabak telur gurih krispi di luar lembut di dalam." },
  { id: "7", name: "Es Teh Manis Selasih", price: 5000, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=500", category: "minuman", tagText: "Seger", tagBg: "bg-teal-500/10 text-teal-600", description: "Es teh manis segar ditambah biji selasih." },
  { id: "8", name: "Es Jeruk Peras", price: 7000, image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=500", category: "minuman", tagText: "Vitamin C", tagBg: "bg-orange-500/10 text-orange-600", description: "Perasan murni jeruk manis kaya vitamin c." }
];

export default function App() {
  // Authentication State
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_PROFILE);
    return saved ? JSON.parse(saved) : null;
  });

  // Active Navigation Tab State
  const [activeTab, setActiveTab] = useState<string>("explore");
  const [adminActiveTab, setAdminActiveTab] = useState<string>("admin_dashboard");

  // State Menu Dinamis
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const savedMenu = localStorage.getItem(LOCAL_STORAGE_KEY_MENU);
    return savedMenu ? JSON.parse(savedMenu) : MENU_AWAL_DEFAULT;
  });

  // State Form Kelola Menu (Admin)
  const [isEditingMenu, setIsEditingMenu] = useState(false);
  const [targetMenuId, setTargetMenuId] = useState("");
  const [inputMenuName, setInputMenuName] = useState("");
  const [inputMenuPrice, setInputMenuPrice] = useState(0);
  const [inputMenuImage, setInputMenuImage] = useState("");
  const [inputMenuCategory, setInputMenuCategory] = useState("populer");
  const [inputMenuTag, setInputMenuTag] = useState("Baru ✨");
  const [inputMenuDesc, setInputMenuDesc] = useState("");

  // Shopping Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_CART);
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Orders State
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY_ORDERS);
    return saved ? JSON.parse(saved) : [];
  });

  // Sinkronisasi Tab jika user login sebagai Admin
  useEffect(() => {
    if (userProfile?.role === "admin") {
      setActiveTab("admin_dashboard");
    } else {
      if (activeTab === "admin_dashboard" || activeTab === "admin_profile") {
        setActiveTab("explore");
      }
    }
  }, [userProfile]);

  // Persist Hooks
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_MENU, JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem(LOCAL_STORAGE_KEY_PROFILE, JSON.stringify(userProfile));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEY_PROFILE);
    }
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_CART, JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_ORDERS, JSON.stringify(orders));
  }, [orders]);

  // Simulation alur status pesanan
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prevOrders) => {
        let hasChanges = false;
        const updated = prevOrders.map((order) => {
          if (order.status === "pending") {
            hasChanges = true;
            return { ...order, status: "preparing" as const, etaMinutes: Math.max(1, order.etaMinutes - 3) };
          } else if (order.status === "preparing") {
            hasChanges = true;
            return { ...order, status: "ready" as const, etaMinutes: 0 };
          } else if (order.status === "ready") {
            hasChanges = true;
            return { ...order, status: "completed" as const };
          }
          return order;
        });
        return hasChanges ? updated : prevOrders;
      });
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  // Hapus semua riwayat transaksi log
  const handleClearAllOrdersLog = () => {
    if (window.confirm("Apakah Anda yakin ingin menghapus seluruh riwayat transaksi pemasukan? Langkah ini tidak bisa dibatalkan dan akan mengosongkan ruang penyimpanan.")) {
      setOrders([]);
      localStorage.removeItem(LOCAL_STORAGE_KEY_ORDERS);
      alert("Seluruh catatan riwayat transaksi berhasil dibersihkan! 🧹");
    }
  };

  // Logika proses upload foto makanan
  const handleFoodImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setInputMenuImage(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Simpan/Edit makanan
  const handleSaveMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMenuName.trim() || inputMenuPrice <= 0) {
      alert("Nama makanan dan harga harus diisi valid ya!");
      return;
    }

    if (isEditingMenu) {
      setMenuItems(prev => prev.map(item => item.id === targetMenuId ? {
        ...item,
        name: inputMenuName,
        price: inputMenuPrice,
        image: inputMenuImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500",
        category: inputMenuCategory,
        tagText: inputMenuTag,
        description: inputMenuDesc || "Menu lezat buatan dapur utama Kantinku."
      } : item));
      alert("Menu berhasil diperbarui!");
    } else {
      const menuBaru: MenuItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: inputMenuName,
        price: inputMenuPrice,
        image: inputMenuImage || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500",
        category: inputMenuCategory,
        tagText: inputMenuTag,
        tagBg: "bg-blue-500/10 text-blue-600",
        description: inputMenuDesc || "Menu lezat buatan dapur utama Kantinku."
      };
      setMenuItems(prev => [...prev, menuBaru]);
      alert("Makanan baru berhasil ditambahkan!");
    }
    clearFormMenu();
  };

  const pemicuEditMenu = (item: MenuItem) => {
    setIsEditingMenu(true);
    setTargetMenuId(item.id);
    setInputMenuName(item.name);
    setInputMenuPrice(item.price);
    setInputMenuImage(item.image);
    setInputMenuCategory(item.category);
    setInputMenuTag(item.tagText);
    setInputMenuDesc(item.description || "");
  };

  const handleHapusMenu = (id: string) => {
    if (window.confirm("Yakin ingin menghapus makanan ini dari daftar Kantinku?")) {
      setMenuItems(prev => prev.filter(item => item.id !== id));
    }
  };

  const clearFormMenu = () => {
    setIsEditingMenu(false);
    setTargetMenuId("");
    setInputMenuName("");
    setInputMenuPrice(0);
    setInputMenuImage("");
    setInputMenuCategory("populer");
    setInputMenuTag("Baru ✨");
    setInputMenuDesc("");
  };

  // Auth Handlers
  const handleLoginSuccess = (profile: UserProfile) => {
    setUserProfile(profile);
  };

  const handleLogout = () => {
    setUserProfile(null);
    setCartItems([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY_PROFILE);
    localStorage.removeItem(LOCAL_STORAGE_KEY_CART);
  };

  // Cart Handlers
  const handleAddToCart = (item: MenuItem, quantity: number, note?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((i) => i.item.id === item.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        if (note) updated[existingIdx].note = note;
        return updated;
      }
      return [...prev, { item, quantity, note }];
    });

    const toast = document.createElement("div");
    toast.className = "fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-3 rounded-full text-xs font-bold z-50 shadow-2xl flex items-center gap-2 animate-bounce";
    toast.innerHTML = `<span>✅ ${item.name} berhasil ditambah!</span>`;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("opacity-0", "transition-opacity", "duration-500");
      setTimeout(() => toast.remove(), 500);
    }, 2000);
  };

  const handleUpdateCartQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(itemId);
      return;
    }
    setCartItems((prev) => prev.map((i) => (i.item.id === itemId ? { ...i, quantity: newQty } : i)));
  };

  const handleRemoveCartItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const handleCheckout = (paymentMethod: string, finalTotal: number) => {
    if (!userProfile) return;

    if (paymentMethod === "KantikuPay") {
      setUserProfile((prev) => {
        if (!prev) return null;
        return { ...prev, balance: Math.max(0, prev.balance - finalTotal) };
      });
    }

    const orderNo = Math.floor(1000 + Math.random() * 9000).toString();
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      items: [...cartItems],
      totalPrice: finalTotal,
      paymentMethod,
      status: "pending",
      createdAt: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + " WIB",
      orderNumber: orderNo,
      etaMinutes: 15
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setIsCartOpen(false);
    setActiveTab("orders");
    alert(`Transaksi Berhasil! Pesanan #${orderNo} dikirim ke dapur utama. ✨`);
  };

  const handleOrderAgain = (order: Order) => {
    order.items.forEach((cartItem) => {
      handleAddToCart(cartItem.item, cartItem.quantity, cartItem.note);
    });
    setIsCartOpen(true);
  };

  const handleSimulateProgress = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        let nextStatus: typeof o.status = o.status;
        let eta = o.etaMinutes;

        if (o.status === "pending") { nextStatus = "preparing"; eta = 8; }
        else if (o.status === "preparing") { nextStatus = "ready"; eta = 0; }
        else if (o.status === "ready") { nextStatus = "completed"; eta = 0; }

        return { ...o, status: nextStatus, etaMinutes: eta };
      })
    );
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setUserProfile(updatedProfile);
  };

  const handleUploadAvatarImage = (base64Image: string) => {
    if (userProfile) {
      setUserProfile({ ...userProfile, avatar: base64Image });
    }
  };

  const cartCount = cartItems.reduce((acc, curr) => acc + curr.quantity, 0);

  if (!userProfile) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  // ==========================================
  // VIEW INTERFACE PANEL ADMIN
  // ==========================================
  if (userProfile.role === "admin") {
    const totalPemasukan = orders.reduce((sum, o) => sum + o.totalPrice, 0);
    const pemasukanKantikuPay = orders.filter(o => o.paymentMethod === "KantikuPay").reduce((sum, o) => sum + o.totalPrice, 0);
    const pemasukanTunai = orders.filter(o => o.paymentMethod !== "KantikuPay").reduce((sum, o) => sum + o.totalPrice, 0);
    const pesananAktif = orders.filter(o => o.status !== "completed").length;

    return (
      <div className="relative min-h-screen bg-[#f1f5f9] text-[#131b2e] font-sans flex flex-col justify-between">
        <div className="flex-1 w-full p-4 pb-28 max-w-4xl mx-auto space-y-6">
          
          <header className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-red-100 text-red-600 rounded-xl">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-800">Admin Panel - Kantinku 🛠️</h1>
                <p className="text-slate-400 text-xs">Halo Owner Kantin, kelola menu dan pantau pesanan mahasiswa.</p>
              </div>
            </div>
            <button onClick={handleLogout} className="text-xs bg-red-50 hover:bg-red-100 text-red-600 font-bold px-4 py-2 rounded-xl transition-all">
              Log Out
            </button>
          </header>

          {adminActiveTab === "admin_dashboard" && (
            <>
              {/* REAL-TIME MONITORING PEMASUKAN */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">📊 Real-time Monitoring Pemasukan</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-5 rounded-2xl text-white shadow-md">
                    <span className="text-[10px] font-mono text-emerald-100 block uppercase tracking-wider">Total Pendapatan</span>
                    <h2 className="text-2xl font-black font-mono mt-1">Rp {totalPemasukan.toLocaleString('id-ID')}</h2>
                    <p className="text-[10px] text-emerald-100/80 mt-2">Dari seluruh pesanan masuk</p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Metode KantikuPay</span>
                      <h3 className="text-lg font-bold text-slate-800 font-mono mt-0.5">Rp {pemasukanKantikuPay.toLocaleString('id-ID')}</h3>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-blue-600 h-full rounded-full" style={{ width: `${totalPemasukan > 0 ? (pemasukanKantikuPay / totalPemasukan) * 100 : 0}%` }}></div>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-1">Sistem pembayaran non-tunai</span>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Metode Cash / Tunai</span>
                      <h3 className="text-lg font-bold text-slate-800 font-mono mt-0.5">Rp {pemasukanTunai.toLocaleString('id-ID')}</h3>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full mt-2 overflow-hidden">
                      <div className="bg-orange-500 h-full rounded-full" style={{ width: `${totalPemasukan > 0 ? (pemasukanTunai / totalPemasukan) * 100 : 0}%` }}></div>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-1">Bayar langsung di kasir</span>
                  </div>
                </div>
              </section>

              {/* BUKU ARUS KAS MASUK */}
              <section className="bg-white p-4 rounded-2xl border shadow-sm space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">📑 Buku Arus Kas Masuk</h4>
                  {orders.length > 0 && (
                    <button 
                      type="button" 
                      onClick={handleClearAllOrdersLog} 
                      className="text-[11px] bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Bersihkan Ruang Riwayat
                    </button>
                  )}
                </div>
                {orders.length === 0 ? (
                  <p className="text-slate-400 text-xs text-center py-4 font-mono">Belum ada catatan kas masuk.</p>
                ) : (
                  <div className="max-h-36 overflow-y-auto divide-y text-[11px] font-mono">
                    {orders.map((order, idx) => (
                      <div key={idx} className="py-2 flex justify-between items-center text-slate-600">
                        <span>🟢 No. #{order.orderNumber} ({order.paymentMethod})</span>
                        <span className="font-bold text-slate-800">+Rp {order.totalPrice.toLocaleString('id-ID')}</span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* Box Pemantau Antrean Manajemen Dapur */}
              <section className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700 flex items-center gap-1.5">📋 Manajemen Dapur & Antrean</h3>
                {orders.length === 0 ? (
                  <div className="bg-white rounded-2xl p-8 text-center border border-slate-100 shadow-sm text-slate-400 text-xs">
                    Belum ada pesanan masuk dari pembeli.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">#{order.orderNumber}</span>
                            <span className="text-[11px] text-slate-400">{order.createdAt}</span>
                          </div>
                          <div className="mt-1.5 space-y-0.5">
                            {order.items.map((i, idx) => (
                              <p key={idx} className="text-xs text-slate-700 font-medium">
                                📦 {i.item.name} <span className="text-slate-400 font-bold">x{i.quantity}</span> {i.note && <span className="text-orange-500 text-[10px] italic">({i.note})</span>}
                              </p>
                            ))}
                          </div>
                          <p className="text-xs font-bold text-slate-800 mt-2">Total: <span className="text-blue-600 font-mono">Rp {order.totalPrice.toLocaleString('id-ID')}</span></p>
                        </div>
                        <div className="flex items-center gap-2 self-end sm:self-center">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                            order.status === "pending" ? "bg-amber-50 text-amber-600 border border-amber-200" :
                            order.status === "preparing" ? "bg-blue-50 text-blue-600 border border-blue-200" :
                            order.status === "ready" ? "bg-teal-50 text-teal-600 border border-teal-200" : "bg-slate-100 text-slate-500"
                          }`}>
                            {order.status}
                          </span>
                          {order.status !== "completed" && (
                            <button onClick={() => handleSimulateProgress(order.id)} className="bg-slate-900 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl hover:bg-slate-800 flex items-center gap-1">
                              Process ➔
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* FORM UTAMA: TAMBAH MAKANAN */}
              <section className="bg-white p-5 rounded-2xl border shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <PlusCircle className="w-5 h-5 text-brand-primary" /> {isEditingMenu ? `Edit Data: ${inputMenuName}` : "Tambah & Upload Makanan Baru"}
                </h3>
                
                <form onSubmit={handleSaveMenu} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1 sm:row-span-2 flex flex-col justify-between">
                      <label className="text-[10px] font-bold text-slate-400 block">FOTO MAKANAN</label>
                      <div className="relative border-2 border-dashed border-slate-200 rounded-xl h-36 flex flex-col items-center justify-center bg-slate-50 overflow-hidden group">
                        {inputMenuImage ? (
                          <>
                            <img src={inputMenuImage} alt="Preview" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="text-white text-[10px] font-bold flex items-center gap-1"><Upload className="w-3 h-3" /> Ganti</span>
                            </div>
                          </>
                        ) : (
                          <div className="flex flex-col items-center text-slate-400 p-2 text-center">
                            <Upload className="w-5 h-5 mb-1 text-slate-400" />
                            <span className="text-[10px] font-medium">Klik untuk upload foto makanan</span>
                          </div>
                        )}
                        <input type="file" accept="image/*" onChange={handleFoodImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 block">NAMA MAKANAN</label>
                      <input type="text" value={inputMenuName} onChange={(e) => setInputMenuName(e.target.value)} placeholder="Contoh: Batagor Krispi" className="w-full bg-slate-50 border p-2.5 rounded-xl text-xs focus:outline-none focus:bg-white" required />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 block">HARGA (RP)</label>
                      <input type="number" value={inputMenuPrice || ""} onChange={(e) => setInputMenuPrice(parseInt(e.target.value) || 0)} placeholder="15000" className="w-full bg-slate-50 border p-2.5 rounded-xl text-xs focus:outline-none focus:bg-white" required />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 block">KATEGORI MENU</label>
                      <select value={inputMenuCategory} onChange={(e) => setInputMenuCategory(e.target.value)} className="w-full bg-slate-50 border p-2.5 rounded-xl text-xs focus:outline-none focus:bg-white">
                        <option value="populer">Populer</option>
                        <option value="murmer">Murmer</option>
                        <option value="sehat">Sehat</option>
                        <option value="minuman">Minuman</option>
                        <option value="snack">Snack</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 block">TEKS BADGE / TAG</label>
                      <input type="text" value={inputMenuTag} onChange={(e) => setInputMenuTag(e.target.value)} placeholder="Terlaris, Favorit..." className="w-full bg-slate-50 border p-2.5 rounded-xl text-xs focus:outline-none focus:bg-white" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 block">DESKRIPSI MAKANAN</label>
                    <textarea value={inputMenuDesc} onChange={(e) => setInputMenuDesc(e.target.value)} placeholder="Tulis deskripsi..." rows={2} className="w-full bg-slate-50 border p-2.5 rounded-xl text-xs focus:outline-none focus:bg-white resize-none" />
                  </div>

                  <div className="flex justify-end gap-2">
                    {isEditingMenu && (
                      <button type="button" onClick={clearFormMenu} className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1"><X className="w-4 h-4" /> Batal</button>
                    )}
                    <button type="submit" className="bg-brand-primary text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-1.5 shadow"><Save className="w-4 h-4" /> {isEditingMenu ? "Simpan Perubahan" : "Upload ke Beranda"}</button>
                  </div>
                </form>
              </section>

              {/* DAFTAR KATALOG MAKANAN KANTIN YANG AKTIF */}
              <section className="bg-white p-5 rounded-2xl border shadow-sm space-y-3">
                <h3 className="text-sm font-bold text-slate-700">🍿 Daftar Makanan Aktif di Kantinku ({menuItems.length})</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {menuItems.map((item) => (
                    <div key={item.id} className="p-3 border rounded-xl flex items-center justify-between bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover border" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">{item.name}</h4>
                          <p className="text-xs font-semibold text-brand-primary font-mono">Rp {item.price.toLocaleString('id-ID')}</p>
                          <span className="text-[9px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full capitalize">{item.category}</span>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button onClick={() => pemicuEditMenu(item)} className="p-2 bg-amber-50 hover:bg-amber-100 text-amber-600 rounded-lg transition-colors"><Edit3 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => handleHapusMenu(item.id)} className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {adminActiveTab === "admin_profile" && (
            <ProfileScreen userProfile={userProfile} onUpdateProfile={handleUpdateProfile} onLogout={handleLogout} />
          )}

        </div>

        <nav className="fixed bottom-0 left-0 w-full rounded-t-2xl z-40 bg-white border-t border-slate-100 shadow-xl flex justify-around items-center px-4 pb-6 pt-3">
          <button onClick={() => setAdminActiveTab("admin_dashboard")} className={`flex flex-col items-center justify-center px-8 py-2 rounded-2xl transition-all cursor-pointer ${adminActiveTab === "admin_dashboard" ? "bg-blue-50 text-blue-600 scale-105 font-bold" : "text-slate-400"}`}>
            <BarChart2 className="w-5 h-5" />
            <span className="text-[10px] mt-1">Kelola Makanan</span>
          </button>
          <button onClick={() => setAdminActiveTab("admin_profile")} className={`flex flex-col items-center justify-center px-8 py-2 rounded-2xl transition-all cursor-pointer ${adminActiveTab === "admin_profile" ? "bg-blue-50 text-blue-600 scale-105 font-bold" : "text-slate-400"}`}>
            <User className="w-5 h-5" />
            <span className="text-[10px] mt-1">Profil Admin</span>
          </button>
        </nav>
      </div>
    );
  }

  // ==========================================
  // VIEW INTERFACE ROLE MAHASISWA
  // ==========================================
  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-[#131b2e] font-sans flex flex-col justify-between">
      <div className="flex-1 w-full overflow-y-auto">
        {(activeTab === "explore" || activeTab === "search") && (
          <ExploreScreen 
            userProfile={userProfile} 
            cartCount={cartCount} 
            onAddToCart={handleAddToCart} 
            onOpenCart={() => setIsCartOpen(true)} 
            onUploadAvatar={handleUploadAvatarImage} 
            menuItemsOverride={menuItems} 
          />
        )}

        {activeTab === "orders" && (
          <OrdersScreen orders={orders} onOrderAgain={handleOrderAgain} onSimulateProgress={handleSimulateProgress} />
        )}

        {activeTab === "profile" && (
          <ProfileScreen userProfile={userProfile} onUpdateProfile={handleUpdateProfile} onLogout={handleLogout} />
        )}
      </div>

      {isCartOpen && (
        <CartDrawer cartItems={cartItems} userProfile={userProfile} onUpdateQuantity={handleUpdateCartQuantity} onRemoveItem={handleRemoveCartItem} onClose={() => setIsCartOpen(false)} onCheckout={handleCheckout} />
      )}

      <nav className="fixed bottom-0 left-0 w-full rounded-t-2xl z-40 bg-white/80 backdrop-blur-lg border-t border-slate-100 shadow-xl flex justify-around items-center px-4 pb-6 pt-3">
        <button onClick={() => setActiveTab("explore")} className={`flex flex-col items-center justify-center px-5 py-2 rounded-2xl transition-all cursor-pointer ${activeTab === "explore" ? "bg-brand-primary/10 text-brand-primary scale-105 font-bold" : "text-slate-400"}`}>
          <Compass className="w-5 h-5" />
          <span className="text-[10px] mt-1">Explore</span>
        </button>
        <button onClick={() => { setActiveTab("search"); setTimeout(() => { const input = document.querySelector("input"); if (input) input.focus(); }, 100); }} className={`flex flex-col items-center justify-center px-5 py-2 rounded-2xl transition-all cursor-pointer ${activeTab === "search" ? "bg-brand-primary/10 text-brand-primary scale-105 font-bold" : "text-slate-400"}`}>
          <Search className="w-5 h-5" />
          <span className="text-[10px] mt-1">Search</span>
        </button>
        <button onClick={() => setActiveTab("orders")} className={`flex flex-col items-center justify-center px-5 py-2 rounded-2xl transition-all relative cursor-pointer ${activeTab === "orders" ? "bg-brand-primary/10 text-brand-primary scale-105 font-bold" : "text-slate-400"}`}>
          <ShoppingBag className="w-5 h-5" />
          <span className="text-[10px] mt-1">Orders</span>
          {orders.filter(o => o.status !== "completed" && o.status !== "cancelled").length > 0 && (
            <span className="absolute top-2.5 right-6 w-2.5 h-2.5 bg-brand-primary rounded-full animate-ping"></span>
          )}
        </button>
        <button onClick={() => setActiveTab("profile")} className={`flex flex-col items-center justify-center px-5 py-2 rounded-2xl transition-all cursor-pointer ${activeTab === "profile" ? "bg-brand-primary/10 text-brand-primary scale-105 font-bold" : "text-slate-400"}`}>
          <User className="w-5 h-5" />
          <span className="text-[10px] mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
}