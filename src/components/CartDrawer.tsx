import React, { useState } from "react";
import { X, Trash2, Plus, Minus, CreditCard, Landmark, Coins, Tag, Check, ArrowRight } from "lucide-react";
import { CartItem, UserProfile } from "../types";

interface CartDrawerProps {
  cartItems: CartItem[];
  userProfile: UserProfile;
  onUpdateQuantity: (itemId: string, qty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClose: () => void;
  onCheckout: (paymentMethod: string, finalTotal: number) => void;
}

export default function CartDrawer({
  cartItems,
  userProfile,
  onUpdateQuantity,
  onRemoveItem,
  onClose,
  onCheckout
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState("KantikuPay");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0); // in Rp
  const [promoError, setPromoError] = useState("");

  const subtotal = cartItems.reduce((acc, curr) => acc + curr.item.price * curr.quantity, 0);
  const tax = Math.round(subtotal * 0.1); // 10% tax
  const serviceFee = subtotal > 0 ? 2000 : 0; // Rp 2.000 flat service fee
  const finalTotal = Math.max(0, subtotal + tax + serviceFee - promoDiscount);

  const handleApplyPromo = () => {
    setPromoError("");
    const cleanedCode = promoCode.trim().toUpperCase();

    if (cleanedCode === "DISKONGZ") {
      const discount = Math.round(subtotal * 0.15); // 15% discount
      setPromoDiscount(discount);
      setAppliedPromo("DISKONGZ (15% Off)");
      setPromoCode("");
    } else if (cleanedCode === "MAKANHEMAT") {
      const discount = Math.min(5000, subtotal); // Rp 5.000 off
      setPromoDiscount(discount);
      setAppliedPromo("MAKANHEMAT (-Rp 5.000)");
      setPromoCode("");
    } else {
      setPromoError("Kode promo tidak valid");
    }
  };

  const handleCheckoutSubmit = () => {
    if (paymentMethod === "KantikuPay" && userProfile.balance < finalTotal) {
      alert("Saldo KantikuPay kamu tidak cukup! Silakan ganti metode pembayaran atau Top Up di tab Profil.");
      return;
    }
    onCheckout(paymentMethod, finalTotal);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Side Panel */}
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl relative animate-slideLeft">
        
        {/* Drawer Header */}
        <header className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <h2 className="font-headline text-lg font-extrabold text-brand-dark">Keranjang Belanja</h2>
            <span className="bg-brand-primary/10 text-brand-primary text-xs font-mono font-bold px-2 py-0.5 rounded-full">
              {cartItems.length} Menu
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full transition-colors focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Drawer Body (Scrollable Cart Items) */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3">
              <span className="text-4xl">🛒</span>
              <p className="text-slate-400 text-sm font-medium">Keranjang kamu masih kosong nih.</p>
              <button
                onClick={onClose}
                className="text-xs bg-brand-primary text-white font-headline px-4 py-2 rounded-full font-bold shadow"
              >
                Jajan Sekarang
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((cartItem) => (
                <div
                  key={cartItem.item.id}
                  className="flex items-start gap-3 bg-slate-50/50 border border-slate-100 p-3 rounded-2xl transition-all hover:bg-slate-50"
                >
                  {/* Item Image */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info and controls */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h4 className="font-headline text-sm font-bold text-brand-dark truncate pr-1">
                        {cartItem.item.name}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(cartItem.item.id)}
                        className="text-slate-300 hover:text-red-500 transition-colors focus:outline-none p-0.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-brand-primary font-mono text-xs font-bold mt-0.5">
                      {formatPrice(cartItem.item.price)}
                    </p>

                    {cartItem.note && (
                      <p className="text-[11px] text-slate-400 italic mt-1 line-clamp-1">
                        Notes: "{cartItem.note}"
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-2.5">
                      {/* Subtotal of item */}
                      <span className="text-xs font-mono font-medium text-slate-500">
                        {formatPrice(cartItem.item.price * cartItem.quantity)}
                      </span>

                      {/* Quantity Controller */}
                      <div className="flex items-center gap-2.5 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                          className="p-0.5 text-slate-400 hover:text-brand-primary rounded-full transition-colors focus:outline-none"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono font-bold text-xs text-brand-dark w-4 text-center">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                          className="p-0.5 text-slate-400 hover:text-brand-primary rounded-full transition-colors focus:outline-none"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {cartItems.length > 0 && (
            <>
              {/* Payment Method Selector */}
              <div className="space-y-2.5 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Metode Pembayaran</h4>
                <div className="grid grid-cols-3 gap-2">
                  
                  {/* KantikuPay */}
                  <button
                    onClick={() => setPaymentMethod("KantikuPay")}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center focus:outline-none cursor-pointer ${
                      paymentMethod === "KantikuPay"
                        ? "border-brand-primary bg-brand-primary/5 text-brand-primary"
                        : "border-slate-200 text-brand-gray hover:bg-slate-50"
                    }`}
                  >
                    <Coins className="w-5 h-5" />
                    <div>
                      <p className="text-xs font-bold">KantikuPay</p>
                      <p className="text-[9px] text-slate-400 leading-none mt-0.5 truncate max-w-[90px]">
                        {formatPrice(userProfile.balance)}
                      </p>
                    </div>
                  </button>

                  {/* QRIS */}
                  <button
                    onClick={() => setPaymentMethod("QRIS")}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center focus:outline-none cursor-pointer ${
                      paymentMethod === "QRIS"
                        ? "border-brand-primary bg-brand-primary/5 text-brand-primary"
                        : "border-slate-200 text-brand-gray hover:bg-slate-50"
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <div>
                      <p className="text-xs font-bold">QRIS G-Z</p>
                      <p className="text-[9px] text-slate-400 leading-none mt-0.5">Instan</p>
                    </div>
                  </button>

                  {/* Tunai */}
                  <button
                    onClick={() => setPaymentMethod("Tunai")}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 transition-all text-center focus:outline-none cursor-pointer ${
                      paymentMethod === "Tunai"
                        ? "border-brand-primary bg-brand-primary/5 text-brand-primary"
                        : "border-slate-200 text-brand-gray hover:bg-slate-50"
                    }`}
                  >
                    <Landmark className="w-5 h-5" />
                    <div>
                      <p className="text-xs font-bold">Tunai Kasir</p>
                      <p className="text-[9px] text-slate-400 leading-none mt-0.5">Bayar Nanti</p>
                    </div>
                  </button>

                </div>
              </div>

              {/* Promo code field */}
              <div className="space-y-2 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Kode Promo</h4>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Coba: DISKONGZ atau MAKANHEMAT"
                      className="w-full pl-9 pr-3 py-2 bg-slate-100 text-xs rounded-xl text-brand-dark focus:ring-1 focus:ring-brand-primary focus:outline-none"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2 bg-slate-950 hover:bg-black text-white text-xs font-headline font-bold rounded-xl active:scale-95 transition-all focus:outline-none cursor-pointer"
                  >
                    Pasang
                  </button>
                </div>
                {promoError && <p className="text-[10px] text-red-500">{promoError}</p>}
                {appliedPromo && (
                  <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[11px] px-2.5 py-1.5 rounded-lg border border-emerald-100">
                    <Check className="w-3.5 h-3.5" />
                    <span>Promo Terpasang: <strong>{appliedPromo}</strong></span>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer (Billing & Checkout button) */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-slate-50 border-t border-slate-100 space-y-4">
            
            {/* Price Calculations */}
            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal Jajanan</span>
                <span className="font-mono">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Pajak (PPN 10%)</span>
                <span className="font-mono">{formatPrice(tax)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Sistem / Kebersihan Kantin</span>
                <span className="font-mono">{formatPrice(serviceFee)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Diskon Promo</span>
                  <span className="font-mono">-{formatPrice(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-brand-dark pt-2 border-t border-slate-200/60">
                <span>Total Pembayaran</span>
                <span className="font-mono text-base text-brand-primary">{formatPrice(finalTotal)}</span>
              </div>
            </div>

            {/* Check Out Trigger */}
            <button
              onClick={handleCheckoutSubmit}
              className="w-full bg-brand-primary text-white font-headline font-bold py-4 rounded-2xl shadow-xl shadow-brand-primary/25 active:scale-95 hover:bg-brand-primary-light transition-all flex items-center justify-center gap-2 cursor-pointer focus:outline-none"
            >
              Bayar Sekarang ({paymentMethod})
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
