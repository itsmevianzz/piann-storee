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
    number: "089669443640",
    holder: "A/N Oktavian"
  },
  retail: {
    title: "Cash / Tunai (Bayar di Rumah)",
    number: "Siapkan Uang Pas",
    holder: "Klik tombol konfirmasi WA di bawah lalu bayar tunai langsung"
  }
};

// Database Produk & Harga (Modal Bisa Topup + Untung Rp 3.000)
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
          { name: "5 Diamonds", bonus: "Proses Instan", price: 4995 },
          { name: "12 Diamonds", bonus: "11 + 1 Bonus", price: 7192 },
          { name: "14 Diamonds", bonus: "Proses Instan", price: 8280 },
          { name: "19 Diamonds", bonus: "Proses Instan", price: 9565 },
          { name: "28 Diamonds", bonus: "Proses Instan", price: 12865 },
          { name: "30 Diamonds", bonus: "Proses Instan", price: 13565 },
          { name: "36 Diamonds", bonus: "Proses Instan", price: 16865 },
          { name: "44 Diamonds", bonus: "Proses Instan", price: 17865 },
          { name: "59 Diamonds", bonus: "Proses Instan", price: 22365 },
          { name: "74 Diamonds", bonus: "Proses Instan", price: 25465 },
          { name: "86 Diamonds", bonus: "Proses Instan", price: 30365 },
          { name: "100 Diamonds", bonus: "Proses Instan", price: 32595 },
          { name: "112 Diamonds", bonus: "Proses Instan", price: 38465 },
          { name: "140 Diamonds", bonus: "Proses Instan", price: 45265 },
          { name: "150 Diamonds", bonus: "135 + 15 Bonus", price: 48365 },
          { name: "170 Diamonds", bonus: "Proses Instan", price: 52865 },
          { name: "185 Diamonds", bonus: "Proses Instan", price: 57365 },
          { name: "222 Diamonds", bonus: "Proses Instan", price: 68365 },
          { name: "240 Diamonds", bonus: "Proses Instan", price: 72365 },
          { name: "257 Diamonds", bonus: "Proses Instan", price: 77465 },
          { name: "284 Diamonds", bonus: "Proses Instan", price: 86365 },
          { name: "296 Diamonds", bonus: "Proses Instan", price: 88465 },
          { name: "355 Diamonds", bonus: "Proses Instan", price: 105595 },
          { name: "370 Diamonds", bonus: "Proses Instan", price: 111930 },
          { name: "408 Diamonds", bonus: "Proses Instan", price: 121595 },
          { name: "429 Diamonds", bonus: "Proses Instan", price: 128595 },
          { name: "514 Diamonds", bonus: "Proses Instan", price: 153365 }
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
          { name: "5 Diamonds", bonus: "Proses 1 Menit", price: 4135 },
          { name: "10 Diamonds", bonus: "Proses 1 Menit", price: 4924 },
          { name: "12 Diamonds", bonus: "Proses 1 Menit", price: 5395 },
          { name: "15 Diamonds", bonus: "Proses 1 Menit", price: 5930 },
          { name: "20 Diamonds", bonus: "Proses 1 Menit", price: 6978 },
          { name: "25 Diamonds", bonus: "Proses 1 Menit", price: 7780 },
          { name: "30 Diamonds", bonus: "Proses 1 Menit", price: 8832 },
          { name: "40 Diamonds", bonus: "Proses 1 Menit", price: 9885 },
          { name: "50 Diamonds", bonus: "Proses 1 Menit", price: 9930 },
          { name: "55 Diamonds", bonus: "Proses 1 Menit", price: 10775 },
          { name: "60 Diamonds", bonus: "Proses 1 Menit", price: 11378 },
          { name: "70 Diamonds", bonus: "Proses 1 Menit", price: 11765 },
          { name: "75 Diamonds", bonus: "Proses 1 Menit", price: 13275 },
          { name: "80 Diamonds", bonus: "Proses 1 Menit", price: 13595 },
          { name: "90 Diamonds", bonus: "Proses 1 Menit", price: 15265 },
          { name: "100 Diamonds", bonus: "Proses 1 Menit", price: 15965 },
          { name: "120 Diamonds", bonus: "Proses 1 Menit", price: 18906 },
          { name: "140 Diamonds", bonus: "Proses 1 Menit", price: 20295 },
          { name: "150 Diamonds", bonus: "Proses 1 Menit", price: 21979 },
          { name: "160 Diamonds", bonus: "Proses 1 Menit", price: 23930 },
          { name: "190 Diamonds", bonus: "Proses 1 Menit", price: 27365 },
          { name: "200 Diamonds", bonus: "Proses 1 Menit", price: 28380 },
          { name: "210 Diamonds", bonus: "Proses 1 Menit", price: 28865 },
          { name: "250 Diamonds", bonus: "Proses 1 Menit", price: 34930 },
          { name: "280 Diamonds", bonus: "Proses 1 Menit", price: 38275 },
          { name: "355 Diamonds", bonus: "Proses 1 Menit", price: 45265 },
          { name: "375 Diamonds", bonus: "Proses 1 Menit", price: 49930 },
          { name: "400 Diamonds", bonus: "Proses 1 Menit", price: 53565 },
          { name: "405 Diamonds", bonus: "Proses 1 Menit", price: 53965 },
          { name: "425 Diamonds", bonus: "Proses 1 Menit", price: 56265 },
          { name: "475 Diamonds", bonus: "Proses 1 Menit", price: 61365 },
          { name: "500 Diamonds", bonus: "Proses 1 Menit", price: 64865 },
          { name: "545 Diamonds", bonus: "Proses 1 Menit", price: 71365 },
          { name: "565 Diamonds", bonus: "Proses 1 Menit", price: 72965 },
          { name: "600 Diamonds", bonus: "Proses 1 Menit", price: 77365 },
          { name: "635 Diamonds", bonus: "Proses 1 Menit", price: 82565 },
          { name: "720 Diamonds", bonus: "Proses 1 Menit", price: 87595 },
          { name: "770 Diamonds", bonus: "Proses 1 Menit", price: 97365 },
          { name: "790 Diamonds", bonus: "Proses 1 Menit", price: 99565 },
          { name: "860 Diamonds", bonus: "Proses 1 Menit", price: 113865 }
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
          { name: "60 UC", bonus: "Region Indo", price: 20275 },
          { name: "120 UC", bonus: "Region Indo", price: 37275 },
          { name: "180 UC", bonus: "Region Indo", price: 53595 },
          { name: "240 UC", bonus: "Region Indo", price: 70565 },
          { name: "325 UC", bonus: "300 + 25 UC Indo", price: 87865 },
          { name: "385 UC", bonus: "360 + 25 UC Indo", price: 104465 },
          { name: "505 UC", bonus: "480 + 25 UC Indo", price: 139365 },
          { name: "565 UC", bonus: "540 + 25 UC Indo", price: 155255 },
          { name: "660 UC", bonus: "600 + 60 UC Indo", price: 172073 },
          { name: "720 UC", bonus: "660 + 60 UC Indo", price: 189465 },
          { name: "1800 UC", bonus: "1500 + 300 UC Indo", price: 422365 },
          { name: "3120 UC", bonus: "2700 + 420 UC Indo", price: 755465 }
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
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 081234567890", detectOperator: true }
        ],
        items: [
          { name: "Pulsa Telkomsel 2.000", bonus: "Pulsa Reguler", price: 6445 },
          { name: "Pulsa Telkomsel 3.000", bonus: "Pulsa Reguler", price: 7445 },
          { name: "Pulsa Telkomsel 4.000", bonus: "Pulsa Reguler", price: 7995 },
          { name: "Pulsa Telkomsel 5.000", bonus: "Pulsa Reguler", price: 8445 },
          { name: "Pulsa Telkomsel 10.000", bonus: "Pulsa Reguler", price: 13345 },
          { name: "Pulsa Telkomsel 12.000", bonus: "Pulsa Reguler", price: 15990 },
          { name: "Pulsa Telkomsel 15.000", bonus: "Pulsa Reguler", price: 17935 },
          { name: "Pulsa Telkomsel 20.000", bonus: "Pulsa Reguler", price: 22995 },
          { name: "Pulsa Telkomsel 25.000", bonus: "Pulsa Reguler", price: 27795 },
          { name: "Pulsa Telkomsel 30.000", bonus: "Pulsa Reguler", price: 32645 },
          { name: "Pulsa Telkomsel 35.000", bonus: "Pulsa Reguler", price: 37930 },
          { name: "Pulsa Telkomsel 40.000", bonus: "Pulsa Reguler", price: 42345 },
          { name: "Pulsa Telkomsel 45.000", bonus: "Pulsa Reguler", price: 47665 },
          { name: "Pulsa Telkomsel 50.000", bonus: "Pulsa Reguler", price: 52435 },
          { name: "Pulsa Telkomsel 55.000", bonus: "Pulsa Reguler", price: 57445 },
          { name: "Pulsa Telkomsel 60.000", bonus: "Pulsa Reguler", price: 62335 },
          { name: "Pulsa Telkomsel 65.000", bonus: "Pulsa Reguler", price: 67295 },
          { name: "Pulsa Telkomsel 70.000", bonus: "Pulsa Reguler", price: 72195 },
          { name: "Pulsa Telkomsel 75.000", bonus: "Pulsa Reguler", price: 76295 },
          { name: "Pulsa Telkomsel 80.000", bonus: "Pulsa Reguler", price: 81995 },
          { name: "Pulsa Telkomsel 85.000", bonus: "Pulsa Reguler", price: 86995 },
          { name: "Pulsa Telkomsel 90.000", bonus: "Pulsa Reguler", price: 91965 },
          { name: "Pulsa Telkomsel 95.000", bonus: "Pulsa Reguler", price: 96765 },
          { name: "Pulsa Telkomsel 100.000", bonus: "Pulsa Reguler", price: 100595 },
          { name: "Pulsa Telkomsel 105.000", bonus: "Pulsa Reguler", price: 108385 },
          { name: "Pulsa Telkomsel 110.000", bonus: "Pulsa Reguler", price: 113200 },
          { name: "Pulsa Telkomsel 115.000", bonus: "Pulsa Reguler", price: 118095 },
          { name: "Pulsa Telkomsel 120.000", bonus: "Pulsa Reguler", price: 122965 },
          { name: "Pulsa Telkomsel 125.000", bonus: "Pulsa Reguler", price: 127860 }
        ]
      },
      {
        id: "indosat",
        name: "Indosat",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 085712345678", detectOperator: true }
        ],
        items: [
          { name: "Pulsa Indosat 5.000", bonus: "Pulsa Reguler", price: 9795 },
          { name: "Pulsa Indosat 10.000", bonus: "Pulsa Reguler", price: 14695 },
          { name: "Pulsa Indosat 12.000", bonus: "Pulsa Reguler", price: 15995 },
          { name: "Pulsa Indosat 15.000", bonus: "Pulsa Reguler", price: 18830 },
          { name: "Pulsa Indosat 20.000", bonus: "Pulsa Reguler", price: 23730 },
          { name: "Pulsa Indosat 25.000", bonus: "Pulsa Reguler", price: 28380 },
          { name: "Pulsa Indosat 30.000", bonus: "Pulsa Reguler", price: 33485 },
          { name: "Pulsa Indosat 35.000", bonus: "Pulsa Reguler", price: 38745 },
          { name: "Pulsa Indosat 40.000", bonus: "Pulsa Reguler", price: 42785 },
          { name: "Pulsa Indosat 45.000", bonus: "Pulsa Reguler", price: 48095 },
          { name: "Pulsa Indosat 50.000", bonus: "Pulsa Reguler", price: 51995 },
          { name: "Pulsa Indosat 55.000", bonus: "Pulsa Reguler", price: 57923 },
          { name: "Pulsa Indosat 60.000", bonus: "Pulsa Reguler", price: 61680 },
          { name: "Pulsa Indosat 65.000", bonus: "Pulsa Reguler", price: 67763 },
          { name: "Pulsa Indosat 70.000", bonus: "Pulsa Reguler", price: 71365 },
          { name: "Pulsa Indosat 80.000", bonus: "Pulsa Reguler", price: 80995 },
          { name: "Pulsa Indosat 85.000", bonus: "Pulsa Reguler", price: 87595 },
          { name: "Pulsa Indosat 90.000", bonus: "Pulsa Reguler", price: 92365 },
          { name: "Pulsa Indosat 100.000", bonus: "Pulsa Reguler", price: 98965 },
          { name: "Pulsa Indosat 105.000", bonus: "Pulsa Reguler", price: 107930 },
          { name: "Freedom Mini 2GB / 1 Hari", bonus: "Paket Data", price: 11925 },
          { name: "Freedom Mini 5GB / 1 Hari", bonus: "Paket Data", price: 11995 },
          { name: "Freedom Mini 7GB / 1 Hari", bonus: "Paket Data", price: 12275 },
          { name: "Freedom Mini 5GB / 2 Hari", bonus: "Paket Data", price: 15995 },
          { name: "Freedom Mini 9GB / 2 Hari", bonus: "Paket Data", price: 16595 },
          { name: "Freedom Mini 3GB / 3 Hari", bonus: "Paket Data", price: 17365 },
          { name: "Freedom Mini 4GB / 3 Hari", bonus: "Paket Data", price: 17595 },
          { name: "Freedom Mini 10GB / 3 Hari", bonus: "Paket Data", price: 18965 },
          { name: "Freedom Mini 2,5GB / 5 Hari", bonus: "Paket Data", price: 18765 },
          { name: "Freedom Mini 6GB / 5 Hari", bonus: "Paket Data", price: 19595 },
          { name: "Freedom Mini 8GB / 5 Hari", bonus: "Paket Data", price: 21595 },
          { name: "Freedom Mini 10GB / 5 Hari", bonus: "Paket Data", price: 23565 },
          { name: "Freedom Spesial 30GB / 30 Hari", bonus: "1GB / Hari", price: 56765 },
          { name: "Freedom Spesial 60GB / 30 Hari", bonus: "2GB / Hari", price: 91765 },
          { name: "Freedom Spesial 90GB / 30 Hari", bonus: "3GB / Hari", price: 132930 },
          { name: "Indosat SATSPAM+ 20GB / 3 Hari", bonus: "Paket Data", price: 22995 },
          { name: "Indosat SATSPAM+ 30GB / 5 Hari", bonus: "Paket Data", price: 36930 },
          { name: "Indosat SATSPAM+ 75GB / 7 Hari", bonus: "Paket Data", price: 49865 },
          { name: "Indosat SATSPAM+ 150GB / 28 Hari", bonus: "Paket Data", price: 138930 }
        ]
      },
      {
        id: "xl",
        name: "XL",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 081712345678", detectOperator: true }
        ],
        items: [
          { name: "Pulsa XL 5.000", bonus: "Pulsa Reguler", price: 9045 },
          { name: "Pulsa XL 10.000", bonus: "Pulsa Reguler", price: 14045 },
          { name: "Pulsa XL 15.000", bonus: "Pulsa Reguler", price: 18165 },
          { name: "Pulsa XL 25.000", bonus: "Pulsa Reguler", price: 28195 },
          { name: "Pulsa XL 30.000", bonus: "Pulsa Reguler", price: 33195 },
          { name: "Pulsa XL 40.000", bonus: "Pulsa Reguler", price: 43195 },
          { name: "Pulsa XL 50.000", bonus: "Pulsa Reguler", price: 53195 },
          { name: "Pulsa XL 60.000", bonus: "Pulsa Reguler", price: 63210 },
          { name: "Pulsa XL 70.000", bonus: "Pulsa Reguler", price: 73210 },
          { name: "Pulsa XL 80.000", bonus: "Pulsa Reguler", price: 83230 },
          { name: "Pulsa XL 90.000", bonus: "Pulsa Reguler", price: 93230 },
          { name: "Pulsa XL 100.000", bonus: "Pulsa Reguler", price: 102945 },
          { name: "Pulsa XL 150.000", bonus: "Pulsa Reguler", price: 153295 },
          { name: "Pulsa XL 200.000", bonus: "Pulsa Reguler", price: 202995 },
          { name: "Pulsa XL 300.000", bonus: "Pulsa Reguler", price: 302895 },
          { name: "Flex Mini 3GB / 1 Hari", bonus: "Kuota 24 Jam", price: 10965 },
          { name: "Flex Mini 10GB / 1 Hari", bonus: "Kuota 24 Jam", price: 13295 },
          { name: "Flex Mini 12GB / 1 Hari", bonus: "Kuota 24 Jam", price: 13465 },
          { name: "Flex Mini 6GB / 2 Hari", bonus: "Kuota 24 Jam", price: 14280 },
          { name: "Flex Mini 12GB / 2 Hari", bonus: "Kuota 24 Jam", price: 16930 },
          { name: "Flex Mini 4GB / 3 Hari", bonus: "Kuota 24 Jam", price: 15995 },
          { name: "Flex Mini 6GB / 3 Hari", bonus: "Kuota 24 Jam", price: 16595 },
          { name: "Flex Mini 10GB / 3 Hari", bonus: "Kuota 24 Jam", price: 17865 },
          { name: "Flex Mini 20GB / 3 Hari", bonus: "Kuota 24 Jam", price: 23795 },
          { name: "Flex Mini 30GB / 3 Hari", bonus: "Kuota 24 Jam", price: 27965 },
          { name: "Flex Mini 4GB / 5 Hari", bonus: "Kuota 24 Jam", price: 18355 },
          { name: "Flex Mini 7GB / 5 Hari", bonus: "Kuota 24 Jam", price: 18465 },
          { name: "Flex Mini 8GB / 5 Hari", bonus: "Kuota 24 Jam", price: 21930 },
          { name: "Flex Mini 10GB / 5 Hari", bonus: "Kuota 24 Jam", price: 21965 },
          { name: "Flex Mini 60GB / 5 Hari", bonus: "Kuota 24 Jam", price: 39865 },
          { name: "Flex Mini 4GB / 7 Hari", bonus: "Kuota 24 Jam", price: 20195 },
          { name: "Flex Mini 6GB / 7 Hari", bonus: "Kuota 24 Jam", price: 21930 },
          { name: "Flex Mini 10GB / 7 Hari", bonus: "Kuota 24 Jam", price: 26995 },
          { name: "Flex Mini 20GB / 7 Hari", bonus: "Kuota 24 Jam", price: 32365 },
          { name: "Flex Mini 40GB / 7 Hari", bonus: "Kuota 24 Jam", price: 41565 },
          { name: "Flex Mini 75GB / 7 Hari", bonus: "Kuota 24 Jam", price: 51565 },
          { name: "Flex Mini 7GB / 10 Hari", bonus: "Kuota 24 Jam", price: 24365 },
          { name: "Flex Mini 9GB / 10 Hari", bonus: "Kuota 24 Jam", price: 30365 },
          { name: "Flex Mini 125GB / 10 Hari", bonus: "Kuota 24 Jam", price: 74795 },
          { name: "Flex Mini 3GB / 14 Hari", bonus: "Kuota 24 Jam", price: 22565 },
          { name: "Flex Mini 6GB / 14 Hari", bonus: "Kuota 24 Jam", price: 27365 },
          { name: "Flex Mini 8GB / 14 Hari", bonus: "Kuota 24 Jam", price: 31275 },
          { name: "Flex Mini 15GB / 14 Hari", bonus: "Kuota 24 Jam", price: 40365 },
          { name: "Flex Mini 27GB / 14 Hari", bonus: "Kuota 24 Jam", price: 49765 },
          { name: "Flex Mini 60GB / 14 Hari", bonus: "Kuota 24 Jam", price: 74595 },
          { name: "Flex Mini 150GB / 14 Hari", bonus: "Kuota 24 Jam", price: 98865 },
          { name: "XL Data Blue 5GB / 2 Hari", bonus: "Paket Data", price: 15265 },
          { name: "Xtra Combo Flex S / 28 Hari", bonus: "Kuota Utama", price: 35495 },
          { name: "Xtra Combo Flex S+ / 28 Hari", bonus: "Kuota Utama", price: 39450 },
          { name: "FlexMAX 7GB / 28 Hari", bonus: "Kuota 24 Jam", price: 37275 },
          { name: "FlexMAX 10GB / 28 Hari", bonus: "Kuota 24 Jam", price: 44580 },
          { name: "FlexMAX 15GB / 28 Hari", bonus: "Kuota 24 Jam", price: 49965 },
          { name: "FlexMAX 22GB / 28 Hari", bonus: "Kuota 24 Jam", price: 59965 },
          { name: "FlexMAX 28GB / 28 Hari", bonus: "Kuota 24 Jam", price: 69930 },
          { name: "FlexMAX 36GB / 28 Hari", bonus: "Kuota 24 Jam", price: 78930 },
          { name: "FlexMAX 46GB / 28 Hari", bonus: "Kuota 24 Jam", price: 87765 },
          { name: "XL Data Akrab S", bonus: "Paket Akrab", price: 64865 }
        ]
      },
      {
        id: "axis",
        name: "Axis",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 083812345678", detectOperator: true }
        ],
        items: [
          { name: "Pulsa Axis 5.000", bonus: "Pulsa Reguler", price: 9045 },
          { name: "Pulsa Axis 10.000", bonus: "Pulsa Reguler", price: 14045 },
          { name: "Pulsa Axis 15.000", bonus: "Pulsa Reguler", price: 18165 },
          { name: "Pulsa Axis 25.000", bonus: "Pulsa Reguler", price: 28195 },
          { name: "Pulsa Axis 30.000", bonus: "Pulsa Reguler", price: 33195 },
          { name: "Pulsa Axis 40.000", bonus: "Pulsa Reguler", price: 43195 },
          { name: "Pulsa Axis 50.000", bonus: "Pulsa Reguler", price: 53195 },
          { name: "Pulsa Axis 60.000", bonus: "Pulsa Reguler", price: 63210 },
          { name: "Pulsa Axis 70.000", bonus: "Pulsa Reguler", price: 73230 },
          { name: "Pulsa Axis 80.000", bonus: "Pulsa Reguler", price: 83230 },
          { name: "Pulsa Axis 90.000", bonus: "Pulsa Reguler", price: 93230 },
          { name: "Pulsa Axis 100.000", bonus: "Pulsa Reguler", price: 102995 },
          { name: "AXIS AIGO Bronet 5GB / 28 Hari", bonus: "Kuota 24 Jam", price: 34825 },
          { name: "AXIS AIGO Bronet 6GB / 28 Hari", bonus: "Kuota 24 Jam", price: 37595 },
          { name: "AXIS AIGO Bronet 8GB / 28 Hari", bonus: "Kuota 24 Jam", price: 41995 },
          { name: "AXIS AIGO Bronet 10GB / 28 Hari", bonus: "Kuota 24 Jam", price: 45275 },
          { name: "AXIS AIGO Bronet 14GB / 28 Hari", bonus: "Kuota 24 Jam", price: 49795 },
          { name: "AXIS AIGO Bronet 20GB / 28 Hari", bonus: "Kuota 24 Jam", price: 54565 },
          { name: "AXIS AIGO Bronet 35GB / 28 Hari", bonus: "Kuota 24 Jam", price: 83105 },
          { name: "AXIS Bronet (5G) 30GB / 3 Hari", bonus: "Kuota 24 Jam", price: 29275 },
          { name: "AXIS Bronet (5G) 23GB / 7 Hari", bonus: "Kuota 24 Jam", price: 39275 },
          { name: "AXIS Bronet (5G) 50GB / 5 Hari", bonus: "Kuota 24 Jam", price: 44930 },
          { name: "AXIS Bronet (5G) 65GB / 28 Hari", bonus: "Kuota 24 Jam", price: 107365 },
          { name: "AXIS Bronet (5G) 150GB / 28 Hari", bonus: "Kuota 24 Jam", price: 154930 }
        ]
      },
      {
        id: "tri",
        name: "Tri",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 089612345678", detectOperator: true }
        ],
        items: [
          { name: "Pulsa Three 5.000", bonus: "Pulsa Reguler", price: 8335 },
          { name: "Pulsa Three 10.000", bonus: "Pulsa Reguler", price: 13365 },
          { name: "Pulsa Three 12.000", bonus: "Pulsa Reguler", price: 16535 },
          { name: "Pulsa Three 15.000", bonus: "Pulsa Reguler", price: 17845 },
          { name: "Pulsa Three 20.000", bonus: "Pulsa Reguler", price: 22895 },
          { name: "Pulsa Three 25.000", bonus: "Pulsa Reguler", price: 27845 },
          { name: "Pulsa Three 30.000", bonus: "Pulsa Reguler", price: 32445 },
          { name: "Pulsa Three 35.000", bonus: "Pulsa Reguler", price: 37595 },
          { name: "Pulsa Three 40.000", bonus: "Pulsa Reguler", price: 42395 },
          { name: "Pulsa Three 50.000", bonus: "Pulsa Reguler", price: 52595 },
          { name: "Pulsa Three 60.000", bonus: "Pulsa Reguler", price: 61695 },
          { name: "Pulsa Three 70.000", bonus: "Pulsa Reguler", price: 71365 },
          { name: "Pulsa Three 75.000", bonus: "Pulsa Reguler", price: 76365 },
          { name: "Pulsa Three 80.000", bonus: "Pulsa Reguler", price: 81365 },
          { name: "Pulsa Three 90.000", bonus: "Pulsa Reguler", price: 91304 },
          { name: "Pulsa Three 100.000", bonus: "Pulsa Reguler", price: 98595 },
          { name: "Pulsa Three 125.000", bonus: "Pulsa Reguler", price: 121965 },
          { name: "Pulsa Three 150.000", bonus: "Pulsa Reguler", price: 145673 }
        ]
      },
      {
        id: "smartfren",
        name: "Smartfren",
        icon: "📱",
        tag: "Pulsa & Data",
        inputs: [
          { id: "target1", label: "Nomor Handphone", placeholder: "Contoh: 088112345678", detectOperator: true }
        ],
        items: [
          { name: "Pulsa Rp 5.000", bonus: "Masa Aktif +7 Hari", price: 7500 },
          { name: "Pulsa Rp 10.000", bonus: "Masa Aktif +15 Hari", price: 12500 },
          { name: "Pulsa Rp 25.000", bonus: "Masa Aktif +30 Hari", price: 27500 },
          { name: "Pulsa Rp 50.000", bonus: "Masa Aktif +45 Hari", price: 52500 }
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
          { name: "Saldo DANA Rp 5.000", bonus: "Masuk Instan", price: 8465 },
          { name: "Saldo DANA Rp 6.000", bonus: "Masuk Instan", price: 9465 },
          { name: "Saldo DANA Rp 10.000", bonus: "Masuk Instan", price: 13465 },
          { name: "Saldo DANA Rp 11.000", bonus: "Masuk Instan", price: 14465 },
          { name: "Saldo DANA Rp 12.000", bonus: "Masuk Instan", price: 15465 },
          { name: "Saldo DANA Rp 13.000", bonus: "Masuk Instan", price: 16465 },
          { name: "Saldo DANA Rp 14.000", bonus: "Masuk Instan", price: 17465 },
          { name: "Saldo DANA Rp 15.000", bonus: "Masuk Instan", price: 18465 },
          { name: "Saldo DANA Rp 16.000", bonus: "Masuk Instan", price: 19465 },
          { name: "Saldo DANA Rp 17.000", bonus: "Masuk Instan", price: 20465 },
          { name: "Saldo DANA Rp 18.000", bonus: "Masuk Instan", price: 21465 },
          { name: "Saldo DANA Rp 19.000", bonus: "Masuk Instan", price: 22465 },
          { name: "Saldo DANA Rp 20.000", bonus: "Masuk Instan", price: 23465 },
          { name: "Saldo DANA Rp 22.000", bonus: "Masuk Instan", price: 25465 },
          { name: "Saldo DANA Rp 25.000", bonus: "Masuk Instan", price: 28465 },
          { name: "Saldo DANA Rp 30.000", bonus: "Masuk Instan", price: 33465 },
          { name: "Saldo DANA Rp 35.000", bonus: "Masuk Instan", price: 38465 },
          { name: "Saldo DANA Rp 40.000", bonus: "Masuk Instan", price: 43465 },
          { name: "Saldo DANA Rp 42.000", bonus: "Masuk Instan", price: 45465 },
          { name: "Saldo DANA Rp 45.000", bonus: "Masuk Instan", price: 48465 },
          { name: "Saldo DANA Rp 50.000", bonus: "Masuk Instan", price: 53465 },
          { name: "Saldo DANA Rp 55.000", bonus: "Masuk Instan", price: 58465 },
          { name: "Saldo DANA Rp 60.000", bonus: "Masuk Instan", price: 63465 },
          { name: "Saldo DANA Rp 65.000", bonus: "Masuk Instan", price: 68465 },
          { name: "Saldo DANA Rp 70.000", bonus: "Masuk Instan", price: 73465 },
          { name: "Saldo DANA Rp 75.000", bonus: "Masuk Instan", price: 78465 },
          { name: "Saldo DANA Rp 80.000", bonus: "Masuk Instan", price: 83465 },
          { name: "Saldo DANA Rp 85.000", bonus: "Masuk Instan", price: 88465 },
          { name: "Saldo DANA Rp 90.000", bonus: "Masuk Instan", price: 93465 },
          { name: "Saldo DANA Rp 95.000", bonus: "Masuk Instan", price: 98465 },
          { name: "Saldo DANA Rp 100.000", bonus: "Masuk Instan", price: 103465 },
          { name: "Saldo DANA Rp 105.000", bonus: "Masuk Instan", price: 108465 },
          { name: "Saldo DANA Rp 110.000", bonus: "Masuk Instan", price: 114240 },
          { name: "Saldo DANA Rp 115.000", bonus: "Masuk Instan", price: 118465 },
          { name: "Saldo DANA Rp 120.000", bonus: "Masuk Instan", price: 123465 },
          { name: "Saldo DANA Rp 125.000", bonus: "Masuk Instan", price: 128465 }
        ]
      },
      {
        id: "gopay",
        name: "GoPay",
        icon: "💚",
        tag: "Instan",
        inputs: [{ id: "target1", label: "Nomor HP Terdaftar GoPay", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo GoPay Rp 10.000", bonus: "Masuk Instan", price: 14015 },
          { name: "Saldo GoPay Rp 15.000", bonus: "Masuk Instan", price: 19015 },
          { name: "Saldo GoPay Rp 20.000", bonus: "Masuk Instan", price: 24015 },
          { name: "Saldo GoPay Rp 25.000", bonus: "Masuk Instan", price: 29015 },
          { name: "Saldo GoPay Rp 30.000", bonus: "Masuk Instan", price: 34015 },
          { name: "Saldo GoPay Rp 35.000", bonus: "Masuk Instan", price: 39015 },
          { name: "Saldo GoPay Rp 40.000", bonus: "Masuk Instan", price: 44015 },
          { name: "Saldo GoPay Rp 45.000", bonus: "Masuk Instan", price: 49015 },
          { name: "Saldo GoPay Rp 50.000", bonus: "Masuk Instan", price: 54015 },
          { name: "Saldo GoPay Rp 55.000", bonus: "Masuk Instan", price: 59015 },
          { name: "Saldo GoPay Rp 60.000", bonus: "Masuk Instan", price: 64015 },
          { name: "Saldo GoPay Rp 65.000", bonus: "Masuk Instan", price: 69015 },
          { name: "Saldo GoPay Rp 70.000", bonus: "Masuk Instan", price: 74015 },
          { name: "Saldo GoPay Rp 75.000", bonus: "Masuk Instan", price: 79015 },
          { name: "Saldo GoPay Rp 80.000", bonus: "Masuk Instan", price: 84015 },
          { name: "Saldo GoPay Rp 85.000", bonus: "Masuk Instan", price: 89015 },
          { name: "Saldo GoPay Rp 90.000", bonus: "Masuk Instan", price: 94015 },
          { name: "Saldo GoPay Rp 95.000", bonus: "Masuk Instan", price: 99015 },
          { name: "Saldo GoPay Rp 100.000", bonus: "Masuk Instan", price: 104015 },
          { name: "Saldo GoPay Rp 150.000", bonus: "Masuk Instan", price: 154095 },
          { name: "Saldo GoPay Rp 200.000", bonus: "Masuk Instan", price: 204095 },
          { name: "Saldo GoPay Rp 250.000", bonus: "Masuk Instan", price: 254095 }
        ]
      },
      {
        id: "shopeepay",
        name: "ShopeePay",
        icon: "🧡",
        tag: "Cepat",
        inputs: [{ id: "target1", label: "Nomor HP ShopeePay", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo ShopeePay Rp 5.000", bonus: "Masuk Sesuai Nominal", price: 8395 },
          { name: "Saldo ShopeePay Rp 10.000", bonus: "Masuk Sesuai Nominal", price: 13495 },
          { name: "Saldo ShopeePay Rp 15.000", bonus: "Masuk Sesuai Nominal", price: 18495 },
          { name: "Saldo ShopeePay Rp 20.000", bonus: "Masuk Sesuai Nominal", price: 23495 },
          { name: "Saldo ShopeePay Rp 25.000", bonus: "Masuk Sesuai Nominal", price: 28495 },
          { name: "Saldo ShopeePay Rp 30.000", bonus: "Masuk Sesuai Nominal", price: 33495 },
          { name: "Saldo ShopeePay Rp 35.000", bonus: "Masuk Sesuai Nominal", price: 38495 },
          { name: "Saldo ShopeePay Rp 40.000", bonus: "Masuk Sesuai Nominal", price: 43495 },
          { name: "Saldo ShopeePay Rp 45.000", bonus: "Masuk Sesuai Nominal", price: 48495 },
          { name: "Saldo ShopeePay Rp 50.000", bonus: "Masuk Sesuai Nominal", price: 53495 },
          { name: "Saldo ShopeePay Rp 55.000", bonus: "Masuk Sesuai Nominal", price: 58495 },
          { name: "Saldo ShopeePay Rp 60.000", bonus: "Masuk Sesuai Nominal", price: 63495 },
          { name: "Saldo ShopeePay Rp 65.000", bonus: "Masuk Sesuai Nominal", price: 68495 },
          { name: "Saldo ShopeePay Rp 70.000", bonus: "Masuk Sesuai Nominal", price: 73495 },
          { name: "Saldo ShopeePay Rp 75.000", bonus: "Masuk Sesuai Nominal", price: 78495 },
          { name: "Saldo ShopeePay Rp 80.000", bonus: "Masuk Sesuai Nominal", price: 83495 },
          { name: "Saldo ShopeePay Rp 85.000", bonus: "Masuk Sesuai Nominal", price: 88495 },
          { name: "Saldo ShopeePay Rp 90.000", bonus: "Masuk Sesuai Nominal", price: 93495 },
          { name: "Saldo ShopeePay Rp 95.000", bonus: "Masuk Sesuai Nominal", price: 98495 },
          { name: "Saldo ShopeePay Rp 100.000", bonus: "Masuk Sesuai Nominal", price: 103495 },
          { name: "Saldo ShopeePay Rp 125.000", bonus: "Masuk Sesuai Nominal", price: 128595 },
          { name: "Saldo ShopeePay Rp 150.000", bonus: "Masuk Sesuai Nominal", price: 153595 },
          { name: "Saldo ShopeePay Rp 200.000", bonus: "Masuk Sesuai Nominal", price: 203595 },
          { name: "Saldo ShopeePay Rp 250.000", bonus: "Masuk Sesuai Nominal", price: 253595 }
        ]
      },
      {
        id: "ovo",
        name: "OVO",
        icon: "💜",
        tag: "Cepat",
        inputs: [{ id: "target1", label: "Nomor HP OVO", placeholder: "08xxxxxxxxxx" }],
        items: [
          { name: "Saldo OVO Rp 10.000", bonus: "Masuk Sesuai Nominal", price: 13795 },
          { name: "Saldo OVO Rp 15.000", bonus: "Masuk Sesuai Nominal", price: 18795 },
          { name: "Saldo OVO Rp 20.000", bonus: "Masuk Sesuai Nominal", price: 23795 },
          { name: "Saldo OVO Rp 25.000", bonus: "Masuk Sesuai Nominal", price: 28930 },
          { name: "Saldo OVO Rp 30.000", bonus: "Masuk Sesuai Nominal", price: 33930 },
          { name: "Saldo OVO Rp 35.000", bonus: "Masuk Sesuai Nominal", price: 38930 },
          { name: "Saldo OVO Rp 40.000", bonus: "Masuk Sesuai Nominal", price: 43930 },
          { name: "Saldo OVO Rp 45.000", bonus: "Masuk Sesuai Nominal", price: 48930 },
          { name: "Saldo OVO Rp 50.000", bonus: "Masuk Sesuai Nominal", price: 53930 },
          { name: "Saldo OVO Rp 55.000", bonus: "Masuk Sesuai Nominal", price: 58930 },
          { name: "Saldo OVO Rp 60.000", bonus: "Masuk Sesuai Nominal", price: 63930 },
          { name: "Saldo OVO Rp 65.000", bonus: "Masuk Sesuai Nominal", price: 68930 },
          { name: "Saldo OVO Rp 70.000", bonus: "Masuk Sesuai Nominal", price: 73930 },
          { name: "Saldo OVO Rp 75.000", bonus: "Masuk Sesuai Nominal", price: 78930 },
          { name: "Saldo OVO Rp 80.000", bonus: "Masuk Sesuai Nominal", price: 83930 },
          { name: "Saldo OVO Rp 85.000", bonus: "Masuk Sesuai Nominal", price: 88930 },
          { name: "Saldo OVO Rp 90.000", bonus: "Masuk Sesuai Nominal", price: 93930 },
          { name: "Saldo OVO Rp 95.000", bonus: "Masuk Sesuai Nominal", price: 98930 },
          { name: "Saldo OVO Rp 100.000", bonus: "Masuk Sesuai Nominal", price: 103930 },
          { name: "Saldo OVO Rp 125.000", bonus: "Masuk Sesuai Nominal", price: 128930 },
          { name: "Saldo OVO Rp 150.000", bonus: "Masuk Sesuai Nominal", price: 153930 },
          { name: "Saldo OVO Rp 200.000", bonus: "Masuk Sesuai Nominal", price: 203930 }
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
