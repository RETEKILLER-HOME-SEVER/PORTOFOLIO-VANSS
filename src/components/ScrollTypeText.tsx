import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ElementType,
  type HTMLAttributes,
} from 'react';

interface ScrollTypeTextProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  text: string;
  as?: ElementType;
  delayMs?: number;
  /** Kecepatan ketikan dalam karakter per detik. Jika tidak diisi, dihitung otomatis agar terasa pas. */
  charsPerSec?: number;
  /** Tampilkan kursor amber tipis saat sedang mengetik. */
  showCaret?: boolean;
  /** Pertahankan kursor berkedip halus setelah selesai mengetik (cocok untuk judul). */
  keepCaret?: boolean;
  /** Ulangi animasi setiap kali elemen digulir kembali ke layar. */
  repeat?: boolean;
  /** Paksa mulai langsung saat mount tanpa menunggu IntersectionObserver. */
  immediate?: boolean;
  caretClassName?: string;
}

/**
 * Komponen animasi mengetik universal 60fps berbasis requestAnimationFrame.
 * Menggunakan lapisan teks bayangan tak terlihat agar tata letak halaman
 * tidak pernah melompat saat semua teks mengetik bersamaan ketika digulir.
 */
export function ScrollTypeText({
  text,
  as: Tag = 'span',
  className = '',
  delayMs = 0,
  charsPerSec,
  showCaret = true,
  keepCaret = false,
  repeat = true,
  immediate = false,
  caretClassName = '',
  ...rest
}: ScrollTypeTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [triggerCount, setTriggerCount] = useState(immediate ? 1 : 0);
  const [visibleCount, setVisibleCount] = useState(immediate ? 0 : 0);
  const [status, setStatus] = useState<'idle' | 'typing' | 'done'>('idle');

  // Pisahkan per code point Unicode agar karakter seperti 𝐔𝐒𝐄𝐑𝐁𝐎𝐓 atau emoji tidak pecah saat diketik
  const chars = useMemo(() => Array.from(text), [text]);

  // Hitung kecepatan adaptif: judul terasa tegas & elegan, paragraf panjang terasa cepat & mulus
  const computedRate = useMemo(() => {
    if (charsPerSec && charsPerSec > 0) return charsPerSec;
    const len = chars.length;
    if (len <= 10) return 22;
    if (len <= 28) return 40;
    if (len <= 60) return 62;
    if (len <= 110) return 92;
    return 145;
  }, [chars.length, charsPerSec]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  // Pantau posisi scroll untuk memicu (dan mengulang) animasi mengetik dengan halus
  useEffect(() => {
    if (prefersReducedMotion) return;

    if (immediate) {
      setTriggerCount((n) => (n === 0 ? 1 : n));
      if (!repeat) return;
    }

    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setTriggerCount((n) => n + 1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!hasPlayedRef.current || repeat) {
              hasPlayedRef.current = true;
              setTriggerCount((n) => n + 1);
            }
          } else if (repeat && hasPlayedRef.current) {
            // Reset diam-diam ketika sudah sepenuhnya keluar dari layar
            if (rafRef.current !== null) {
              cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
            setVisibleCount(0);
            setStatus('idle');
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReducedMotion, repeat, immediate]);

  // Mesin ketik 60fps berbasis delta waktu
  useEffect(() => {
    if (prefersReducedMotion) {
      setVisibleCount(chars.length);
      setStatus('done');
      return;
    }
    if (triggerCount === 0) return;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    let cancelled = false;
    let delayTimer: number | null = null;
    let startTime = 0;

    setVisibleCount(0);
    setStatus('idle');

    const startTyping = () => {
      if (cancelled) return;
      setStatus('typing');
      startTime = performance.now();

      const step = (now: number) => {
        if (cancelled) return;
        const elapsedSec = Math.max(0, (now - startTime) / 1000);
        const count = Math.min(chars.length, Math.floor(elapsedSec * computedRate) + 1);
        setVisibleCount((prev) => (count !== prev ? count : prev));

        if (count < chars.length) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          setStatus('done');
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      delayTimer = window.setTimeout(startTyping, delayMs);
    } else {
      startTyping();
    }

    return () => {
      cancelled = true;
      if (delayTimer !== null) window.clearTimeout(delayTimer);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [triggerCount, chars.length, computedRate, delayMs, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <Tag className={className} {...rest}>
        {text}
      </Tag>
    );
  }

  // Pisahkan bagian stabil dan 1–2 karakter terakhir yang meluncur halus masuk
  const safeCount = Math.min(visibleCount, chars.length);
  const tailSize = status === 'typing' ? Math.min(2, safeCount) : 0;
  const solidPart = chars.slice(0, safeCount - tailSize).join('');
  const tailPart = chars.slice(safeCount - tailSize, safeCount).join('');
  const showCaretNow =
    showCaret && (status === 'typing' || (keepCaret && status === 'done'));

  const isInlineTag = Tag === 'span' || Tag === 'dt' || Tag === 'dd' || Tag === 'label';
  const displayClass = isInlineTag ? 'inline-block' : 'block';

  return (
    <Tag
      ref={containerRef}
      className={`relative ${displayClass} max-w-full ${className}`}
      aria-label={text}
      {...rest}
    >
      {/* Pengunci ruang agar tinggi elemen stabil 100% tanpa lonjakan layout */}
      <span className="invisible select-none" aria-hidden="true">
        {text}
      </span>

      {/* Lapisan teks animasi mengetik */}
      <span className="pointer-events-none absolute inset-0 text-inherit" aria-hidden="true">
        {solidPart}
        {tailPart ? (
          <span key={safeCount} className="scroll-type-tail">
            {tailPart}
          </span>
        ) : null}
        {showCaretNow ? (
          <span
            className={`scroll-type-caret ${
              status === 'done' ? 'scroll-type-caret-idle' : 'opacity-100'
            } ${caretClassName}`}
          />
        ) : null}
      </span>
    </Tag>
  );
}
