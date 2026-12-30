import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Bot,
  Briefcase,
  Check,
  Copy,
  Download,
  Mail,
  Menu,
  Send,
  X,
} from 'lucide-react';
import {
  BIODATA_ITEMS,
  CAPABILITIES,
  CORE_SKILLS,
  DEFAULT_PROFILE,
  EXPERIENCES,
  LIVE_PROJECTS,
  MARQUEE_ITEMS,
  PROJECTS,
  type PortfolioProfile,
  type ProjectCategory,
  type ProjectItem,
} from './data/portfolio';
import { SmoothTypewriter } from './components/SmoothTypewriter';
import { ScrollTypeText } from './components/ScrollTypeText';
import { ScrollReveal } from './components/ScrollReveal';
import { AmbientImage } from './components/AmbientImage';
import { ProjectLightbox } from './components/ProjectLightbox';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';

const STORAGE_KEY = 'vanss-zang-portfolio-v4';
const CATEGORIES: ProjectCategory[] = ['Semua', 'Script MD', 'Button UI', 'Database'];

const NAV_LINKS = [
  { label: 'Karya', href: '#karya' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Kontak', href: '#kontak' },
];

// Palet aksen berbeda untuk tiap tombol projek jadi agar tidak monoton
const LIVE_BTN_THEMES = {
  bot: {
    card: 'bg-gradient-to-br from-[#231D48] via-[#1C173A] to-[#172740] border-[#818CF8]/35 hover:border-[#A5B4FC]/75',
    icon: 'bg-[#6366F1]/20 border-[#818CF8]/40 text-[#C7D2FE] group-hover:bg-[#6366F1] group-hover:text-white',
    badge: 'bg-[#6366F1]/25 text-[#E0E7FF] group-hover:bg-[#818CF8] group-hover:text-[#0F172A]',
  },
  app: {
    card: 'bg-gradient-to-br from-[#162C3C] via-[#152436] to-[#1F1C3D] border-[#2DD4BF]/35 hover:border-[#5EEAD4]/75',
    icon: 'bg-[#14B8A6]/20 border-[#2DD4BF]/40 text-[#99F6E4] group-hover:bg-[#14B8A6] group-hover:text-[#0F172A]',
    badge: 'bg-[#14B8A6]/25 text-[#CCFBF1] group-hover:bg-[#2DD4BF] group-hover:text-[#0F172A]',
  },
  work: {
    card: 'bg-gradient-to-br from-[#2F2142] via-[#261A36] to-[#30231B] border-[#F5B700]/40 hover:border-[#FFCA2B]/85',
    icon: 'bg-[#F5B700]/20 border-[#F5B700]/45 text-[#FDE68A] group-hover:bg-[#F5B700] group-hover:text-[#131024]',
    badge: 'bg-[#F5B700]/25 text-[#FEF3C7] group-hover:bg-[#F5B700] group-hover:text-[#131024]',
  },
};

export default function App() {
  const [profile, setProfile] = useState<PortfolioProfile>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioProfile>;
        return {
          ...DEFAULT_PROFILE,
          ...parsed,
          portraitUrl: DEFAULT_PROFILE.portraitUrl,
          typingPhrases:
            Array.isArray(parsed.typingPhrases) && parsed.typingPhrases.length > 0
              ? parsed.typingPhrases
              : DEFAULT_PROFILE.typingPhrases,
        };
      }
    } catch {
      // Fallback ke data default bila localStorage tidak tersedia
    }
    return DEFAULT_PROFILE;
  });

  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Semua');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [formSent, setFormSent] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState('');

  useEffect(() => {
    document.title = `${profile.name} — Portofolio Pribadi`;
  }, [profile.name]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Semua') return PROJECTS;
    return PROJECTS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeIndex = activeProject
    ? filteredProjects.findIndex((item) => item.id === activeProject.id)
    : -1;

  const handleSaveProfile = (updated: PortfolioProfile) => {
    setProfile(updated);
    try {
      const { portraitUrl: _omit, ...storable } = updated;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storable));
    } catch {
      // Abaikan jika penyimpanan dibatasi
    }
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan jika penyimpanan dibatasi
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      setFormError('Mohon lengkapi nama, email, dan pesan Anda terlebih dahulu.');
      return;
    }
    if (!senderEmail.includes('@') || !senderEmail.includes('.')) {
      setFormError('Format alamat email belum valid.');
      return;
    }

    const subject = `Pesan Portofolio dari ${senderName.trim()}`;
    const body = [
      `Nama: ${senderName.trim()}`,
      `Email: ${senderEmail.trim()}`,
      '',
      'Pesan:',
      senderMessage.trim(),
    ].join('\n');
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setFormError('');
    setLastMailtoUrl(mailtoUrl);
    setFormSent(true);
    setSenderName('');
    setSenderEmail('');
    setSenderMessage('');

    window.location.href = mailtoUrl;
  };

  const handlePrevProject = () => {
    if (filteredProjects.length === 0) return;
    const nextIdx =
      activeIndex <= 0 ? filteredProjects.length - 1 : activeIndex - 1;
    setActiveProject(filteredProjects[nextIdx]);
  };

  const handleNextProject = () => {
    if (filteredProjects.length === 0) return;
    const nextIdx =
      activeIndex >= filteredProjects.length - 1 ? 0 : activeIndex + 1;
    setActiveProject(filteredProjects[nextIdx]);
  };

  const marqueeLoop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div id="atas" className="min-h-screen text-[#F7F4EE]">
      {/* Top Bar Contract: 3 exact zones separated by gap-8 */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#A78BFA]/20 bg-[#181330]/90 backdrop-blur-md'
            : 'border-b border-transparent bg-[#131024]/70'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single bold wordmark */}
          <a
            href="#atas"
            className="font-display text-xl font-extrabold tracking-tight text-[#F7F4EE] transition-colors hover:text-[#F5B700] whitespace-nowrap shrink-0"
          >
            <ScrollTypeText
              text={profile.name}
              immediate
              repeat={false}
              showCaret={false}
              charsPerSec={28}
            />
          </a>

          {/* Zone 2: 4 clean bold single-line text links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 text-sm font-bold text-[#CFC6F0] md:flex"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors duration-150 hover:text-[#F5B700] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:scale-x-0 after:bg-[#F5B700] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                <ScrollTypeText
                  text={link.label}
                  immediate
                  repeat={false}
                  showCaret={false}
                  delayMs={80 + idx * 70}
                  charsPerSec={26}
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#kontak"
              className="hidden rounded-lg bg-[#F5B700] px-4 py-2 text-xs font-extrabold text-[#131024] transition-colors duration-150 hover:bg-[#FFCA2B] sm:inline-flex whitespace-nowrap shrink-0"
            >
              Hubungi Saya
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-white/5 text-[#F7F4EE] transition-colors hover:bg-white/15 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Clean mobile nav dropdown */}
        {mobileMenuOpen ? (
          <div className="border-t border-white/12 bg-[#1B1538] px-5 py-4 md:hidden">
            <nav className="flex flex-col space-y-1">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center text-base font-bold text-[#E6E0FA] transition-colors hover:text-[#F5B700]"
                >
                  <ScrollTypeText
                    text={link.label}
                    immediate
                    repeat={false}
                    delayMs={idx * 60}
                    charsPerSec={30}
                  />
                </a>
              ))}
              <a
                href="#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#F5B700] px-5 py-2.5 text-sm font-extrabold text-[#131024] transition-colors hover:bg-[#FFCA2B]"
              >
                Hubungi Saya
              </a>
            </nav>
          </div>
        ) : null}
      </header>

      <main>
        {/* Hero Split Section — Lush Twilight Indigo & Violet Aurora */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#171230] via-[#1C163B] to-[#16263A] pt-10 pb-14 md:pt-16 md:pb-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-[-60px] h-[380px] w-[480px] rounded-full opacity-[0.22] blur-[120px]"
            style={{ background: '#7C5CFF' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-[360px] w-[460px] rounded-full opacity-[0.16] blur-[120px]"
            style={{ background: '#F5B700' }}
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left bold typography column */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <ScrollTypeText
                  as="p"
                  text={profile.roleKicker}
                  delayMs={40}
                  className="text-sm font-bold tracking-wide text-[#C4B8EA]"
                />

                <h1 className="mt-5 font-display text-[clamp(2.55rem,5.2vw,4.4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F4EE]">
                  <ScrollTypeText
                    text={profile.greetingPrefix}
                    delayMs={120}
                    charsPerSec={24}
                    className="block"
                  />
                  <span className="mt-1 block min-h-[2.25em] text-[#F5B700] sm:min-h-[2.15em]">
                    <SmoothTypewriter phrases={profile.typingPhrases} />
                  </span>
                </h1>

                <ScrollTypeText
                  as="p"
                  text={profile.bioLead}
                  delayMs={260}
                  className="mt-6 max-w-xl text-base font-bold leading-[1.68] text-[#DDD6F6] md:text-[17px]"
                />

                <div className="mt-9 flex flex-wrap items-center gap-6">
                  <a
                    href="#karya"
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#F5B700] px-7 py-3 text-sm font-extrabold text-[#131024] shadow-[0_10px_28px_-10px_rgba(245,183,0,0.6)] transition-all duration-150 hover:bg-[#FFCA2B] hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap shrink-0"
                  >
                    <ScrollTypeText
                      text="Lihat Karya"
                      immediate
                      repeat={false}
                      showCaret={false}
                      delayMs={320}
                    />
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#projek-jadi"
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#F7F4EE] transition-colors duration-150 hover:text-[#F5B700] whitespace-nowrap shrink-0"
                  >
                    <ScrollTypeText
                      text="Projek Jadi"
                      immediate
                      repeat={false}
                      showCaret={false}
                      delayMs={420}
                    />
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              {/* Right visual showcase featuring real uploaded bot card screenshot */}
              <div className="lg:col-span-5">
                <div className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-2xl border border-[#A78BFA]/30 bg-[#211A42] shadow-2xl lg:min-h-[490px]">
                  <AmbientImage
                    src={profile.portraitUrl}
                    alt={`Cuplikan script bot ${profile.name} — INFO SC ZANG V2`}
                    fallbackTitle={profile.name}
                    fallbackSubtitle="ZANG SC_BASE_V2"
                    fit="contain"
                    className="flex-1 w-full min-h-[360px]"
                    imgClassName="max-h-[440px] hover:scale-[1.025]"
                    priority
                  />
                  <div className="flex items-center justify-between border-t border-white/12 bg-[#1A1434] px-5 py-3.5 text-xs font-bold text-[#E6E0FA]">
                    <ScrollTypeText text="ZANG SC_BASE_V2 · Card Preview" delayMs={340} />
                    <ScrollTypeText
                      text="TG/WA"
                      delayMs={460}
                      charsPerSec={14}
                      className="font-mono font-bold text-[#F5B700]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column bold metrics row */}
            <div className="mt-14 grid grid-cols-2 gap-4 border-t border-white/15 pt-8 md:grid-cols-4 md:gap-6 md:pt-10">
              {profile.metrics.map((metric, idx) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/12 bg-white/[0.04] px-5 py-4 backdrop-blur-sm"
                >
                  <ScrollTypeText
                    as="p"
                    text={metric.value}
                    delayMs={idx * 90}
                    charsPerSec={14}
                    keepCaret={false}
                    className="font-display text-3xl font-extrabold tracking-tight text-[#F7F4EE] tabular-nums md:text-4xl"
                  />
                  <ScrollTypeText
                    as="p"
                    text={metric.label}
                    delayMs={idx * 90 + 140}
                    className="mt-1 text-sm font-bold text-[#C4B8EA]"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rich Violet Marquee Ribbon Divider */}
        <div
          aria-hidden="true"
          className="marquee-wrapper overflow-hidden border-y border-[#A78BFA]/25 bg-gradient-to-r from-[#281E52] via-[#212D48] to-[#2B1F4E] py-4 select-none"
        >
          <div className="marquee-track items-center gap-10 text-sm font-extrabold tracking-wide">
            {marqueeLoop.map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-10 whitespace-nowrap"
              >
                <span className={idx % 2 === 0 ? 'text-[#F7F4EE]' : 'text-[#C4B8EA]'}>
                  {item}
                </span>
                <span className="text-[#F5B700]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected Works Section — Deep Royal Plum */}
        <section
          id="karya"
          className="scroll-mt-20 bg-gradient-to-b from-[#17132D] via-[#1C1638] to-[#191433] py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal>
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div>
                  <ScrollTypeText
                    as="p"
                    text="Showcase Script & Card"
                    className="text-sm font-extrabold text-[#F5B700]"
                  />
                  <ScrollTypeText
                    as="h2"
                    text="Hasil karya & tampilan bot TG/WA"
                    delayMs={100}
                    keepCaret
                    className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#F7F4EE] md:text-4xl"
                  />
                </div>

                {/* Interactive segmented filter control */}
                <div
                  role="tablist"
                  aria-label="Filter kategori proyek"
                  className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/15 bg-[#231B45] p-1"
                >
                  {CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-lg px-4 py-2 text-xs font-extrabold transition-all duration-150 whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#F5B700] text-[#131024]'
                            : 'text-[#D0C7EE] hover:text-[#F7F4EE]'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Dynamic Bento Grid */}
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => {
                const isWide =
                  selectedCategory === 'Semua' && project.featured;
                return (
                  <ScrollReveal
                    key={project.id}
                    delayMs={Math.min(index * 70, 280)}
                    className={isWide ? 'lg:col-span-2' : 'lg:col-span-1'}
                  >
                    <article
                      onClick={() => setActiveProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveProject(project);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Lihat studi kasus ${project.title}`}
                      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#A78BFA]/20 bg-[#221B42] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#F5B700]/55 hover:bg-[#292050] hover:shadow-2xl"
                    >
                      <AmbientImage
                        src={project.image}
                        alt={`Cuplikan antarmuka ${project.title}`}
                        fallbackTitle={project.title}
                        fallbackSubtitle={project.subtitle}
                        fit={project.imageFit ?? 'cover'}
                        className={`w-full ${
                          project.imageFit === 'contain'
                            ? isWide
                              ? 'h-[360px] sm:h-[400px]'
                              : 'h-[320px] sm:h-[360px]'
                            : isWide
                              ? 'aspect-[16/9]'
                              : 'aspect-[4/3]'
                        }`}
                        imgClassName="group-hover:scale-[1.03]"
                      />

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <ScrollTypeText
                            as="p"
                            text={`${project.category} · ${project.year} · ${project.client}`}
                            delayMs={index * 60}
                            className="text-xs font-bold text-[#BFB4E8]"
                          />

                          <div className="mt-2.5 flex items-start justify-between gap-4">
                            <ScrollTypeText
                              as="h3"
                              text={project.title}
                              delayMs={index * 60 + 90}
                              className="font-display text-xl font-extrabold tracking-tight text-[#F7F4EE] transition-colors group-hover:text-[#F5B700] md:text-2xl"
                            />
                            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#BFB4E8] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5B700]" />
                          </div>

                          <ScrollTypeText
                            as="p"
                            text={project.subtitle}
                            delayMs={index * 60 + 180}
                            className="mt-2 text-sm font-semibold leading-relaxed text-[#DCD5F4]"
                          />
                        </div>

                        <div className="mt-5 border-t border-white/12 pt-4">
                          <ScrollTypeText
                            as="p"
                            text={project.stack.join(' · ')}
                            delayMs={index * 60 + 240}
                            className="text-xs font-bold text-[#AEA0E2]"
                          />
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Projek yang Sudah Jadi — Distinct Colorful Animated Link Buttons */}
            <ScrollReveal
              delayMs={120}
              className="mt-20 border-t border-white/15 pt-14"
            >
              <div id="projek-jadi" className="scroll-mt-24 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <ScrollTypeText
                    as="p"
                    text="Akses Langsung"
                    className="text-sm font-extrabold text-[#F5B700]"
                  />
                  <ScrollTypeText
                    as="h3"
                    text="Projek yang sudah jadi"
                    delayMs={90}
                    keepCaret
                    className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-[#F7F4EE] md:text-3xl"
                  />
                </div>
                <ScrollTypeText
                  as="p"
                  text="Klik tombol di bawah untuk langsung membuka bot atau unduhan"
                  delayMs={180}
                  className="text-xs font-bold text-[#CFC6F0]"
                />
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {LIVE_PROJECTS.map((item, idx) => {
                  const Icon =
                    item.icon === 'bot'
                      ? Bot
                      : item.icon === 'app'
                        ? Download
                        : Briefcase;
                  const theme = LIVE_BTN_THEMES[item.icon];
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`project-link-btn group flex h-full flex-col justify-between rounded-2xl border p-6 ${theme.card}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border transition-all duration-200 group-hover:scale-105 ${theme.icon}`}
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                          <ArrowUpRight className="h-5 w-5 text-[#E4DDFC] transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#F5B700]" />
                        </div>

                        <ScrollTypeText
                          as="h4"
                          text={item.title}
                          delayMs={idx * 90}
                          className="mt-5 font-display text-xl font-extrabold tracking-tight text-[#F7F4EE] transition-colors group-hover:text-[#F5B700]"
                        />
                        <ScrollTypeText
                          as="p"
                          text={item.subtitle}
                          delayMs={idx * 90 + 110}
                          className="mt-2 text-sm font-bold leading-relaxed text-[#E4DDFC]"
                        />
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                        <span className="truncate text-xs font-bold text-[#C8BEEB]">
                          {item.meta}
                        </span>
                        <span
                          className={`ml-3 inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors duration-200 whitespace-nowrap shrink-0 ${theme.badge}`}
                        >
                          {item.actionLabel}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* About & Biodata — Refreshed Dusk Teal-Slate Tonal Band */}
        <section
          id="tentang"
          className="scroll-mt-20 border-t border-white/12 bg-gradient-to-br from-[#142538] via-[#192A40] to-[#1A1C3B] py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <ScrollReveal className="lg:col-span-5">
                <ScrollTypeText
                  as="p"
                  text="Tentang Saya"
                  className="text-sm font-extrabold text-[#5EEAD4]"
                />
                <ScrollTypeText
                  as="h2"
                  text={profile.aboutHeading}
                  delayMs={100}
                  keepCaret
                  className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#F7F4EE] md:text-[34px]"
                />
                <div className="mt-6 space-y-4 text-[15px] font-bold leading-[1.75] text-[#D8E5F4]">
                  {profile.aboutParagraphs.map((para, idx) => (
                    <ScrollTypeText
                      key={para}
                      as="p"
                      text={para}
                      delayMs={220 + idx * 180}
                    />
                  ))}
                </div>

                {/* Biodata Ringkas */}
                <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6">
                  {BIODATA_ITEMS.map((item, idx) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/12 bg-white/[0.05] px-4 py-3.5"
                    >
                      <dt className="text-xs font-bold text-[#9ED8F5]">
                        <ScrollTypeText text={item.label} delayMs={100 + idx * 70} />
                      </dt>
                      <dd className="mt-1 font-display text-base font-extrabold text-[#F7F4EE]">
                        <ScrollTypeText text={item.value} delayMs={150 + idx * 70} />
                      </dd>
                    </div>
                  ))}
                </dl>

                <ScrollTypeText
                  as="p"
                  text={profile.availabilityText}
                  delayMs={460}
                  className="mt-8 text-sm font-extrabold text-[#F5B700]"
                />
              </ScrollReveal>

              <ScrollReveal delayMs={100} className="lg:col-span-7">
                <ScrollTypeText
                  as="p"
                  text="Perjalanan & Fokus"
                  className="text-sm font-extrabold text-[#5EEAD4]"
                />
                <div className="mt-4 divide-y divide-white/12 border-y border-white/15">
                  {EXPERIENCES.map((exp, idx) => (
                    <div
                      key={`${exp.company}-${exp.period}`}
                      className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                    >
                      <div className="sm:col-span-4">
                        <ScrollTypeText
                          as="p"
                          text={exp.period}
                          delayMs={idx * 100}
                          className="font-mono text-xs font-bold text-[#9ED8F5] tabular-nums"
                        />
                        <ScrollTypeText
                          as="p"
                          text={exp.location}
                          delayMs={idx * 100 + 80}
                          className="mt-1 text-xs font-bold text-[#B9CCE3]"
                        />
                      </div>
                      <div className="sm:col-span-8">
                        <ScrollTypeText
                          as="h3"
                          text={exp.role}
                          delayMs={idx * 100 + 60}
                          className="font-display text-lg font-extrabold text-[#F7F4EE]"
                        />
                        <ScrollTypeText
                          as="p"
                          text={exp.company}
                          delayMs={idx * 100 + 130}
                          className="mt-0.5 text-sm font-bold text-[#F5B700]"
                        />
                        <ScrollTypeText
                          as="p"
                          text={exp.description}
                          delayMs={idx * 100 + 210}
                          className="mt-2.5 text-sm font-semibold leading-relaxed text-[#D8E5F4]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Capabilities & Skill Section — Rich Aubergine-Plum */}
        <section
          id="keahlian"
          className="scroll-mt-20 border-t border-white/12 bg-gradient-to-b from-[#23193E] via-[#1E1537] to-[#1A1432] py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal>
              <ScrollTypeText
                as="p"
                text="Keahlian & Skill"
                className="text-sm font-extrabold text-[#F5B700]"
              />
              <ScrollTypeText
                as="h2"
                text="Teknologi & fitur bot yang saya kuasai"
                delayMs={100}
                keepCaret
                className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#F7F4EE] md:text-4xl"
              />
            </ScrollReveal>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {CAPABILITIES.map((cap, idx) => (
                <ScrollReveal key={cap.number} delayMs={idx * 80}>
                  <div className="flex h-full flex-col rounded-2xl border border-[#A78BFA]/20 bg-[#2A204C]/70 p-6 transition-colors duration-200 hover:border-[#F5B700]/45">
                    <ScrollTypeText
                      text={`${cap.number}.`}
                      delayMs={idx * 90}
                      charsPerSec={12}
                      className="font-mono text-sm font-bold text-[#F5B700] tabular-nums"
                    />
                    <ScrollTypeText
                      as="h3"
                      text={cap.title}
                      delayMs={idx * 90 + 90}
                      className="mt-4 font-display text-xl font-extrabold tracking-tight text-[#F7F4EE]"
                    />
                    <ScrollTypeText
                      as="p"
                      text={cap.description}
                      delayMs={idx * 90 + 190}
                      className="mt-3 flex-1 text-sm font-semibold leading-[1.7] text-[#DDD5F6]"
                    />
                    <p className="mt-6 border-t border-white/12 pt-4 text-xs font-bold text-[#C4B8EA]">
                      <ScrollTypeText
                        text={cap.tools.join(' · ')}
                        delayMs={idx * 90 + 290}
                        className="inline-block"
                      />
                      {cap.hasMongoJoke ? (
                        <span className="ml-1.5 inline-flex items-center gap-1">
                          <span aria-hidden="true">·</span>
                          <span>Database</span>
                          <del className="text-[#9E93C6] line-through decoration-[#F5B700] decoration-2">
                            Monggo
                          </del>
                          <span className="font-extrabold text-[#F5B700]">DB</span>
                        </span>
                      ) : null}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Daftar Skill Inti (dengan Database coret Monggo -> DB) */}
            <ScrollReveal delayMs={140} className="mt-16 border-t border-white/15 pt-10">
              <ScrollTypeText
                as="p"
                text="Stack Utama"
                className="text-sm font-extrabold text-[#F5B700]"
              />
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {CORE_SKILLS.map((skill, idx) => (
                  <div
                    key={skill.label}
                    className="rounded-xl border border-white/12 bg-white/[0.05] p-5 transition-colors hover:border-[#A78BFA]/45"
                  >
                    <h3 className="font-display text-xl font-extrabold tracking-tight text-[#F7F4EE]">
                      <ScrollTypeText
                        text={skill.label}
                        delayMs={idx * 90}
                        charsPerSec={26}
                        className="inline-block"
                      />
                      {skill.strikethrough ? (
                        <span className="ml-2 inline-flex items-baseline gap-1.5">
                          <del className="text-[#9E93C6] line-through decoration-[#F5B700] decoration-2">
                            {skill.strikethrough}
                          </del>
                          <span className="text-[#F5B700]">{skill.after}</span>
                        </span>
                      ) : null}
                    </h3>
                    <ScrollTypeText
                      as="p"
                      text={skill.note}
                      delayMs={idx * 90 + 120}
                      className="mt-1.5 text-xs font-bold leading-relaxed text-[#CFC6F0]"
                    />
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Section — Deep Twilight Slate & Warm Amber Highlights */}
        <section
          id="kontak"
          className="scroll-mt-20 border-t border-white/12 bg-gradient-to-br from-[#191636] via-[#1C213D] to-[#261D3E] py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
              <ScrollReveal className="lg:col-span-6">
                <ScrollTypeText
                  as="p"
                  text="Kontak"
                  className="text-sm font-extrabold text-[#F5B700]"
                />
                <ScrollTypeText
                  as="h2"
                  text="Butuh script MD, bot TG/WA, atau tampilan card interaktif?"
                  delayMs={100}
                  keepCaret
                  className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-[#F7F4EE] md:text-5xl"
                />
                <ScrollTypeText
                  as="p"
                  text="Kirimkan pesan singkat mengenai kebutuhan bot atau kolaborasi Anda. Saya siap berdiskusi santai."
                  delayMs={240}
                  className="mt-5 max-w-md text-base font-bold leading-relaxed text-[#D8D0F5]"
                />

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-display text-xl font-extrabold text-[#F7F4EE] underline decoration-[#F5B700]/60 underline-offset-8 transition-colors hover:text-[#F5B700] sm:text-2xl"
                  >
                    <ScrollTypeText
                      text={profile.email}
                      delayMs={320}
                      charsPerSec={34}
                    />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-[#F7F4EE] transition-colors hover:border-[#F5B700] hover:text-[#F5B700]"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-[#F5B700]" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  {copiedEmail ? (
                    <span className="text-xs font-extrabold text-[#F5B700]">
                      Disalin
                    </span>
                  ) : null}
                </div>

                <div className="mt-12 grid max-w-sm grid-cols-2 gap-y-4 gap-x-6 border-t border-white/15 pt-6">
                  {profile.socials.map((social, idx) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center justify-between text-sm font-bold text-[#E0D9FA] transition-colors hover:text-[#F5B700]"
                    >
                      <ScrollTypeText
                        text={social.label}
                        delayMs={100 + idx * 80}
                        charsPerSec={24}
                      />
                      <ArrowUpRight className="h-4 w-4 text-[#AEA0E2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F5B700]" />
                    </a>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delayMs={100} className="lg:col-span-6">
                <div className="rounded-2xl border border-[#A78BFA]/25 bg-[#221B44]/85 p-6 shadow-2xl backdrop-blur-sm sm:p-8">
                  {formSent ? (
                    <div className="py-12 text-center">
                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F5B700]/20 text-[#F5B700]">
                        <Check className="h-6 w-6" />
                      </div>
                      <ScrollTypeText
                        as="h3"
                        text="Pesan terkirim"
                        immediate
                        repeat={false}
                        className="mt-5 font-display text-2xl font-extrabold text-[#F7F4EE]"
                      />
                      <ScrollTypeText
                        as="p"
                        text={`Draft pesan diarahkan ke ${profile.email}. Jika aplikasi email belum terbuka otomatis, klik tombol di bawah.`}
                        immediate
                        repeat={false}
                        delayMs={160}
                        className="mx-auto mt-2 max-w-sm text-sm font-semibold leading-relaxed text-[#D8D0F5]"
                      />
                      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                        <a
                          href={lastMailtoUrl || `mailto:${profile.email}`}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#F5B700] px-5 py-2.5 text-sm font-extrabold text-[#131024] transition-colors hover:bg-[#FFCA2B] whitespace-nowrap shrink-0"
                        >
                          <Mail className="h-4 w-4" />
                          <span>Buka Aplikasi Email</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setFormSent(false)}
                          className="inline-flex rounded-lg border border-white/20 px-5 py-2.5 text-sm font-bold text-[#F7F4EE] transition-colors hover:border-white/40 hover:bg-white/10 whitespace-nowrap shrink-0"
                        >
                          Kirim Pesan Lain
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-extrabold text-[#E4DDFC]"
                        >
                          <ScrollTypeText text="Nama" delayMs={80} />
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="Nama lengkap Anda"
                          className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#15112B] px-4 py-3 text-sm font-semibold text-[#F7F4EE] placeholder:text-[#8E82BD] transition-colors focus:border-[#F5B700] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-extrabold text-[#E4DDFC]"
                        >
                          <ScrollTypeText text="Email" delayMs={150} />
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="nama@domain.com"
                          className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#15112B] px-4 py-3 text-sm font-semibold text-[#F7F4EE] placeholder:text-[#8E82BD] transition-colors focus:border-[#F5B700] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-xs font-extrabold text-[#E4DDFC]"
                        >
                          <ScrollTypeText text="Pesan" delayMs={220} />
                        </label>
                        <textarea
                          id="contact-message"
                          rows={4}
                          value={senderMessage}
                          onChange={(e) => setSenderMessage(e.target.value)}
                          placeholder="Ceritakan singkat script bot atau tampilan card yang diinginkan..."
                          className="mt-1.5 w-full resize-none rounded-lg border border-white/15 bg-[#15112B] px-4 py-3 text-sm font-semibold leading-relaxed text-[#F7F4EE] placeholder:text-[#8E82BD] transition-colors focus:border-[#F5B700] focus:outline-none"
                        />
                      </div>

                      {formError ? (
                        <p role="alert" className="text-xs font-bold text-[#FDE68A]">
                          {formError}
                        </p>
                      ) : null}

                      <button
                        type="submit"
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#F5B700] px-6 py-3 text-sm font-extrabold text-[#131024] shadow-[0_10px_24px_-10px_rgba(245,183,0,0.55)] transition-colors duration-150 hover:bg-[#FFCA2B] active:scale-[0.99]"
                      >
                        <Send className="h-4 w-4" />
                        <span>Kirim Pesan</span>
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      {/* Rich Footer with Bold Creator Statement */}
      <footer className="border-t border-white/15 bg-[#16112B] py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 text-xs font-bold text-[#CFC6F0] lg:flex-row lg:items-end sm:px-8">
          <div className="max-w-2xl space-y-2">
            <ScrollTypeText
              as="p"
              text="Creator Tahun 2025. Jika Kamu ingin mewujudkan atau mempunyai script dengan tanda tangan Kamu sendiri Vans/zang bisa mewujudkan Ide script kamu. MD atau Attack Siap melayani."
              className="text-sm font-bold leading-relaxed text-[#F7F4EE]"
            />
            <ScrollTypeText
              as="p"
              text="untuk script attack menggunakan funition New anti basi/bapuk"
              delayMs={180}
              className="text-xs font-extrabold leading-relaxed text-[#F5B700]"
            />
          </div>

          <div className="flex shrink-0 items-center gap-6">
            <button
              type="button"
              onClick={() => setEditorOpen(true)}
              className="font-bold transition-colors hover:text-[#F5B700] whitespace-nowrap shrink-0"
            >
              <ScrollTypeText text="Sesuaikan Konten" charsPerSec={32} showCaret={false} />
            </button>
            <a
              href="#atas"
              className="inline-flex items-center gap-1.5 font-bold transition-colors hover:text-[#F5B700] whitespace-nowrap shrink-0"
            >
              <ScrollTypeText text="Kembali ke atas" charsPerSec={32} showCaret={false} />
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      <ProjectLightbox
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        currentIndex={activeIndex}
        totalCount={filteredProjects.length}
      />

      <ProfileEditorDrawer
        open={editorOpen}
        profile={profile}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}
