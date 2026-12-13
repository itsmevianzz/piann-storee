// @ts-nocheck
// ==========================================
// KONFIGURASI PIANN STOREE (Ganti Nomor WA & Rekening Asli)
// ==========================================
const SELLER_WHATSAPP = "6289669443640"; // Format 628xxx (tanpa + atau spasi)

const PAYMENT_ACCOUNTS = {
  qrisImage: "qris-pian.jpg", // Nama file foto QRIS di dalam folder proyek
  qrisNmid: "ID102026PIANNSTOREE",
    banks: [
    { name: "BCA", number: "7381090471", holder: "A/N Oktavian" },
    { name: "SeaBank", number: "901319041825", holder: "A/N Oktavian" },
    { name: "Bank Jago", number: "107064589596", holder: "A/N Oktavian" }
  ],

  ewallet: {
    title: "DANA / OVO",
    number: "089669443640", // Ganti No. DANA/GoPay asli Anda
    holder: "A/N Oktavian"
  },
  
  retail: {
  title: "Cash / Tunai (Bayar di Rumah)",
  number: "Siapkan Uang Pas",
  holder: "Klik tombol konfirmasi WA di bawah lalu bayar tunai langsung"
}

};

// Database Produk & Harga
const catalogData = {
  game: {
    step1: "Pilih Game Favorit",
    step2: "Masukkan User ID & Server Game",
    step3: "Pilih Nominal Diamond / UC",
    hint: "*Contoh MLBB: User ID 12345678 dan Zone ID 1234. Untuk FF cukup User ID.",
    providers: [
      {
        id: "mlbb",
        name: "Mobile Legends",
        icon: "⚔️",
        tag: "Terlaris",
        inputs: [
          { id: "target1", label: "User ID", placeholder: "Contoh: 123456789" },
          { id: "target2", label: "Zone ID (Server)", placeholder: "Contoh: 2541" }
        ],
        items: [
          { name: "Weekly Diamond Pass", bonus : "7 Day", price: 32000 },
          { name: "74 Diamonds", bonus : "Total 74", price: 22800 },
          { name: "150 Diamonds", bonus : "135 + 15 Bonus ", price: 45900 },
          { name: "257 Diamonds", bonus : "Total 257", price: 76000 },
          { name: "355 Diamonds", bonus : "Total 355", price: 103000 },
          { name: "963 Diamonds", bonus : "Total 963", price: 276000 }
        ]
      },
      {
        id: "ff",
        name: "Free Fire",
        icon: "🔥",
        tag: "Instan",
        inputs: [
          { id: "target1", label: "Player ID Free Fire", placeholder: "Contoh: 239481920" }
        ],
        items: [
          { name: "70 Diamonds", bonus: "Proses 1 Menit", price: 10500 },
          { name: "140 Diamonds", bonus: "Proses 1 Menit", price: 19500 },
          { name: "355 Diamonds", bonus: "Proses 1 Menit", price: 47800 },
          { name: "720 Diamonds", bonus: "Proses 1 Menit", price: 92000 },
          { name: "Membership Mingguan", bonus: "450 Diamond", price: 31500 },
          { name: "Membership Bulanan", bonus: "2600 Diamond", price: 87000 }
        ]
      },
      {
        id: "pubgm",
        name: "PUBG Mobile",
        icon: "🪂",
        tag: "Promo",
        inputs: [
          { id: "target1", label: "Character ID", placeholder: "Contoh: 5129384756" }
        ],
        items: [
          { name: "60 UC", bonus: "Region Indo", price: 19500 },
          { name: "325 UC", bonus: "300 + 25 UC", price: 85500 },
          { name: "660 UC", bonus: "600 + 60 UC", price: 168000 },
          { name: "1800 UC", bonus: "1500 + 300 UC", price: 419000 }
        ]
      },
      {
        id: "roblox",
        name: "Roblox (Robux)",
        icon: "🧱",
        tag: "Populer",
        inputs: [
          { id: "target1", label: "Username Roblox", placeholder: "Masukkan username akurat" }
        ],
        items: [
          { name: "IDR 50.000", bonus: "Gift Card", price: 48500 },
          { name: "IDR 65.000", bonus: "Gift Card", price: 63500 },
          { name: "IDR 100.000", bonus: "Gift Card", price: 95000 },
          { name: "IDR 300.000", bonus: "Gift Card", price: 285000 },
          { name: "IDR 500.000", bonus: "Gift Card", price: 485000 }
        ]
      }
    ]
  },

    pulsa: {
    step1: "Pilih Operator Seluler",
    step2: "Masukkan Nomor HP Tujuan",
    step3: "Pilih Nominal Pulsa / Paket Data",
    hint: "*Nomor HP akan otomatis mendeteksi operator, atau pilih langsung di atas.",
    providers: [
      {
        id: "telkomsel",
        name: "Telkomsel",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 081234567890" }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Xtra Combo Flex 4GB / 30 Hari", bonus: "Kuota Utama", price: 16500 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 }
        ]
      },
      {
        id: "indosat",
        name: "Indosat",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 085712345678" }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Xtra Combo Flex 4GB / 30 Hari", bonus: "Kuota Utama", price: 16500 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 }
        ]
      },
      {
        id: "xl",
        name: "XL",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 081712345678" }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 100.000", bonus: "Masa Aktif +60 Hari", price: 101500 },
          { name: "Flex Mini 3GB / 1 Hari", bonus: "Kuota 24 Jam", price: 9000 },
          { name: "Flex Mini 10GB / 1 Hari", bonus: "Kuota 24 Jam", price: 35000 },
          { name: "Flex Mini 10GB / 3 Hari", bonus: "Kuota 24 Jam", price: 35000 },
          { name: "Flex Mini 20GB / 3 Hari", bonus: "Kuota 24 Jam", price: 35000 },
          { name: "Flex max 28GB / 28 Hari", bonus: "Kuota 24 Jam", price: 68500 },
          { name: "Flex Max 36GB / 28 Hari", bonus: "Kuota 24 Jam", price: 00 }
        ]
      },
      {
        id: "axis",
        name: "Axis",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 083812345678" }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Xtra Combo Flex 4GB / 30 Hari", bonus: "Kuota Utama", price: 16500 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 }
        ]
      },
      {
        id: "tri",
        name: "Tri",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 089612345678" }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Xtra Combo Flex 4GB / 30 Hari", bonus: "Kuota Utama", price: 16500 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 }
        ]
      },
      {
        id: "smartfren",
        name: "Smartfren",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 088112345678" }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 },
          { name: "Xtra Combo Flex 4GB / 30 Hari", bonus: "Kuota Utama", price: 16500 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 },
          { name: "Xtra Combo Flex 12GB / 30 Hari", bonus: "Kuota Utama", price: 35000 }
        ]
      }
    ]
  },

  pln: {
    step1: "Pilih Layanan Listrik PLN",
    step2: "Masukkan Nomor Meter / ID Pelanggan",
    step3: "Pilih Nominal Token / Cek Tagihan",
    hint: "*Nomor Token 20 digit akan langsung dikirimkan ke WhatsApp Anda setelah pembayaran.",
    providers: [
      {
        id: "pln_token",
        name: "Token Listrik Prabayar",
        icon: "⚡",
        tag: "24 Jam",
        inputs: [
          { id: "target1", label: "No. Meter / ID Pelanggan (11-12 Digit)", placeholder: "Contoh: 54123456789" }
        ],
        items: [
          { name: "Token PLN Rp 20.000", bonus: "Admin Termurah", price: 21500 },
          { name: "Token PLN Rp 50.000", bonus: "Admin Termurah", price: 51500 },
          { name: "Token PLN Rp 100.000", bonus: "Admin Termurah", price: 101500 },
          { name: "Token PLN Rp 200.000", bonus: "Admin Termurah", price: 201500 },
          { name: "Token PLN Rp 500.000", bonus: "Admin Termurah", price: 501500 },
          { name: "Token PLN Rp 1.000.000", bonus: "Admin Termurah", price: 1001500 }
        ]
      },
      {
        id: "pln_pasca",
        name: "Tagihan PLN Pascabayar",
        icon: "🧾",
        tag: "Struk Resmi",
        inputs: [
          { id: "target1", label: "ID Pelanggan PLN", placeholder: "Contoh: 538192039481" },
          { id: "target2", label: "Nama Pemilik Meteran", placeholder: "Untuk verifikasi tagihan" }
        ],
        items: [
          { name: "Cek & Bayar Tagihan Bulanan", bonus: "Total dihitung Admin WA", price: 2500 }
        ]
      }
    ]
  },

  ewallet: {
    step1: "Pilih Dompet Digital (E-Wallet)",
    step2: "Masukkan Nomor Akun E-Wallet",
    step3: "Pilih Nominal Saldo",
    hint: "*Pastikan nomor sudah terdaftar di aplikasi E-Wallet terkait.",
    providers: [
      {
        id: "dana",
        name: "DANA",
        icon: "💙",
        tag: "Populer",
        inputs: [{ id: "target1", label: "Nomor HP Terdaftar DANA", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo DANA Rp 20.000", bonus: "Masuk Instan", price: 21200 },
          { name: "Saldo DANA Rp 50.000", bonus: "Masuk Instan", price: 51200 },
          { name: "Saldo DANA Rp 100.000", bonus: "Masuk Instan", price: 101200 },
          { name: "Saldo DANA Rp 250.000", bonus: "Masuk Instan", price: 251500 }
        ]
      },
      {
        id: "gopay",
        name: "GoPay",
        icon: "💚",
        tag: "Instan",
        inputs: [{ id: "target1", label: "Nomor HP Terdaftar GoPay", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo GoPay Rp 20.000", bonus: "Masuk Instan", price: 21500 },
          { name: "Saldo GoPay Rp 50.000", bonus: "Masuk Instan", price: 51500 },
          { name: "Saldo GoPay Rp 100.000", bonus: "Masuk Instan", price: 101500 }
        ]
      },
      {
        id: "shopeepay",
        name: "ShopeePay",
        icon: "🧡",
        tag: "Cepat",
        inputs: [{ id: "target1", label: "Nomor HP ShopeePay", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo ShopeePay Rp 25.000", bonus: "Masuk Instan", price: 26200 },
          { name: "Saldo ShopeePay Rp 50.000", bonus: "Masuk Instan", price: 51200 },
          { name: "Saldo ShopeePay Rp 100.000", bonus: "Masuk Instan", price: 101200 }
        ]
      },
      {
        id: "ovo",
        name: "OVO",
        icon: "💜",
        tag: "Cepat",
        inputs: [{ id: "target1", label: "Nomor HP OVO", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo OVO Rp 25.000", bonus: "Masuk Instan", price: 26500 },
          { name: "Saldo OVO Rp 50.000", bonus: "Masuk Instan", price: 51500 },
          { name: "Saldo OVO Rp 100.000", bonus: "Masuk Instan", price: 101500 }
        ]
      }
    ]
  },

  tagihan: {
    step1: "Pilih Jenis Pembayaran Tagihan",
    step2: "Masukkan Nomor Pelanggan / VA",
    step3: "Pilih Layanan Pembayaran",
    hint: "*Admin akan mengecek total tagihan resmi secara real-time dan mengirimkan rincian ke WhatsApp Anda.",
    providers: [
      {
        id: "bpjs",
        name: "BPJS Kesehatan",
        icon: "🏥",
        tag: "Resmi",
        inputs: [{ id: "target1", label: "Nomor Virtual Account BPJS", placeholder: "Contoh: 8888801234567890" }],
        items: [
          { name: "Bayar Iuran BPJS Kesehatan", bonus: "Biaya Admin Rp 2.500", price: 2500 }
        ]
      },
      {
        id: "pdam",
        name: "Air PDAM",
        icon: "💧",
        tag: "Nasional",
        inputs: [
          { id: "target1", label: "Nomor Pelanggan PDAM", placeholder: "Masukkan No. Sambungan" },
          { id: "target2", label: "Kota / Wilayah PDAM", placeholder: "Contoh: PDAM Kota Bandung" }
        ],
        items: [
          { name: "Cek & Bayar Tagihan PDAM", bonus: "Biaya Admin Rp 2.500", price: 2500 }
        ]
      },
      {
        id: "wifi",
        name: "IndiHome / WiFi",
        icon: "📡",
        tag: "Internet",
        inputs: [{ id: "target1", label: "Nomor Internet / Pelanggan", placeholder: "Contoh: 122345678901" }],
        items: [
          { name: "Bayar Tagihan Internet Bulanan", bonus: "Biaya Admin Rp 2.500", price: 2500 }
        ]
      }
    ]
  }
};

// State Aplikasi
let currentCategory = "game";
let currentProvider = catalogData.game.providers[0];
let selectedNominal = null;
let selectedPaymentName = "QRIS Instan";
let paymentAdminFee = 0;
let promoDiscount = 5000;

// Sample transaksi awal
const recentOrders = [
  { code: "PS-892041", item: "86 Diamonds MLBB", target: "84920192 (2104)", status: "Sukses" },
  { code: "PS-892039", item: "Token PLN Rp 50.000", target: "54192837465", status: "Sukses" },
  { code: "PS-892035", item: "Pulsa Telkomsel 25.000", target: "0812****8821", status: "Sukses" }
];

function $(id) {
  return document.getElementById(id);
}

function showToast(message) {
  let toast = $("piann-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "piann-toast";
    toast.style.cssText = "position:fixed; bottom:20px; left:50%; transform:translateX(-50%); z-index:100; padding:12px 16px; border-radius:12px; background:#e11d48; color:#fff; font-size:13px; font-weight:700; box-shadow:0 10px 25px rgba(0,0,0,0.5); text-align:center; max-width:90vw; transition:opacity 0.3s;";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = "1";
  toast.style.pointerEvents = "auto";

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.pointerEvents = "none";
  }, 3000);
}

function copyAccountNumber(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast("Nomor berhasil disalin: " + text);
    }).catch(() => {
      showToast("Silakan salin manual: " + text);
    });
  } else {
    showToast("Silakan salin manual: " + text);
  }
}

function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function switchCategory(catKey) {
  if (!catalogData[catKey]) return;
  currentCategory = catKey;

  document.querySelectorAll(".cat-tab").forEach((btn) => btn.classList.remove("active"));
  const activeTab = $("tab-" + catKey);
  if (activeTab) activeTab.classList.add("active");

  const catObj = catalogData[catKey];
  if ($("step1-title")) $("step1-title").textContent = catObj.step1;
  if ($("step2-title")) $("step2-title").textContent = catObj.step2;
  if ($("step3-title")) $("step3-title").textContent = catObj.step3;
  if ($("target-hint")) $("target-hint").textContent = catObj.hint;

  selectProvider(catObj.providers[0]);
}

function selectProvider(providerObj) {
  if (!providerObj) return;
  currentProvider = providerObj;
  selectedNominal = null;

  if ($("selected-provider-label")) $("selected-provider-label").textContent = providerObj.name;
  if ($("sum-provider")) $("sum-provider").textContent = providerObj.name;
  if ($("detected-badge")) $("detected-badge").classList.add("hidden");

  const provGrid = $("provider-grid");
  if (provGrid) {
    provGrid.innerHTML = catalogData[currentCategory].providers
      .map(
        (p) => `
      <div onclick="selectProviderById('${p.id}')" class="item-card ${p.id === providerObj.id ? "selected" : ""} rounded-xl p-3.5 flex flex-col justify-between relative">
        <span class="self-end text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 mb-2">${p.tag}</span>
        <div class="flex items-center gap-2.5">
          <span class="text-2xl">${p.icon}</span>
          <span class="text-xs sm:text-sm font-bold text-white leading-snug">${p.name}</span>
        </div>
      </div>
    `
      )
      .join("");
  }

  const inputContainer = $("target-inputs");
  if (inputContainer) {
    inputContainer.innerHTML = providerObj.inputs
      .map(
        (inp) => `
      <div class="${providerObj.inputs.length === 1 ? "sm:col-span-2" : ""}">
        <label for="${inp.id}" class="block text-xs font-semibold text-slate-300 mb-1.5">${inp.label}</label>
        <input type="text" id="${inp.id}" oninput="handleTargetInput(this, ${Boolean(inp.detectOperator)})" placeholder="${inp.placeholder}" class="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-sm text-white focus:outline-none focus:border-sky-500" />
      </div>
    `
      )
      .join("");
  }

  const nomGrid = $("nominal-grid");
  if (nomGrid) {
    nomGrid.innerHTML = providerObj.items
      .map(
        (item, idx) => `
      <div onclick="selectNominalItem(${idx}, this)" class="nom-card item-card rounded-xl p-3.5 flex flex-col justify-between">
        <div>
          <p class="text-xs sm:text-sm font-bold text-white">${item.name}</p>
          <p class="text-[11px] text-slate-400 mt-0.5">${item.bonus}</p>
        </div>
        <p class="text-sm font-extrabold text-sky-400 mt-3">${formatRupiah(item.price)}</p>
      </div>
    `
      )
      .join("");

    const firstNomCard = nomGrid.querySelector(".nom-card");
    if (firstNomCard) selectNominalItem(0, firstNomCard);
  }

  updateSummary();
}

function selectProviderById(id) {
  const found = catalogData[currentCategory].providers.find((p) => p.id === id);
  if (found) selectProvider(found);
}

function handleTargetInput(el, shouldDetect) {
  updateSummary();
  if (!shouldDetect) return;

  const val = el.value.replace(/\D/g, "");
  const badge = $("detected-badge");
  const sumProvider = $("sum-provider");

  if (val.length < 4) {
    if (badge) badge.classList.add("hidden");
    if (sumProvider) sumProvider.textContent = currentProvider.name;
    return;
  }

  const prefix = val.substring(0, 4);
  let op = "";
  if (/^(0811|0812|0813|0821|0822|0823|0851|0852|0853)/.test(prefix)) op = "Telkomsel / by.U";
  else if (/^(0814|0815|0816|0855|0856|0857|0858)/.test(prefix)) op = "Indosat Ooredoo";
  else if (/^(0817|0818|0819|0859|0877|0878)/.test(prefix)) op = "XL Axiata";
  else if (/^(0831|0832|0833|0838)/.test(prefix)) op = "AXIS";
  else if (/^(0895|0896|0897|0898|0899)/.test(prefix)) op = "Tri (3)";
  else if (/^(0881|0882|0883|0884|0885|0886|0887|0888|0889)/.test(prefix)) op = "Smartfren";

  if (op) {
    if (badge) {
      badge.textContent = "Terdeteksi: " + op;
      badge.classList.remove("hidden");
    }
    if (sumProvider) sumProvider.textContent = `${currentProvider.name} (${op})`;
  } else {
    if (badge) badge.classList.add("hidden");
    if (sumProvider) sumProvider.textContent = currentProvider.name;
  }
}

function selectNominalItem(idx, el) {
  document.querySelectorAll(".nom-card").forEach((c) => c.classList.remove("selected"));
  if (el) el.classList.add("selected");
  selectedNominal = currentProvider.items[idx] || null;
  updateSummary();
}

function selectPayment(name, fee, el) {
  document.querySelectorAll(".payment-item").forEach((c) => c.classList.remove("selected"));
  if (el) el.classList.add("selected");
  selectedPaymentName = name;
  paymentAdminFee = fee;
  updateSummary();
}

function checkPromo() {
  const promoInput = $("promo-input");
  const msg = $("promo-msg");
  if (!promoInput || !msg) return;

  const code = promoInput.value.trim().toUpperCase();
  msg.classList.remove("hidden", "text-emerald-400", "text-rose-400", "text-amber-400");

  if (!selectedNominal) {
    msg.textContent = "Pilih nominal terlebih dahulu.";
    msg.classList.add("text-rose-400");
    return;
  }

  if (code === "MAKINHEMAT") {
    if (selectedNominal.price >= 25000) {
      promoDiscount = 5000;
      msg.textContent = "Kode MAKINHEMAT berhasil! Hemat Rp 5.000.";
      msg.classList.add("text-emerald-400");
    } else {
      promoDiscount = 0;
      msg.textContent = "Minimal transaksi Rp 25.000 untuk kode ini.";
      msg.classList.add("text-rose-400");
    }
  } else if (code === "") {
    promoDiscount = 0;
    msg.classList.add("hidden");
  } else {
    promoDiscount = 0;
    msg.textContent = "Kode promo tidak valid atau sudah kedaluwarsa.";
    msg.classList.add("text-rose-400");
  }
  updateSummary();
}

function applyPromoQuick() {
  const promoInput = $("promo-input");
  const orderSection = $("order-section");
  if (promoInput) promoInput.value = "MAKINHEMAT";
  if (orderSection) orderSection.scrollIntoView({ behavior: "smooth" });
  checkPromo();
}

function getTargetString() {
  const t1El = $("target1");
  const t2El = $("target2");
  const t1 = t1El ? t1El.value.trim() : "";
  const t2 = t2El ? t2El.value.trim() : "";
  if (!t1 && !t2) return "-";
  return t2 ? `${t1} (${t2})` : t1;
}

function updateSummary() {
  const targetStr = getTargetString();
  if ($("sum-target")) $("sum-target").textContent = targetStr;
  if ($("sum-payment")) $("sum-payment").textContent = selectedPaymentName;

  if (!selectedNominal) {
    if ($("sum-item")) $("sum-item").textContent = "Belum dipilih";
    if ($("sum-price")) $("sum-price").textContent = "Rp 0";
    if ($("sum-admin")) $("sum-admin").textContent = "Rp 0";
    if ($("sum-total")) $("sum-total").textContent = "Rp 0";
    return;
  }

  if (promoDiscount > 0 && selectedNominal.price < 25000) {
    promoDiscount = 0;
    const msg = $("promo-msg");
    if (msg) {
      msg.textContent = "Diskon dilepas (minimal transaksi Rp 25.000).";
      msg.className = "text-[11px] mt-1.5 text-amber-400";
    }
  }

  const total = Math.max(0, selectedNominal.price + paymentAdminFee - promoDiscount);

  if ($("sum-item")) $("sum-item").textContent = selectedNominal.name;
  if ($("sum-price")) $("sum-price").textContent = formatRupiah(selectedNominal.price);
  if ($("sum-admin")) $("sum-admin").textContent = formatRupiah(paymentAdminFee);

  const discRow = $("discount-row");
  if (discRow) {
    if (promoDiscount > 0) {
      discRow.classList.remove("hidden");
      if ($("sum-discount")) $("sum-discount").textContent = "-" + formatRupiah(promoDiscount);
    } else {
      discRow.classList.add("hidden");
    }
  }

  if ($("sum-total")) $("sum-total").textContent = formatRupiah(total);
}

function processOrder() {
  const t1El = $("target1");
  const waEl = $("buyer-wa");
  const target1 = t1El ? t1El.value.trim() : "";
  const buyerWa = waEl ? waEl.value.trim() : "";

  if (!target1) {
    showToast("Mohon masukkan ID Tujuan / Nomor HP / ID Pelanggan!");
    if (t1El) t1El.focus();
    return;
  }
  if (!selectedNominal) {
    showToast("Silakan pilih nominal terlebih dahulu!");
    return;
  }
  if (!buyerWa) {
    showToast("Masukkan nomor WhatsApp Anda untuk bukti transaksi!");
    if (waEl) waEl.focus();
    return;
  }

  const invCode = "PS-" + Math.floor(100000 + Math.random() * 900000);
  const providerFull = $("sum-provider") ? $("sum-provider").textContent : currentProvider.name;
  const targetFull = getTargetString();
  const totalPay = Math.max(0, selectedNominal.price + paymentAdminFee - promoDiscount);

  if ($("inv-code")) $("inv-code").textContent = invCode;
  if ($("inv-product")) $("inv-product").textContent = `${providerFull} - ${selectedNominal.name}`;
  if ($("inv-target")) $("inv-target").textContent = targetFull;
  if ($("inv-payment")) $("inv-payment").textContent = selectedPaymentName;
  if ($("inv-total")) $("inv-total").textContent = formatRupiah(totalPay);

      const discText = promoDiscount > 0 ? `\n* Diskon Promo: -${formatRupiah(promoDiscount)}` : "";
  const adminText = paymentAdminFee > 0 ? `\n* Biaya Admin: ${formatRupiah(paymentAdminFee)}` : "";

  const waText =
    `Halo Admin *Piann Storee*! Saya mau konfirmasi pesanan dari website:\n\n` +
    `* No. Invoice: ${invCode}\n` +
    `* Layanan: ${providerFull}\n` +
    `* Item: ${selectedNominal.name}\n` +
    `* Tujuan: ${targetFull}\n` +
    `* Metode Bayar: ${selectedPaymentName}` +
    `${adminText}${discText}\n` +
    `* Total Transfer: ${formatRupiah(totalPay)}\n` +
    `* No. WA Pembeli: ${buyerWa}\n\n` +
    `Catatan: Pembayaran lunas (tidak menerima hutang/kasbon). Bukti transfer saya lampirkan di bawah ini. Mohon segera diproses ya Min, terima kasih!`;


  const waUrl = `https://wa.me/${SELLER_WHATSAPP}?text=${encodeURIComponent(waText)}`;
  if ($("wa-checkout-btn")) $("wa-checkout-btn").href = waUrl;

  recentOrders.unshift({
    code: invCode,
    item: selectedNominal.name,
    target: targetFull,
    status: "Menunggu Bayar"
  });
  renderRecentOrders();

  const payBox = $("payment-instruction-box");
  if (payBox) {
    if (selectedPaymentName.includes("QRIS")) {
      payBox.innerHTML = `
        <p class="text-xs font-bold text-sky-400 mb-2">SCAN QRIS PIANN STOREE</p>
        <div style="background:#fff; padding:8px; border-radius:12px; display:inline-block; margin:0 auto;">
          <img src="${PAYMENT_ACCOUNTS.qrisImage}" alt="QRIS Piann Storee" style="width:170px; height:170px; object-fit:contain;" onerror="this.outerHTML='<div style=\\'padding:12px; font-size:11px; color:#0f172a; font-weight:700;\\'>Foto ${PAYMENT_ACCOUNTS.qrisImage} belum ada di folder</div>'" />
        </div>
        <p class="text-[11px] text-slate-400 mt-1.5">NMID: ${PAYMENT_ACCOUNTS.qrisNmid}</p>
        <p class="text-[11px] text-amber-400 mt-1">Transfer tepat sebesar <b>${formatRupiah(totalPay)}</b></p>
      `;
        } else if (selectedPaymentName.includes("Bank")) {
      payBox.innerHTML = `
        <p class="text-xs font-bold text-sky-400 mb-2">PILIH REKENING TUJUAN TRANSFER</p>
        <div class="space-y-2 text-left">
          ${PAYMENT_ACCOUNTS.banks.map(b => `
            <div style="background:rgba(15,23,42,0.9); border:1px solid #334155; border-radius:10px; padding:8px 10px; display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div>
                <p class="text-xs font-bold text-sky-400">${b.name}</p>
                <p class="text-sm font-mono font-extrabold text-white">${b.number}</p>
                <p class="text-[10px] text-slate-400">${b.holder}</p>
              </div>
              <button type="button" onclick="copyAccountNumber('${b.number}')" style="padding:5px 10px; border-radius:8px; background:rgba(14,165,233,0.2); color:#38BDF8; border:1px solid rgba(56,189,248,0.4); font-size:11px; font-weight:700; flex-shrink:0;">
                📋 Salin
              </button>
            </div>
          `).join("")}
        </div>
      `;
    } else if (selectedPaymentName.includes("E-Wallet")) {

      payBox.innerHTML = `
        <p class="text-xs font-bold text-sky-400 mb-1">${PAYMENT_ACCOUNTS.ewallet.title}</p>
        <p class="text-lg font-mono font-extrabold text-white my-1">${PAYMENT_ACCOUNTS.ewallet.number}</p>
        <p class="text-xs text-slate-400 mb-2">${PAYMENT_ACCOUNTS.ewallet.holder}</p>
        <button type="button" onclick="copyAccountNumber('${PAYMENT_ACCOUNTS.ewallet.number}')" style="padding:6px 12px; border-radius:8px; background:rgba(14,165,233,0.2); color:#38BDF8; border:1px solid rgba(56,189,248,0.4); font-size:12px; font-weight:700;">
          📋 Salin Nomor E-Wallet
        </button>
      `;
    } else {
      payBox.innerHTML = `
        <p class="text-xs font-bold text-sky-400 mb-1">${PAYMENT_ACCOUNTS.retail.title}</p>
        <p class="text-sm font-bold text-white my-1">${PAYMENT_ACCOUNTS.retail.number}</p>
        <p class="text-[11px] text-slate-400">${PAYMENT_ACCOUNTS.retail.holder}</p>
      `;
    }
  }

  if ($("invoice-modal")) $("invoice-modal").classList.remove("hidden");
}

function renderRecentOrders() {
  const list = $("recent-orders-list");
  if (!list) return;

  list.innerHTML = recentOrders
    .slice(0, 4)
    .map(
      (o) => `
    <div class="flex items-center justify-between py-1.5 border-b border-slate-800/70 last:border-0">
      <div>
        <p class="font-semibold text-slate-200">${o.item}</p>
        <p class="text-[10px] text-slate-400 font-mono">${o.code} • ${o.target}</p>
      </div>
      <span class="px-2 py-0.5 rounded text-[10px] font-bold ${o.status === "Sukses" ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"}">
        ${o.status}
      </span>
    </div>
  `
    )
    .join("");
}

function openTrackModal() {
  if ($("track-modal")) $("track-modal").classList.remove("hidden");
  if ($("track-result")) $("track-result").classList.add("hidden");
}

function closeModal(id) {
  const modal = $(id);
  if (modal) modal.classList.add("hidden");
}

function searchOrder() {
  const trackInput = $("track-input");
  const resBox = $("track-result");
  if (!trackInput || !resBox) return;

  const query = trackInput.value.trim().toUpperCase();
  resBox.classList.remove("hidden");

  const found = recentOrders.find((o) => o.code === query);
  if (found) {
    resBox.innerHTML = `
      <div class="flex justify-between"><span class="text-slate-400">Invoice:</span><span class="font-mono font-bold text-sky-400">${found.code}</span></div>
      <div class="flex justify-between"><span class="text-slate-400">Item:</span><span class="text-white font-semibold">${found.item}</span></div>
      <div class="flex justify-between"><span class="text-slate-400">Tujuan:</span><span class="text-white font-mono">${found.target}</span></div>
      <div class="flex justify-between"><span class="text-slate-400">Status:</span><span class="text-emerald-400 font-bold">${found.status}</span></div>
    `;
  } else {
    resBox.innerHTML = `<p class="text-rose-400">Nomor invoice <b>${query || "-"}</b> tidak ditemukan. Pastikan format sesuai (contoh: PS-892041).</p>`;
  }
}

function startCountdown() {
  const countdownEl = $("countdown");
  if (!countdownEl) return;

  // Target 1 minggu dari hari ini (19 Desember 2026)
  const targetPromo = new Date("December 20, 2026 23:59:59").getTime();

  function updateTimer() {
    const sekarang = new Date().getTime();
    const selisih = targetPromo - sekarang;

    if (selisih <= 0) {
      countdownEl.textContent = "PROMO BERAKHIR";
      return;
    }

    const hari = Math.floor(selisih / (1000 * 60 * 60 * 24));
    const jam = Math.floor((selisih % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const menit = Math.floor((selisih % (1000 * 60 * 60)) / (1000 * 60));
    const detik = Math.floor((selisih % (1000 * 60)) / 1000);

    const h = String(hari).padStart(2, "0");
    const j = String(jam).padStart(2, "0");
    const m = String(menit).padStart(2, "0");
    const d = String(detik).padStart(2, "0");

    countdownEl.textContent = `${h} Hari ${j}:${m}:${d}`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}


window.switchCategory = switchCategory;
window.selectProviderById = selectProviderById;
window.handleTargetInput = handleTargetInput;
window.selectNominalItem = selectNominalItem;
window.selectPayment = selectPayment;
window.checkPromo = checkPromo;
window.applyPromoQuick = applyPromoQuick;
window.processOrder = processOrder;
window.openTrackModal = openTrackModal;
window.closeModal = closeModal;
window.searchOrder = searchOrder;
window.copyAccountNumber = copyAccountNumber;
// Efek Liquid Ripple pada semua elemen yang bisa diklik
document.addEventListener("pointerdown", function (e) {
  const target = e.target.closest("button, a, .item-card, .cat-tab, details summary");
  if (!target) return;

  const rect = target.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");

  ripple.className = "liquid-ripple";
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
  ripple.style.top = (e.clientY - rect.top - size / 2) + "px";

  target.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
});

document.addEventListener("DOMContentLoaded", () => {
  switchCategory("game");
  renderRecentOrders();
  startCountdown();
});

async function testBayarSukses() {
  const teksModal = document.body.innerText || "";
  const orderId = (teksModal.match(/PS-\d+/) || ["PS-TEST01"])[0];
  const lines = teksModal.split("\n").map(s => s.trim()).filter(Boolean);

  const getValueAfter = (label) => {
    const idx = lines.findIndex(line => line.toLowerCase() === label.toLowerCase());
    return (idx !== -1 && lines[idx + 1]) ? lines[idx + 1] : "-";
  };

  const produk = getValueAfter("Produk");
  const tujuan = getValueAfter("Tujuan");
  const metode = getValueAfter("Metode Bayar");
  const total = getValueAfter("Total Transfer");

  // Ambil nomor HP pembeli yang diinput
  const inputTarget = document.querySelector("#targetInput, input[type='tel'], input[placeholder*='08'], input[placeholder*='Nomor']");
  const nomorDariInput = inputTarget ? inputTarget.value.replace(/\D/g, "") : "";
  const nomorDariTeks = (tujuan.replace(/\D/g, "").match(/08\d{7,12}/) || teksModal.match(/08\d{8,12}/) || [""])[0];
  const rawNomor = nomorDariInput || nomorDariTeks;

  if (!rawNomor || rawNomor.length < 9) {
    alert("Nomor HP tujuan tidak valid!");
    return;
  }

  const nomorWA = rawNomor.startsWith("0") ? "62" + rawNomor.slice(1) : rawNomor;

  const pesanStruk =
`*[TESTING] STRUK TRANSAKSI PIANN STOREE*
================================
*No. Invoice:* ${orderId}
*Produk:* ${produk}
*Tujuan:* ${rawNomor}
*Metode Bayar:* ${metode}
*Total Transfer:* ${total}
*Status:* PEMBAYARAN BERHASIL ✅
================================
Terima kasih telah bertransaksi di Piann Storee!`;

  try {
    const response = await fetch("/.netlify/functions/kirim-struk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: nomorWA,
        message: pesanStruk
      })
    });

    const hasil = await response.json();
    if (hasil.status) {
      alert(`Berhasil! Struk otomatis langsung terkirim ke WA ${rawNomor}`);
    } else {
      alert("Gagal kirim WA: " + (hasil.reason || "Cek pengaturan token di Netlify"));
    }
  } catch (error) {
    alert("Gagal menghubungi server Netlify Functions.");
    console.error(error);
  }
}

window.testBayarSukses = testBayarSukses;

window.addEventListener("load", function () {
  const preloader = document.getElementById("piann-preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("selesai");
    }, 600);
  }
});
