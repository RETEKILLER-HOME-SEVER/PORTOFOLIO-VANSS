export type ProjectCategory = 'Semua' | 'Script MD' | 'Button UI' | 'Database';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'Semua'>;
  year: string;
  client: string;
  role: string;
  duration: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  stack: string[];
  image?: string;
  imageFit?: 'cover' | 'contain';
  featured?: boolean;
  liveUrl: string;
  repoUrl?: string;
  accentLabel: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  description: string;
  tools: string[];
  hasMongoJoke?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface LiveProjectLink {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  actionLabel: string;
  meta: string;
  icon: 'bot' | 'app' | 'work';
}

export const LIVE_PROJECTS: LiveProjectLink[] = [
  {
    id: 'userbot-tg',
    title: '𝐔𝐒𝐄𝐑𝐁𝐎𝐓',
    subtitle: 'Bot Telegram siap pakai langsung lewat @Zangusebot',
    href: 'https://t.me/Zangusebot',
    actionLabel: 'Buka Userbot',
    meta: 'Telegram · t.me/Zangusebot',
    icon: 'bot',
  },
  {
    id: 'vanss-chat-apk',
    title: 'VANSS CHAT',
    subtitle: 'Unduh aplikasi Android VANSS-CHAT.apk via MediaFire',
    href: 'https://www.mediafire.com/file/c6e4ine1eslfv6d/VANSS-CHAT.apk/file',
    actionLabel: 'Unduh APK',
    meta: 'Android APK · MediaFire',
    icon: 'app',
  },
  {
    id: 'pekerjaan-40k',
    title: 'PEKERJAAN 40K',
    subtitle: 'Info & order melalui @WORK_X_VANSS_bot per orang',
    href: 'https://t.me/WORK_X_VANSS_bot',
    actionLabel: 'Buka Bot',
    meta: 'Telegram · @WORK_X_VANSS_bot',
    icon: 'work',
  },
];

export interface BiodataItem {
  label: string;
  value: string;
  strikethroughPart?: string;
  afterStrike?: string;
}

export interface PortfolioProfile {
  name: string;
  location: string;
  roleKicker: string;
  greetingPrefix: string;
  typingPhrases: string[];
  bioLead: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  email: string;
  availabilityText: string;
  portraitUrl: string;
  metrics: { value: string; label: string }[];
  socials: SocialLink[];
}

export const SCREENSHOT_TOLS_MENU =
  '/assets/aistudio/IMG_20261230_123628_6e1ebd6b.jpg';
export const SCREENSHOT_ATTACK_MENU =
  '/assets/aistudio/Screenshot_2026-12-30-12-35-53-80_6012fa4d4ddec268fc5c7112cbb265e7_3e19d63e.jpg';
export const SCREENSHOT_INFO_V2 =
  '/assets/aistudio/Screenshot_2026-12-30-12-36-04-32_6012fa4d4ddec268fc5c7112cbb265e7_c4b77934.jpg';

export const BIODATA_ITEMS: BiodataItem[] = [
  { label: 'Nama', value: 'Vanss / Zang' },
  { label: 'Umur', value: '19 Tahun' },
  { label: 'Kelahiran', value: '2007' },
  { label: 'Sekolah', value: 'SMK jurusan TGP' },
];

export const CORE_SKILLS: {
  label: string;
  strikethrough?: string;
  after?: string;
  note: string;
}[] = [
  { label: 'Node.js', note: 'Runtime utama pembuatan bot & script MD' },
  { label: 'JavaScript', note: 'Logika command, event handler, & otomasi' },
  { label: 'HTML Basic', note: 'Struktur halaman web & tampilan dasar' },
  {
    label: 'Database',
    strikethrough: 'Monggo',
    after: 'DB',
    note: 'Penyimpanan data user, list premium, & owner',
  },
];

export const DEFAULT_PROFILE: PortfolioProfile = {
  name: 'Vanss / Zang',
  location: 'Indonesia · SMK TGP',
  roleKicker: 'Bot Developer TG/WA · Script MD · Lahir 2007',
  greetingPrefix: 'Fokus membangun',
  typingPhrases: [
    'script MD & bot TG/WA.',
    'button interaktif & list.',
    'button link & button reply.',
    'tampilan card yang keren.',
  ],
  bioLead:
    'Halo, saya Vanss (Zang), umur 19 tahun lulusan/pelajar SMK jurusan TGP. Fokus saya merancang script MD dan bot Telegram/WhatsApp dengan button interaktif, list menu, link button, reply button, serta tampilan card yang rapi berbasis Node.js dan JavaScript.',
  aboutHeading: 'Meracik script bot yang responsif, rapi, dan enak dipakai.',
  aboutParagraphs: [
    'Berangkat dari ketertarikan pada otomasi pesan di Telegram dan WhatsApp, saya terbiasa membangun script berbasis Node.js dan JavaScript lengkap dengan sistem manajemen user, premium, dan owner.',
    'Selain fungsi backend bot, saya juga menekuni desain tampilan pesan modern: mulai dari carousel card, button interaktif, button list, button link, hingga button reply agar setiap command terasa praktis dan berkelas.',
  ],
  email: 'xuantionzang@gmail.com',
  availabilityText: 'Terbuka untuk kolaborasi & pembuatan script bot TG/WA',
  portraitUrl: SCREENSHOT_INFO_V2,
  metrics: [
    { value: '19', label: 'Umur (Tahun)' },
    { value: '2007', label: 'Tahun Kelahiran' },
    { value: 'TG/WA', label: 'Platform Bot' },
    { value: 'V2', label: 'SC Base Aktif' },
  ],
  socials: [
    { label: 'WhatsApp', href: 'https://wa.me/6283892978340', handle: '6283892978340' },
    { label: 'Telegram', href: 'https://t.me/Zangusebot', handle: '@Zangusebot' },
    { label: 'Email', href: 'mailto:xuantionzang@gmail.com', handle: 'xuantionzang@gmail.com' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'zang-sc-base-v2-tools',
    title: 'ZANG SC_BASE_V2 — Tools Menu',
    subtitle: 'Carousel card WhatsApp dengan button reply, link channel & daftar fitur top',
    category: 'Script MD',
    year: '2026',
    client: 'Project Pribadi',
    role: 'Creator & Bot Developer',
    duration: 'Rilis Aktif',
    summary:
      'Tampilan utama modul Tools Menu pada ZANG SC_BASE_V2. Menggunakan format card bergambar dengan struktur menu yang jelas, manajemen akses premium/owner, serta tombol interaktif langsung di bawah pesan.',
    challenge:
      'Menu bot teks biasa sering terlihat panjang, berantakan, dan sulit dinavigasi pengguna lewat layar ponsel.',
    solution:
      'Mengubah output command menjadi card interaktif lengkap dengan header visual, blok fitur rapi, tombol reply "TOLS MENU", serta button link menuju channel resmi.',
    highlights: [
      'Mendukung button reply cepat & button link channel dalam satu card',
      'Dilengkapi command manajemen ADD/DEL/LIST Premium dan Owner',
      'Tampilan responsif untuk WhatsApp Android maupun iOS',
    ],
    stack: ['Node.js', 'JavaScript', 'Button Reply', 'Button Link', 'Carousel Card'],
    image: SCREENSHOT_TOLS_MENU,
    imageFit: 'contain',
    featured: true,
    liveUrl: 'https://wa.me/6283892978340',
    accentLabel: 'Script MD · 2026 · ZANG SC_BASE_V2',
  },
  {
    id: 'info-sc-zang-v2',
    title: 'INFO SC ZANG V2 Card',
    subtitle: 'Kartu informasi script MD lengkap dengan creator, versi & dukungan perangkat',
    category: 'Button UI',
    year: '2026',
    client: 'Vanss & Zang',
    role: 'Creator & UI Designer',
    duration: 'V2 Base',
    summary:
      'Tampilan card informasi resmi untuk memperkenalkan base script ZANG_SC_BASE_V2 kepada pengguna baru, menampilkan metadata creator, versi, status bot, dan tombol cepat menuju info script serta channel developer.',
    challenge:
      'Pengguna baru membutuhkan ringkasan cepat mengenai versi script, dukungan OS, dan catatan penggunaan sebelum menjalankan perintah.',
    solution:
      'Menyusun layout card minimalis dengan tipografi tegas, catatan penggunaan terpisah, dan dua tombol interaktif (reply & link eksternal).',
    highlights: [
      'Menampilkan status, versi SC_Base_V2, dan dukungan Android & iOS',
      'Integrasi button interaktif SCRIPT INFO & link CH VANSS',
      'Struktur mudah dimodifikasi untuk berbagai proyek bot lain',
    ],
    stack: ['JavaScript', 'Button Interaktif', 'Tampilan Card', 'Node.js'],
    image: SCREENSHOT_INFO_V2,
    imageFit: 'contain',
    featured: false,
    liveUrl: 'https://wa.me/6283892978340',
    accentLabel: 'Button UI · 2026 · Vanss & Zang',
  },
  {
    id: 'vanss-menu-module',
    title: 'VANSS Interactive Module Card',
    subtitle: 'Contoh modul menu bot dengan card carousel geser dan quick button dev',
    category: 'Button UI',
    year: '2026',
    client: 'Vanss / Zang',
    role: 'Script Developer',
    duration: 'SC Base V2',
    summary:
      'Kartu lanjutan dalam sistem carousel geser horizontal di WhatsApp yang memisahkan tiap kategori perintah menjadi kartu tersendiri lengkap dengan gambar banner dan tombol cepat menuju kontak developer.',
    challenge:
      'Menggabungkan banyak kategori menu dalam satu pesan sering membuat chat terlalu penuh.',
    solution:
      'Membagi kategori ke dalam kartu geser interaktif dengan layout konsisten, tombol reply per kategori, dan tombol link langsung ke developer script.',
    highlights: [
      'Format swipe carousel card yang rapi dan ringan di chat',
      'Kombinasi button reply menu dan button link dev script',
      'Terintegrasi mulus dengan arsitektur command Node.js',
    ],
    stack: ['Node.js', 'JavaScript', 'Button List', 'Carousel UI'],
    image: SCREENSHOT_ATTACK_MENU,
    imageFit: 'contain',
    featured: false,
    liveUrl: 'https://wa.me/6283892978340',
    accentLabel: 'Button UI · 2026 · Vanss / Zang',
  },
  {
    id: 'bot-button-system',
    title: 'Sistem Button Interaktif TG & WA',
    subtitle: 'Koleksi template button list, button link, button reply & card builder',
    category: 'Script MD',
    year: '2025',
    client: 'Template Pribadi',
    role: 'Bot Script Engineer',
    duration: 'Berjalan',
    summary:
      'Kumpulan helper function JavaScript untuk mempercepat pembuatan pesan interaktif lintas platform Telegram dan WhatsApp, sehingga setiap script baru tinggal memanggil modul button dan card yang sudah siap pakai.',
    challenge:
      'Menulis struktur JSON button berulang kali rawan typo dan memperlambat update fitur baru.',
    solution:
      'Merakit modul wrapper sederhana untuk button list, button link, button reply, dan tampilan card agar penulisan kode lebih bersih dan cepat dirawat.',
    highlights: [
      'Dukungan button list bertingkat, reply cepat, dan URL link',
      'Struktur ringan tanpa dependensi berlebih',
      'Mudah digabungkan ke base script MD baru',
    ],
    stack: ['Node.js', 'JavaScript', 'HTML Basic', 'Telegram & WA API'],
    imageFit: 'cover',
    featured: true,
    liveUrl: 'https://wa.me/6283892978340',
    accentLabel: 'Script MD · 2025 · Template Pribadi',
  },
  {
    id: 'bot-database-handler',
    title: 'Manajemen Database Bot',
    subtitle: 'Skema penyimpanan data user, list premium, owner & konfigurasi bot',
    category: 'Database',
    year: '2025',
    client: 'ZANG SC_BASE',
    role: 'Backend Script Builder',
    duration: 'Modular',
    summary:
      'Lapisan pengelolaan database sederhana untuk script bot TG/WA yang menangani pencatatan daftar owner, akses premium, status perintah, serta pengaturan grup/channel secara terstruktur.',
    challenge:
      'Data akses pengguna yang tidak rapi bisa hilang saat bot direstart atau gagal dibaca ketika jumlah user bertambah.',
    solution:
      'Membangun handler database modular berbasis Node.js dengan struktur baca-tulis aman untuk menyimpan daftar premium, owner, dan konfigurasi script.',
    highlights: [
      'Pemisahan jelas antara data owner, user premium, dan pengaturan',
      'Perintah tambah, hapus, dan cek daftar berjalan instan',
      'Siap dihubungkan ke penyimpanan cloud maupun database lokal',
    ],
    stack: ['Node.js', 'JavaScript', 'Database', 'JSON / DB'],
    imageFit: 'cover',
    featured: false,
    liveUrl: 'https://wa.me/6283892978340',
    accentLabel: 'Database · 2025 · ZANG SC_BASE',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: '2025 — Sekarang',
    role: 'Creator & Script MD Developer',
    company: 'ZANG SC_BASE_V2',
    location: 'Indonesia',
    description:
      'Merancang dan mengembangkan base script bot WhatsApp & Telegram (TG/WA) dengan tampilan carousel card modern, tombol interaktif, list menu, link button, reply button, serta sistem manajemen owner & premium.',
  },
  {
    period: '2024 — 2025',
    role: 'Eksplorasi Bot UI & Database',
    company: 'Proyek Independen',
    location: 'Indonesia',
    description:
      'Fokus mempelajari Node.js, JavaScript asynchronous, dasar HTML, dan pengelolaan database untuk menyimpan data user serta membangun struktur command yang rapi dan cepat.',
  },
  {
    period: 'Pendidikan',
    role: 'Siswa SMK Jurusan TGP',
    company: 'Sekolah Menengah Kejuruan',
    location: 'Lahir 2007 · 19 Tahun',
    description:
      'Menempuh pendidikan kejuruan jurusan TGP sambil terus mengasah kemampuan ngoding script bot, tampilan card interaktif, dan pengembangan web modern secara otodidak.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01',
    title: 'Script MD & Bot TG/WA',
    description:
      'Pembuatan dan pengembangan base script Multi-Device untuk bot Telegram maupun WhatsApp lengkap dengan manajemen fitur, owner, dan daftar premium.',
    tools: ['Node.js', 'JavaScript', 'TG/WA Bot', 'SC Base MD'],
  },
  {
    number: '02',
    title: 'Button Interaktif & Tampilan Card',
    description:
      'Merancang antarmuka pesan bot yang menarik menggunakan button interaktif, button list, button link, button reply, hingga carousel card geser.',
    tools: ['Button List', 'Button Link', 'Button Reply', 'Carousel Card'],
  },
  {
    number: '03',
    title: 'Web Dasar & Database',
    description:
      'Membangun fondasi halaman web ringan dengan HTML dasar serta menghubungkan penyimpanan data bot agar daftar user dan konfigurasi tersimpan rapi.',
    tools: ['HTML Basic', 'JavaScript', 'Node.js'],
    hasMongoJoke: true,
  },
];

export const MARQUEE_ITEMS = [
  'Vanss / Zang',
  'Script MD & Bot TG/WA',
  'Button Interaktif',
  'Button List & Link',
  'Button Reply & Card',
  'Node.js & JavaScript',
  'SMK Jurusan TGP',
];
