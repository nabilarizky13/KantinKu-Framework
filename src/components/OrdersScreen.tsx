import React from "react";
import { Clock, CheckCircle2, ChevronRight, RefreshCw, ShoppingBag, Bell, AlertCircle } from "lucide-react";
import { Order, OrderStatus } from "../types";

interface OrdersScreenProps {
  orders: Order[];
  onOrderAgain: (order: Order) => void;
  onSimulateProgress: (orderId: string) => void;
}

export default function OrdersScreen({
  orders,
  onOrderAgain,
  onSimulateProgress
}: OrdersScreenProps) {
  
  const activeOrders = orders.filter((o) => o.status !== "completed" && o.status !== "cancelled");
  const pastOrders = orders.filter((o) => o.status === "completed" || o.status === "cancelled");

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(price);
  };

  const getStatusLabelAndColor = (status: OrderStatus) => {
    switch (status) {
      case "pending":
        return { label: "Menunggu Konfirmasi", color: "bg-blue-50 text-blue-600 border-blue-200" };
      case "preparing":
        return { label: "Sedang Dimasak", color: "bg-orange-50 text-orange-600 border-orange-200" };
      case "ready":
        return { label: "Siap Diambil", color: "bg-emerald-50 text-emerald-600 border-emerald-200 animate-pulse" };
      case "completed":
        return { label: "Selesai", color: "bg-slate-100 text-slate-600 border-slate-200" };
      case "cancelled":
        return { label: "Dibatalkan", color: "bg-red-50 text-red-600 border-red-200" };
    }
  };

  const getStepperIndex = (status: OrderStatus) => {
    switch (status) {
      case "pending": return 0;
      case "preparing": return 1;
      case "ready": return 2;
      case "completed": return 3;
      default: return 0;
    }
  };

  const steps = [
    { title: "Diterima", desc: "Menunggu kantin" },
    { title: "Dimasak", desc: "Sedang diolah" },
    { title: "Siap Diambil", desc: "Ambil di outlet" },
    { title: "Selesai", desc: "Selamat makan!" }
  ];

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-32 pt-4">
      <main className="max-w-3xl mx-auto px-4 space-y-6">
        
        {/* Screen Header */}
        <header className="flex justify-between items-center">
          <div>
            <h1 className="font-headline text-2xl font-extrabold text-brand-dark">Pesanan Saya</h1>
            <p className="text-slate-400 text-xs font-medium">Lacak status pesanan kantin kamu secara real-time</p>
          </div>
          <div className="p-2 bg-brand-primary/10 text-brand-primary rounded-full">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </header>

        {/* ACTIVE ORDERS SECTION */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Sedang Diproses</h2>

          {activeOrders.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center space-y-2">
              <span className="text-3xl text-slate-300">🍽️</span>
              <p className="text-slate-400 text-sm font-medium">Belum ada pesanan aktif yang sedang dimasak.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeOrders.map((order) => {
                const statusDetails = getStatusLabelAndColor(order.status);
                const currentStepIdx = getStepperIndex(order.status);

                return (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-5 border border-slate-100 shadow-md relative overflow-hidden"
                  >
                    {/* Top status bar */}
                    <div className="flex justify-between items-start border-b border-slate-100 pb-3 mb-4">
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 font-bold block uppercase tracking-wider">
                          ORDER NO: {order.orderNumber}
                        </span>
                        <h3 className="font-headline text-sm font-bold text-brand-dark mt-0.5">
                          {order.items.map(i => `${i.item.name} (${i.quantity}x)`).join(", ")}
                        </h3>
                      </div>
                      <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full border ${statusDetails.color}`}>
                        {statusDetails.label}
                      </span>
                    </div>

                    {/* Stepper progress representation */}
                    <div className="grid grid-cols-4 gap-2 mb-5 relative">
                      {steps.map((step, idx) => {
                        const isDone = idx <= currentStepIdx;
                        const isCurrent = idx === currentStepIdx;
                        
                        return (
                          <div key={idx} className="flex flex-col items-center text-center relative z-10">
                            {/* Circle dot icon */}
                            <div
                              className={`w-7 h-7 rounded-full flex items-center justify-center transition-all border font-mono text-xs font-bold ${
                                isCurrent
                                  ? "bg-brand-primary text-white border-brand-primary shadow-md shadow-brand-primary/20 scale-110"
                                  : isDone
                                  ? "bg-emerald-500 text-white border-emerald-500"
                                  : "bg-slate-100 text-slate-400 border-slate-200"
                              }`}
                            >
                              {isDone && idx < currentStepIdx ? "✓" : idx + 1}
                            </div>
                            <span className={`text-[10px] font-bold mt-2 ${isCurrent ? "text-brand-primary" : "text-brand-gray"}`}>
                              {step.title}
                            </span>
                            <span className="text-[8px] text-slate-400 leading-none hidden sm:block mt-0.5">
                              {step.desc}
                            </span>
                          </div>
                        );
                      })}
                      
                      {/* Connector Line behind steps */}
                      <div className="absolute top-3.5 left-[12%] right-[12%] h-[2px] bg-slate-100 -z-0">
                        <div
                          className="h-full bg-emerald-500 transition-all duration-500"
                          style={{ width: `${(currentStepIdx / 3) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Simulation action bar & details */}
                    <div className="bg-slate-50 rounded-xl p-3 flex flex-wrap gap-3 items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-sans text-brand-gray font-medium">
                        {order.status === "ready" ? (
                          <span className="flex items-center gap-1.5 text-emerald-600 font-bold animate-pulse">
                            <Bell className="w-4 h-4" /> Ambil sekarang di Konter Kantiku!
                          </span>
                        ) : (
                          <>
                            <Clock className="w-4 h-4 text-brand-primary" />
                            <span>Selesai dalam ±{order.etaMinutes} Menit</span>
                          </>
                        )}
                      </div>

                      {/* Speed up simulation trigger */}
                      <button
                        onClick={() => onSimulateProgress(order.id)}
                        className="text-[11px] bg-white hover:bg-brand-primary hover:text-white text-brand-primary px-3 py-1.5 rounded-lg border border-brand-primary/20 shadow-sm active:scale-95 transition-all flex items-center gap-1 cursor-pointer focus:outline-none font-bold font-sans"
                      >
                        <RefreshCw className="w-3 h-3 animate-spin" />
                        Simulasikan Langkah Masak
                      </button>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* PAST ORDERS / HISTORY SECTION */}
        <section className="space-y-4">
          <h2 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Riwayat Jajan</h2>

          {pastOrders.length === 0 ? (
            <div className="bg-white rounded-2xl p-6 text-center border border-slate-100 shadow-sm flex flex-col items-center justify-center space-y-2">
              <span className="text-3xl text-slate-300">📜</span>
              <p className="text-slate-400 text-sm font-medium">Belum ada riwayat pesanan.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pastOrders.map((order) => (
                <div
                  key={order.id}
                  className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all hover:border-slate-200"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400 font-medium">
                        {order.createdAt}
                      </span>
                      <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                      <span className="text-[10px] font-mono text-slate-400 font-bold">
                        #{order.orderNumber}
                      </span>
                    </div>

                    <h3 className="font-headline text-sm font-bold text-brand-dark">
                      {order.items.map(i => `${i.item.name} (${i.quantity}x)`).join(", ")}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium font-sans">
                      <span>Metode: {order.paymentMethod}</span>
                      <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                      <span className="font-mono text-brand-primary font-bold">
                        {formatPrice(order.totalPrice)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onOrderAgain(order)}
                    className="w-full sm:w-auto bg-brand-primary/5 text-brand-primary hover:bg-brand-primary hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-sm focus:outline-none text-center"
                  >
                    Pesan Lagi
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </div>
  );
}
