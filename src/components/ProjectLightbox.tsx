import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { AmbientImage } from './AmbientImage';
import { ScrollTypeText } from './ScrollTypeText';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#0D0A1B]/82 p-4 backdrop-blur-md md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="modal-panel relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#A78BFA]/25 bg-[#1B1635] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside modal */}
        <div className="flex items-center justify-between border-b border-white/12 bg-[#211A41] px-6 py-4 md:px-8">
          <div className="flex items-center gap-2 text-xs font-bold text-[#CFC6F0] tabular-nums">
            <ScrollTypeText
              key={`counter-${project.id}`}
              text={`${String(currentIndex + 1).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')} · ${project.category} · ${project.year}`}
              immediate
              repeat={false}
              className="font-mono font-bold text-[#F7F4EE]"
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#F7F4EE] transition-colors duration-150 hover:border-[#F5B700]/60 hover:bg-[#F5B700] hover:text-[#131024]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto px-6 py-6 md:px-8 md:py-8">
          <div className="overflow-hidden rounded-xl border border-white/15">
            <AmbientImage
              src={project.image}
              alt={`Tampilan proyek ${project.title}`}
              fallbackTitle={project.title}
              fallbackSubtitle={project.subtitle}
              fit={project.imageFit ?? 'cover'}
              className={
                project.imageFit === 'contain'
                  ? 'h-[420px] w-full sm:h-[520px]'
                  : 'aspect-[16/9] w-full'
              }
              priority
            />
          </div>

          <div className="mt-8">
            <ScrollTypeText
              key={`title-${project.id}`}
              as="h2"
              id="project-modal-title"
              text={project.title}
              immediate
              repeat={false}
              delayMs={60}
              className="font-display text-3xl font-extrabold tracking-tight text-[#F7F4EE] md:text-4xl"
            />
            <ScrollTypeText
              key={`summary-${project.id}`}
              as="p"
              text={project.summary}
              immediate
              repeat={false}
              delayMs={180}
              className="mt-2.5 max-w-2xl text-base font-semibold leading-relaxed text-[#D8D0F5]"
            />
          </div>

          {/* Unboxed metadata row */}
          <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-white/12 py-5 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-bold text-[#A99CE0]">Klien</dt>
              <dd className="mt-1 text-sm font-bold text-[#F7F4EE]">
                <ScrollTypeText
                  key={`client-${project.id}`}
                  text={project.client}
                  immediate
                  repeat={false}
                  delayMs={120}
                />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[#A99CE0]">Peran</dt>
              <dd className="mt-1 text-sm font-bold text-[#F7F4EE]">
                <ScrollTypeText
                  key={`role-${project.id}`}
                  text={project.role}
                  immediate
                  repeat={false}
                  delayMs={180}
                />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[#A99CE0]">Durasi</dt>
              <dd className="mt-1 text-sm font-bold text-[#F7F4EE] tabular-nums">
                <ScrollTypeText
                  key={`duration-${project.id}`}
                  text={project.duration}
                  immediate
                  repeat={false}
                  delayMs={240}
                />
              </dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-[#A99CE0]">Tahun</dt>
              <dd className="mt-1 font-mono text-sm font-bold text-[#F7F4EE] tabular-nums">
                <ScrollTypeText
                  key={`year-${project.id}`}
                  text={project.year}
                  immediate
                  repeat={false}
                  delayMs={300}
                />
              </dd>
            </div>
          </dl>

          {/* Narrative details */}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <ScrollTypeText
                key={`h-challenge-${project.id}`}
                as="h3"
                text="Tantangan"
                delayMs={80}
                className="font-display text-lg font-extrabold text-[#F5B700]"
              />
              <ScrollTypeText
                key={`challenge-${project.id}`}
                as="p"
                text={project.challenge}
                delayMs={160}
                className="mt-2 text-sm font-semibold leading-relaxed text-[#D0C7EE]"
              />
            </div>
            <div>
              <ScrollTypeText
                key={`h-solution-${project.id}`}
                as="h3"
                text="Pendekatan & Solusi"
                delayMs={120}
                className="font-display text-lg font-extrabold text-[#F5B700]"
              />
              <ScrollTypeText
                key={`solution-${project.id}`}
                as="p"
                text={project.solution}
                delayMs={200}
                className="mt-2 text-sm font-semibold leading-relaxed text-[#D0C7EE]"
              />
            </div>
          </div>

          {/* Impact highlights */}
          <div className="mt-8">
            <ScrollTypeText
              key={`h-highlights-${project.id}`}
              as="h3"
              text="Hasil Utama"
              delayMs={100}
              className="font-display text-lg font-extrabold text-[#F7F4EE]"
            />
            <ul className="mt-3 space-y-2.5 border-t border-white/10 pt-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-baseline gap-4 border-b border-white/10 pb-2.5 text-sm font-semibold text-[#EAE5FC]"
                >
                  <span className="font-mono text-xs font-bold text-[#F5B700] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <ScrollTypeText
                    key={`hl-${project.id}-${idx}`}
                    text={item}
                    delayMs={140 + idx * 90}
                    className="flex-1"
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Unboxed stack line */}
          <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-bold text-[#BFB4E8]">
            <span className="text-[#F7F4EE]">Teknologi:</span>
            <ScrollTypeText
              key={`stack-${project.id}`}
              text={project.stack.join(' · ')}
              delayMs={120}
            />
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5B700] px-5 py-2.5 text-sm font-extrabold text-[#131024] transition-colors duration-150 hover:bg-[#FFCA2B] whitespace-nowrap shrink-0"
            >
              <span>Chat via WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-bold text-[#F7F4EE] transition-colors duration-150 hover:border-white/40 hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                <span>Lihat Kode</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Bottom navigation */}
        <div className="flex items-center justify-between border-t border-white/12 bg-[#16112C] px-6 py-3.5 md:px-8">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 py-1 text-sm font-bold text-[#CFC6F0] transition-colors duration-150 hover:text-[#F5B700] whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Sebelumnya</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 py-1 text-sm font-bold text-[#CFC6F0] transition-colors duration-150 hover:text-[#F5B700] whitespace-nowrap shrink-0"
          >
            <span>Berikutnya</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
