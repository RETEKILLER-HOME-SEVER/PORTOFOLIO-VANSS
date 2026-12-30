import { useEffect, useState } from 'react';
import { RotateCcw, Save, X } from 'lucide-react';
import type { PortfolioProfile } from '../data/portfolio';

interface ProfileEditorDrawerProps {
  open: boolean;
  profile: PortfolioProfile;
  onClose: () => void;
  onSave: (updated: PortfolioProfile) => void;
  onReset: () => void;
}

export function ProfileEditorDrawer({
  open,
  profile,
  onClose,
  onSave,
  onReset,
}: ProfileEditorDrawerProps) {
  const [name, setName] = useState(profile.name);
  const [roleKicker, setRoleKicker] = useState(profile.roleKicker);
  const [greetingPrefix, setGreetingPrefix] = useState(profile.greetingPrefix);
  const [phrasesText, setPhrasesText] = useState(profile.typingPhrases.join('\n'));
  const [bioLead, setBioLead] = useState(profile.bioLead);
  const [email, setEmail] = useState(profile.email);
  const [availabilityText, setAvailabilityText] = useState(profile.availabilityText);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (!open) return;
    setName(profile.name);
    setRoleKicker(profile.roleKicker);
    setGreetingPrefix(profile.greetingPrefix);
    setPhrasesText(profile.typingPhrases.join('\n'));
    setBioLead(profile.bioLead);
    setEmail(profile.email);
    setAvailabilityText(profile.availabilityText);
    setSavedFeedback(false);
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedPhrases = phrasesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onSave({
      ...profile,
      name: name.trim() || profile.name,
      roleKicker: roleKicker.trim() || profile.roleKicker,
      greetingPrefix: greetingPrefix.trim() || profile.greetingPrefix,
      typingPhrases:
        parsedPhrases.length > 0 ? parsedPhrases : profile.typingPhrases,
      bioLead: bioLead.trim() || profile.bioLead,
      email: email.trim() || profile.email,
      availabilityText: availabilityText.trim() || profile.availabilityText,
    });
    setSavedFeedback(true);
    window.setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex justify-end bg-[#0D0A1B]/78 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-drawer-title"
      onClick={onClose}
    >
      <div
        className="drawer-panel flex h-full w-full max-w-md flex-col border-l border-[#A78BFA]/25 bg-[#1B1635] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/12 bg-[#211A41] px-6 py-5">
          <div>
            <h2
              id="editor-drawer-title"
              className="font-display text-lg font-extrabold text-[#F7F4EE]"
            >
              Sesuaikan Portofolio
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[#BFB4E8]">
              Perubahan tersimpan lokal di browser Anda
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel edit"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#F7F4EE] transition-colors hover:bg-[#F5B700] hover:text-[#131024]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-1 flex-col overflow-y-auto px-6 py-6">
          <div className="space-y-5">
            <div>
              <label htmlFor="edit-name" className="block text-xs font-bold text-[#E4DDFC]">
                Nama Lengkap
              </label>
              <input
                id="edit-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-kicker" className="block text-xs font-bold text-[#E4DDFC]">
                Keterangan Singkat di Atas Judul
              </label>
              <input
                id="edit-kicker"
                type="text"
                value={roleKicker}
                onChange={(e) => setRoleKicker(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-prefix" className="block text-xs font-bold text-[#E4DDFC]">
                Awalan Judul Utama
              </label>
              <input
                id="edit-prefix"
                type="text"
                value={greetingPrefix}
                onChange={(e) => setGreetingPrefix(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-phrases" className="block text-xs font-bold text-[#E4DDFC]">
                Kalimat Animasi Mengetik (satu per baris)
              </label>
              <textarea
                id="edit-phrases"
                rows={4}
                value={phrasesText}
                onChange={(e) => setPhrasesText(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-bio" className="block text-xs font-bold text-[#E4DDFC]">
                Deskripsi Singkat Hero
              </label>
              <textarea
                id="edit-bio"
                rows={3}
                value={bioLead}
                onChange={(e) => setBioLead(e.target.value)}
                className="mt-1.5 w-full resize-y rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-email" className="block text-xs font-bold text-[#E4DDFC]">
                Email Kontak
              </label>
              <input
                id="edit-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-availability" className="block text-xs font-bold text-[#E4DDFC]">
                Catatan Ketersediaan
              </label>
              <input
                id="edit-availability"
                type="text"
                value={availabilityText}
                onChange={(e) => setAvailabilityText(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#141028] px-3.5 py-2.5 text-sm font-semibold text-[#F7F4EE] focus:border-[#F5B700] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/12 pt-6">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-bold text-[#D8D0F5] transition-colors hover:border-white/40 hover:text-[#F7F4EE] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5B700] px-5 py-2.5 text-sm font-extrabold text-[#131024] transition-colors hover:bg-[#FFCA2B] whitespace-nowrap shrink-0"
            >
              <Save className="h-4 w-4" />
              <span>{savedFeedback ? 'Tersimpan' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
