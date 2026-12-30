import { useEffect, useMemo, useRef, useState } from 'react';

interface SmoothTypewriterProps {
  phrases: string[];
  className?: string;
  caretClassName?: string;
  typingBaseMs?: number;
  deletingBaseMs?: number;
  pauseAfterTypeMs?: number;
  pauseAfterDeleteMs?: number;
}

interface TypedChar {
  id: number;
  char: string;
}

/**
 * Animasi mengetik mulus dengan ritme manusiawi, efek masuk tiap karakter
 * menggunakan transisi opacity + transform + blur berbasis GPU, serta
 * kursor yang bernapas lembut saat jeda.
 */
export function SmoothTypewriter({
  phrases,
  className = '',
  caretClassName = '',
  typingBaseMs = 64,
  deletingBaseMs = 34,
  pauseAfterTypeMs = 2100,
  pauseAfterDeleteMs = 420,
}: SmoothTypewriterProps) {
  const cleanPhrases = useMemo(
    () => phrases.map((p) => p.trim()).filter(Boolean),
    [phrases]
  );

  const safePhrases =
    cleanPhrases.length > 0 ? cleanPhrases : ['pengalaman web yang elegan.'];

  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting' | 'waiting'>('typing');
  const [typedChars, setTypedChars] = useState<TypedChar[]>([]);
  const nextIdRef = useRef(0);

  // Reset cleanly whenever user edits typing phrases live
  useEffect(() => {
    setPhraseIndex(0);
    setCharCount(0);
    setTypedChars([]);
    setPhase('typing');
  }, [safePhrases]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentPhrase = safePhrases[phraseIndex % safePhrases.length];
    let timeoutId: number;

    if (phase === 'typing') {
      if (charCount < currentPhrase.length) {
        const nextChar = currentPhrase[charCount];
        const prevChar = charCount > 0 ? currentPhrase[charCount - 1] : '';

        // Ritme ketikan terasa organik: sedikit lebih lambat setelah tanda baca/spasi
        let delay = typingBaseMs + Math.random() * 26 - 10;
        if (prevChar === ' ') delay += 22;
        if (prevChar === ',' || prevChar === '&') delay += 85;
        if (nextChar === '.' || nextChar === '!') delay += 45;

        timeoutId = window.setTimeout(() => {
          nextIdRef.current += 1;
          setTypedChars((prev) => [
            ...prev,
            { id: nextIdRef.current, char: nextChar },
          ]);
          setCharCount((c) => c + 1);
        }, Math.max(28, delay));
      } else {
        setPhase('pausing');
      }
    } else if (phase === 'pausing') {
      timeoutId = window.setTimeout(() => {
        setPhase('deleting');
      }, pauseAfterTypeMs);
    } else if (phase === 'deleting') {
      if (charCount > 0) {
        // Penghapusan dipercepat bertahap agar terasa ringan dan mulus
        const progress = 1 - charCount / Math.max(1, currentPhrase.length);
        const delay = Math.max(18, deletingBaseMs - progress * 12);

        timeoutId = window.setTimeout(() => {
          setTypedChars((prev) => prev.slice(0, -1));
          setCharCount((c) => c - 1);
        }, delay);
      } else {
        setPhase('waiting');
      }
    } else if (phase === 'waiting') {
      timeoutId = window.setTimeout(() => {
        setPhraseIndex((idx) => (idx + 1) % safePhrases.length);
        setPhase('typing');
      }, pauseAfterDeleteMs);
    }

    return () => window.clearTimeout(timeoutId);
  }, [
    prefersReducedMotion,
    safePhrases,
    phraseIndex,
    charCount,
    phase,
    typingBaseMs,
    deletingBaseMs,
    pauseAfterTypeMs,
    pauseAfterDeleteMs,
  ]);

  const activePhrase = safePhrases[phraseIndex % safePhrases.length];
  const isActivelyMoving = phase === 'typing' || phase === 'deleting';

  if (prefersReducedMotion) {
    return (
      <span className={className} aria-label={safePhrases[0]}>
        {safePhrases[0]}
      </span>
    );
  }

  return (
    <span className={`inline ${className}`} aria-label={activePhrase}>
      <span aria-hidden="true">
        {typedChars.map((item) => (
          <span
            key={item.id}
            className={item.char === ' ' ? 'inline' : 'typing-char'}
          >
            {item.char === ' ' ? ' ' : item.char}
          </span>
        ))}
        <span
          aria-hidden="true"
          className={`inline-block align-middle ml-1 w-[3px] h-[0.88em] rounded-full bg-[#F2B705] shadow-[0_0_16px_rgba(242,183,5,0.55)] -translate-y-[0.06em] transition-opacity duration-150 ${
            isActivelyMoving ? 'typing-caret-active' : 'typing-caret'
          } ${caretClassName}`}
        />
      </span>
    </span>
  );
}
