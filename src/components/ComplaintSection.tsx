import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Headphones,
  MessageSquareWarning,
  Package,
  Receipt,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { PRODUCTS, WHATSAPP_NUMBER } from '../data/meowmoriesData';

export type ComplaintCategoryId = 'produk' | 'pelayanan' | 'pembayaran' | 'lainnya';

export type ComplaintResolution =
  | 'Kirim Ulang Link Template'
  | 'Perbaikan / Revisi Desain'
  | 'Pengembalian Dana (Refund)'
  | 'Panduan & Penjelasan Admin';

export interface ComplaintTicket {
  id: string;
  createdAt: string;
  customerName: string;
  contactInfo: string;
  orderRef: string;
  category: ComplaintCategoryId;
  categoryLabel: string;
  reason: string;
  subjectLabel: string;
  subjectImage?: string;
  resolution: ComplaintResolution;
  rating: number;
  description: string;
  status: 'Menunggu Tinjauan' | 'Dibatalkan';
}

const STORAGE_KEY = 'meowmories_complaints_v2';

interface CategoryOption {
  id: ComplaintCategoryId;
  label: string;
  shortDesc: string;
  subjectHeading: string;
  subjectOptions?: string[];
  reasons: string[];
}

const COMPLAINT_CATEGORIES: CategoryOption[] = [
  {
    id: 'produk',
    label: 'Produk & Template',
    shortDesc: 'Link rusak, ukuran 2×6/4R, atau elemen Canva',
    subjectHeading: 'Pilih Foto Produk yang Dikomplain',
    reasons: [
      'Link template Canva tidak bisa dibuka / error',
      'Ada elemen berbayar (Canva Pro / watermark)',
      'Ukuran atau rasio cetak 2×6 & 4R tidak sesuai',
      'Produk yang diterima tidak sesuai pesanan',
      'Hasil desain custom perlu revisi / perbaikan',
    ],
  },
  {
    id: 'pelayanan',
    label: 'Pelayanan Studio',
    shortDesc: 'Kecepatan respon, komunikasi, atau antrean',
    subjectHeading: 'Kanal Pelayanan',
    subjectOptions: [
      'WhatsApp Admin (+628817609021)',
      'Layanan Desain Custom Acara',
      'Email Studio (imay12790@gmail.com)',
      'DM Instagram / TikTok',
    ],
    reasons: [
      'Respon admin WhatsApp / email lambat',
      'Komunikasi pelayanan kurang ramah / jelas',
      'Pengerjaan pesanan custom melewati estimasi 1–2 hari',
      'Kurang panduan saat menanyakan cara edit',
    ],
  },
  {
    id: 'pembayaran',
    label: 'Pembayaran & Akses',
    shortDesc: 'Checkout Lynk.id, konfirmasi, atau double bayar',
    subjectHeading: 'Metode Pembayaran',
    subjectOptions: [
      'Checkout Lynk.id — QRIS',
      'Checkout Lynk.id — E-Wallet (GoPay/OVO/DANA/ShopeePay)',
      'Checkout Lynk.id — Transfer Bank / VA',
      'Konfirmasi Pembayaran Manual via WhatsApp',
    ],
    reasons: [
      'Sudah bayar di Lynk.id tetapi tautan belum diterima',
      'Pembayaran terpotong dua kali (double payment)',
      'Kendala verifikasi bukti transfer / QRIS',
    ],
  },
  {
    id: 'lainnya',
    label: 'Kendala Lainnya',
    shortDesc: 'Masalah teknis Canva HP/PC & saran lainnya',
    subjectHeading: 'Topik / Perangkat Kendala',
    subjectOptions: [
      'Aplikasi Canva Mobile (Android / iOS)',
      'Canva Web Browser (Laptop / PC)',
      'Proses Unduh PDF Cetak / PNG & Potong 4R',
      'Saran & Masukan Umum Studio',
    ],
    reasons: [
      'Kesulitan memasukkan foto ke frame di Canva HP/Laptop',
      'Hasil unduhan PDF/PNG buram saat dicetak',
      'Keluhan atau masukan lain di luar kategori di atas',
    ],
  },
];

const RESOLUTION_OPTIONS: ComplaintResolution[] = [
  'Kirim Ulang Link Template',
  'Perbaikan / Revisi Desain',
  'Pengembalian Dana (Refund)',
  'Panduan & Penjelasan Admin',
];

function generateTicketId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `KMP-${y}${m}${d}-${rand}`;
}

export const ComplaintSection: React.FC<{
  onShowToast?: (message: string) => void;
}> = ({ onShowToast }) => {
  const [category, setCategory] = useState<ComplaintCategoryId>('produk');
  const activeCatObj =
    COMPLAINT_CATEGORIES.find((c) => c.id === category) || COMPLAINT_CATEGORIES[0];

  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0]?.id || '');
  const [nonProductSubject, setNonProductSubject] = useState<string>(
    COMPLAINT_CATEGORIES[1].subjectOptions?.[0] || ''
  );
  const [reason, setReason] = useState<string>(COMPLAINT_CATEGORIES[0].reasons[0]);
  const [resolution, setResolution] = useState<ComplaintResolution>('Kirim Ulang Link Template');
  const [customerName, setCustomerName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [orderRef, setOrderRef] = useState('');
  const [rating, setRating] = useState<number>(3);
  const [description, setDescription] = useState('');
  const [feedback, setFeedback] = useState<{ text: string; isError: boolean } | null>(null);
  const [previewProductImg, setPreviewProductImg] = useState<{ name: string; src: string } | null>(
    null
  );

  const [tickets, setTickets] = useState<ComplaintTicket[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage parse failure
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // Ignore storage quota failure
    }
  }, [tickets]);

  useEffect(() => {
    if (!previewProductImg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewProductImg(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewProductImg]);

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const handleCategoryChange = (nextId: ComplaintCategoryId) => {
    setCategory(nextId);
    const nextCat = COMPLAINT_CATEGORIES.find((c) => c.id === nextId);
    if (nextCat) {
      if (nextCat.reasons.length > 0) {
        setReason(nextCat.reasons[0]);
      }
      if (nextCat.subjectOptions && nextCat.subjectOptions.length > 0) {
        setNonProductSubject(nextCat.subjectOptions[0]);
      }
    }
    if (nextId === 'pelayanan' || nextId === 'lainnya') {
      setResolution('Panduan & Penjelasan Admin');
    } else {
      setResolution('Kirim Ulang Link Template');
    }
  };

  const buildTicketWhatsAppUrl = (ticket: ComplaintTicket) => {
    const subjectPrefix =
      ticket.category === 'produk' ? 'Produk Terkait' : 'Kanal / Topik Terkait';
    const lines = [
      `Halo Admin MEOWMORIES, saya ingin mengajukan *Komplain Pesanan (${ticket.id})*:`,
      `• Nama: ${ticket.customerName}`,
      `• Kontak: ${ticket.contactInfo}`,
      ticket.orderRef ? `• Ref Pesanan / Lynk.id: ${ticket.orderRef}` : '',
      `• Kategori: ${ticket.categoryLabel}`,
      `• ${subjectPrefix}: ${ticket.subjectLabel}`,
      `• Kendala: ${ticket.reason}`,
      `• Solusi Diharapkan: ${ticket.resolution}`,
      `• Penilaian Layanan: ${ticket.rating}/5 Bintang`,
      `• Kronologi: ${ticket.description}`,
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedContact = contactInfo.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedContact) {
      setFeedback({
        text: 'Mohon isi Nama Lengkap dan Nomor WhatsApp / Email agar tim kami dapat menindaklanjuti komplain Anda.',
        isError: true,
      });
      return;
    }

    if (trimmedDesc.length < 10) {
      setFeedback({
        text: 'Mohon jelaskan detail kendala minimal 10 karakter agar penanganan lebih cepat dan tepat.',
        isError: true,
      });
      return;
    }

    const isProductCat = category === 'produk';
    const subjectLabel = isProductCat
      ? `${selectedProduct.name} (${selectedProduct.category})`
      : nonProductSubject;

    const newTicket: ComplaintTicket = {
      id: generateTicketId(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      customerName: trimmedName,
      contactInfo: trimmedContact,
      orderRef: orderRef.trim(),
      category,
      categoryLabel: activeCatObj.label,
      reason,
      subjectLabel,
      subjectImage: isProductCat ? selectedProduct.image : undefined,
      resolution,
      rating,
      description: trimmedDesc,
      status: 'Menunggu Tinjauan',
    };

    setTickets((prev) => [newTicket, ...prev]);
    setCustomerName('');
    setContactInfo('');
    setOrderRef('');
    setDescription('');
    setRating(3);
    setFeedback({
      text: `Tiket komplain ${newTicket.id} berhasil dibuat! Klik "Kirim ke WhatsApp Admin" pada riwayat tiket untuk penanganan cepat dari studio.`,
      isError: false,
    });

    if (onShowToast) {
      onShowToast(`Komplain ${newTicket.id} berhasil diajukan!`);
    }
  };

  const handleCancelTicket = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: 'Dibatalkan' } : t))
    );
    if (onShowToast) {
      onShowToast(`Komplain ${id} ditandai dibatalkan.`);
    }
  };

  const handleDeleteTicket = (id: string) => {
    setTickets((prev) => prev.filter((t) => t.id !== id));
  };

  const getCategoryIcon = (id: ComplaintCategoryId) => {
    switch (id) {
      case 'produk':
        return <Package className="w-4 h-4" strokeWidth={1.7} />;
      case 'pelayanan':
        return <Headphones className="w-4 h-4" strokeWidth={1.7} />;
      case 'pembayaran':
        return <Receipt className="w-4 h-4" strokeWidth={1.7} />;
      case 'lainnya':
        return <MessageSquareWarning className="w-4 h-4" strokeWidth={1.7} />;
    }
  };

  return (
    <section
      id="komplain-pelanggan"
      className="py-14 sm:py-20 bg-linen/55 border-t border-atelier"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 reveal-el from-bottom">
          <div className="space-y-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay">
              PUSAT RESOLUSI &amp; KOMPLAIN PELANGGAN
            </p>
            <h2 className="font-serif text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.1] tracking-[-0.02em] text-espresso">
              Ajukan Komplain{' '}
              <em className="italic text-clay">Produk &amp; Pelayanan.</em>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-taupe max-w-md leading-relaxed">
            Mengalami kendala tautan Canva, hasil cetakan, pembayaran Lynk.id, atau kurang puas dengan pelayanan kami? Pilih kategori serta produk atau layanan yang bermasalah di bawah ini.
          </p>
        </div>

        {/* Main 12-col Split: Complaint Form (7 cols) + Guarantee & History (5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Shopee-inspired Complaint Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 rounded-2xl bg-white border border-atelier p-6 sm:p-9 space-y-6 shadow-sm reveal-el from-bottom"
          >
            {/* Step 1: Pilih Kategori Komplain */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-[0.12em] text-espresso">
                  1. Pilih Kategori Komplain
                </label>
                <span className="text-[11px] text-taupe">Wajib dipilih</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {COMPLAINT_CATEGORIES.map((item) => {
                  const isActive = category === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleCategoryChange(item.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all duration-150 active:scale-[0.98] cursor-pointer flex items-start gap-3 ${
                        isActive
                          ? 'bg-espresso text-white border-espresso shadow-sm'
                          : 'bg-canvas hover:bg-linen border-atelier text-espresso'
                      }`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                          isActive ? 'bg-clay text-white' : 'bg-white border border-atelier text-clay'
                        }`}
                      >
                        {getCategoryIcon(item.id)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-snug">{item.label}</p>
                        <p
                          className={`text-[11px] leading-snug mt-0.5 ${
                            isActive ? 'text-white/75' : 'text-taupe'
                          }`}
                        >
                          {item.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Foto Produk (jika kategori === 'produk') ATAU Pilihan Non-Foto untuk kategori lainnya */}
            <div className="space-y-4 pt-3 border-t border-atelier/70">
              {category === 'produk' ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-[0.1em] text-espresso">
                      2. {activeCatObj.subjectHeading}
                    </label>
                    <span className="text-[11px] font-medium text-clay">
                      Dipilih: {selectedProduct.name}
                    </span>
                  </div>

                  {/* Visual Product Photo Picker Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 max-h-[290px] overflow-y-auto pr-1">
                    {PRODUCTS.map((product) => {
                      const isChosen = selectedProduct.id === product.id;
                      return (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => setSelectedProductId(product.id)}
                          className={`group relative text-left rounded-xl border p-2 transition-all duration-150 active:scale-[0.98] cursor-pointer flex flex-col gap-1.5 ${
                            isChosen
                              ? 'border-clay bg-clay/8 ring-1 ring-clay/30'
                              : 'border-atelier bg-canvas hover:border-espresso/40 hover:bg-linen/60'
                          }`}
                        >
                          <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-white border border-atelier/60">
                            <img
                              src={product.image}
                              alt={product.name}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                            />
                            {isChosen && (
                              <span
                                aria-hidden="true"
                                className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-clay text-white flex items-center justify-center shadow-sm"
                              >
                                <Check className="w-3 h-3" strokeWidth={2.5} />
                              </span>
                            )}
                          </div>
                          <div className="px-0.5">
                            <p
                              className={`text-[11px] font-semibold leading-tight truncate ${
                                isChosen ? 'text-espresso' : 'text-espresso/90'
                              }`}
                            >
                              {product.name}
                            </p>
                            <p className="text-[10px] text-taupe leading-tight mt-0.5">
                              {product.category}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <label
                      htmlFor="complaint-reason-product"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-espresso"
                    >
                      Alasan Kendala Produk
                    </label>
                    <select
                      id="complaint-reason-product"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-canvas border border-atelier text-sm text-espresso focus:outline-none focus:border-clay cursor-pointer"
                    >
                      {activeCatObj.reasons.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="complaint-subject"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-espresso"
                    >
                      2. {activeCatObj.subjectHeading}
                    </label>
                    <select
                      id="complaint-subject"
                      value={nonProductSubject}
                      onChange={(e) => setNonProductSubject(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-canvas border border-atelier text-sm text-espresso focus:outline-none focus:border-clay cursor-pointer"
                    >
                      {(activeCatObj.subjectOptions || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="complaint-reason"
                      className="block text-xs font-bold uppercase tracking-[0.1em] text-espresso"
                    >
                      Alasan Kendala
                    </label>
                    <select
                      id="complaint-reason"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-full px-3.5 py-3 rounded-xl bg-canvas border border-atelier text-sm text-espresso focus:outline-none focus:border-clay cursor-pointer"
                    >
                      {activeCatObj.reasons.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Step 3: Solusi yang Diajukan */}
            <div className="space-y-2.5 pt-3 border-t border-atelier/70">
              <label className="block text-xs font-bold uppercase tracking-[0.1em] text-espresso">
                3. Solusi yang Diajukan
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {RESOLUTION_OPTIONS.map((opt) => {
                  const selected = resolution === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setResolution(opt)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-medium transition-all duration-150 cursor-pointer flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-clay/10 border-clay text-espresso font-semibold'
                          : 'bg-canvas border-atelier text-taupe hover:border-espresso/40 hover:text-espresso'
                      }`}
                    >
                      <span className="truncate">{opt}</span>
                      <span
                        className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                          selected ? 'border-clay bg-clay' : 'border-taupe/40'
                        }`}
                      >
                        {selected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Detail Pembeli, Rating & Kronologi */}
            <div className="space-y-4 pt-3 border-t border-atelier/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-bold uppercase tracking-[0.1em] text-espresso">
                  4. Data Pelanggan &amp; Detail Keluhan
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] text-taupe mr-1">Penilaian Pengalaman:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Beri nilai ${star} bintang`}
                      className="p-0.5 cursor-pointer transition-transform active:scale-90"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= rating ? 'fill-clay text-clay' : 'text-taupe/35'
                        }`}
                        strokeWidth={1.6}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nama Lengkap *"
                  aria-label="Nama Lengkap Pelanggan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                />
                <input
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="No. WhatsApp / Email *"
                  aria-label="Nomor WhatsApp atau Email Pelanggan"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                />
                <input
                  type="text"
                  value={orderRef}
                  onChange={(e) => setOrderRef(e.target.value)}
                  placeholder="No. Order Lynk.id (Opsional)"
                  aria-label="Nomor Pesanan Lynk.id"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay"
                />
              </div>

              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ceritakan kronologi kendala secara rinci (misal: bagian template yang bermasalah, kendala pelayanan, atau waktu transaksi)..."
                aria-label="Detail Kronologi Komplain"
                className="w-full px-4 py-3 rounded-xl bg-canvas border border-atelier text-sm text-espresso placeholder:text-taupe/65 focus:outline-none focus:border-clay resize-none"
              />
            </div>

            {feedback && (
              <div
                className={`rounded-xl px-4 py-3 text-xs leading-relaxed border flex items-start gap-2.5 ${
                  feedback.isError
                    ? 'bg-clay/10 border-clay/35 text-clay font-medium'
                    : 'bg-moss/10 border-moss/30 text-espresso'
                }`}
              >
                {feedback.isError ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-clay" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-moss" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-clay hover:bg-espresso active:bg-moss text-white text-xs font-semibold tracking-[0.04em] transition-all duration-150 active:scale-[0.97] whitespace-nowrap cursor-pointer"
              >
                Ajukan Komplain →
              </button>
              <span className="text-[11px] text-taupe">
                Garansi tanggapan admin &amp; penggantian link rusak 1×24 jam.
              </span>
            </div>
          </form>

          {/* Right 5 Cols: Studio Resolution Guarantee + Submitted Complaint Tickets */}
          <div
            className="lg:col-span-5 space-y-6 reveal-el from-bottom"
            style={{ '--reveal-delay': '100ms' } as React.CSSProperties}
          >
            {/* Studio Resolution Guarantee Box */}
            <div className="rounded-2xl bg-white border border-atelier p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-linen border border-atelier text-clay flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-[18px] h-[18px]" strokeWidth={1.7} />
                </span>
                <div>
                  <h3 className="font-serif text-xl text-espresso leading-tight">
                    Jaminan Penyelesaian Studio
                  </h3>
                  <p className="text-xs text-taupe">Alur penanganan transparan seperti marketplace</p>
                </div>
              </div>

              <div className="divide-y divide-atelier/70 text-xs">
                <div className="py-2.5 flex items-start gap-3">
                  <span className="font-serif text-base font-semibold text-clay tabular-nums">01</span>
                  <div>
                    <p className="font-semibold text-espresso">Pilih Produk / Layanan &amp; Detail</p>
                    <p className="text-taupe leading-relaxed mt-0.5">
                      Tentukan kategori kendala, pilih foto produk atau kanal layanan terkait, serta solusi yang diinginkan.
                    </p>
                  </div>
                </div>
                <div className="py-2.5 flex items-start gap-3">
                  <span className="font-serif text-base font-semibold text-clay tabular-nums">02</span>
                  <div>
                    <p className="font-semibold text-espresso">Verifikasi Admin MEOWMORIES</p>
                    <p className="text-taupe leading-relaxed mt-0.5">
                      Tim memeriksa tautan Canva, elemen template, atau riwayat transaksi Lynk.id Anda.
                    </p>
                  </div>
                </div>
                <div className="pt-2.5 flex items-start gap-3">
                  <span className="font-serif text-base font-semibold text-clay tabular-nums">03</span>
                  <div>
                    <p className="font-semibold text-espresso">Solusi Tuntas</p>
                    <p className="text-taupe leading-relaxed mt-0.5">
                      Pengiriman ulang link baru, perbaikan file gratis, atau pengembalian dana sesuai kesepakatan.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Daftar Riwayat Komplain Pelanggan */}
            <div className="rounded-2xl bg-white border border-atelier p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-xl text-espresso">
                  Riwayat Pengajuan Komplain
                </h3>
                <span className="text-xs font-semibold text-taupe tabular-nums">
                  {tickets.length} Tiket
                </span>
              </div>

              {tickets.length === 0 ? (
                <div className="rounded-xl bg-canvas border border-atelier/80 p-5 text-center space-y-1.5">
                  <p className="text-xs font-semibold text-espresso">
                    Belum ada tiket komplain diajukan
                  </p>
                  <p className="text-[11px] text-taupe leading-relaxed">
                    Komplain yang Anda kirim akan tersimpan di sini beserta produk atau layanan terkait agar mudah diteruskan ke WhatsApp admin.
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5 max-h-[540px] overflow-y-auto pr-1">
                  {tickets.map((t) => (
                    <div
                      key={t.id}
                      className="rounded-xl bg-canvas border border-atelier p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          {t.subjectImage && (
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewProductImg({
                                  name: t.subjectLabel,
                                  src: t.subjectImage!,
                                })
                              }
                              aria-label={`Perbesar foto ${t.subjectLabel}`}
                              className="w-12 h-12 rounded-lg border border-atelier overflow-hidden bg-white shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                            >
                              <img
                                src={t.subjectImage}
                                alt={t.subjectLabel}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          )}
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-taupe tabular-nums">
                              <span className="font-mono font-semibold text-espresso">{t.id}</span>
                              <span aria-hidden="true">·</span>
                              <span>{t.createdAt}</span>
                            </div>
                            <p className="text-xs font-semibold text-espresso mt-0.5 truncate">
                              {t.subjectLabel}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-[11px] font-semibold shrink-0 ${
                            t.status === 'Dibatalkan' ? 'text-taupe' : 'text-clay'
                          }`}
                        >
                          {t.status}
                        </span>
                      </div>

                      <div className="text-[11px] text-taupe space-y-1">
                        <p>
                          <strong className="text-espresso">Kategori:</strong> {t.categoryLabel} — {t.reason}
                        </p>
                        <p>
                          <strong className="text-espresso">Solusi:</strong> {t.resolution}
                        </p>
                        <p className="text-espresso/90 leading-relaxed pt-0.5">{t.description}</p>
                      </div>

                      <div className="pt-2 border-t border-atelier/70 flex flex-wrap items-center justify-between gap-2">
                        {t.status !== 'Dibatalkan' ? (
                          <a
                            href={buildTicketWhatsAppUrl(t)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-espresso hover:bg-clay active:bg-moss text-white text-[11px] font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer"
                          >
                            Kirim ke WhatsApp Admin →
                          </a>
                        ) : (
                          <span className="text-[11px] text-taupe italic">
                            Pengajuan dibatalkan oleh pelanggan
                          </span>
                        )}

                        <div className="flex items-center gap-2">
                          {t.status !== 'Dibatalkan' && (
                            <button
                              type="button"
                              onClick={() => handleCancelTicket(t.id)}
                              className="text-[11px] font-medium text-taupe hover:text-clay transition-colors cursor-pointer"
                            >
                              Batalkan
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteTicket(t.id)}
                            aria-label={`Hapus tiket ${t.id}`}
                            className="p-1 text-taupe hover:text-clay transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Product Photo Preview Lightbox Modal */}
      {previewProductImg && (
        <div
          onClick={() => setPreviewProductImg(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto produk yang dikomplain"
          className="fixed inset-0 z-50 bg-espresso/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-atelier"
          >
            <button
              type="button"
              onClick={() => setPreviewProductImg(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-espresso/85 hover:bg-clay text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="bg-canvas flex items-center justify-center max-h-[78vh]">
              <img
                src={previewProductImg.src}
                alt={previewProductImg.name}
                className="max-w-full max-h-[78vh] object-contain"
              />
            </div>
            <div className="px-4 py-2.5 border-t border-atelier bg-white text-xs text-espresso font-medium truncate">
              {previewProductImg.name}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
