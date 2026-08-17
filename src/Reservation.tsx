import { useState, useEffect } from 'react';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  buildWhatsAppLink,
} from './contact';

export type ReservationData = {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
};

const emptyForm: ReservationData = {
  name: '',
  phone: '',
  date: '',
  time: '19:30',
  guests: '2',
  notes: '',
};

const timeSlots = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '12:30',
  '13:00', '13:30', '14:00', '15:00', '16:00', '17:00',
  '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
  '21:00', '21:30', '22:00',
];

const todayISO = () => new Date().toISOString().split('T')[0];

const buildMessage = (d: ReservationData) =>
  `Bonjour Larhrini 👋\n` +
  `I would like to book a table.\n\n` +
  `• Name: ${d.name || '—'}\n` +
  `• Phone: ${d.phone || '—'}\n` +
  `• Date: ${d.date || '—'}\n` +
  `• Time: ${d.time}\n` +
  `• Guests: ${d.guests}\n` +
  (d.notes ? `• Notes: ${d.notes}\n` : '') +
  `\nThank you!`;

export function ReservationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState<ReservationData>(emptyForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (open) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setErrors({});
      setForm((f) => ({ ...f, date: f.date || todayISO() }));
    }
  }, [open]);

  if (!open) return null;

  const update = (key: keyof ReservationData, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.phone.trim()) next.phone = 'Please enter a phone number';
    else if (form.phone.replace(/\D/g, '').length < 8)
      next.phone = 'Phone number looks too short';
    if (!form.date) next.date = 'Please choose a date';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const field =
    'w-full rounded-xl border border-[#C4A77D]/40 bg-[#FDF8F3] px-4 py-3 text-[#3D2914] outline-none transition focus:border-[#C4A77D] focus:ring-2 focus:ring-[#C4A77D]/30';
  const label = 'block text-sm font-medium text-[#3D2914]/70 mb-2';

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-[#2C1810]/70 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      <div className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 bg-[#2C1810] px-6 py-5 sm:rounded-t-3xl">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C4A77D]">
              Larhrini Bakery &amp; Café
            </p>
            <h3 className="font-serif text-2xl text-[#F5EDE4]">Book a Table</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close reservation form"
            className="rounded-full p-2 text-[#F5EDE4]/70 transition hover:bg-white/10 hover:text-[#F5EDE4]"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Quick call strip */}
        <a
          href={PHONE_TEL}
          className="flex items-center justify-center gap-2 bg-[#C4A77D]/20 px-6 py-3 text-sm font-medium text-[#8B4513] transition hover:bg-[#C4A77D]/35"
        >
          <span aria-hidden>📞</span> Prefer to call? {PHONE_DISPLAY}
        </a>

        {submitted ? (
          <div className="px-6 py-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#C4A77D]/20">
              <svg className="h-8 w-8 text-[#8B4513]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h4 className="font-serif text-2xl text-[#3D2914]">Request Ready, {form.name.split(' ')[0]}!</h4>
            <p className="mx-auto mt-3 max-w-sm text-[#3D2914]/70">
              Send it to us in one tap and we'll confirm your table right away.
            </p>

            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#C4A77D]/30 bg-[#FDF8F3] p-5 text-left text-sm">
              {[
                ['Guest', form.name],
                ['Phone', form.phone],
                ['Date', form.date],
                ['Time', form.time],
                ['Party', `${form.guests} ${form.guests === '1' ? 'person' : 'people'}`],
                ...(form.notes ? [['Notes', form.notes]] : []),
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-[#C4A77D]/20 py-2 last:border-0">
                  <span className="text-[#3D2914]/55">{k}</span>
                  <span className="text-right font-medium text-[#3D2914]">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={buildWhatsAppLink(buildMessage(form))}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-medium text-white transition hover:brightness-95"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.898 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.49" />
                </svg>
                Send via WhatsApp
              </a>
              <a
                href={PHONE_TEL}
                className="flex items-center justify-center gap-2 rounded-full bg-[#2C1810] px-6 py-3.5 font-medium text-[#F5EDE4] transition hover:bg-[#3D2914]"
              >
                <span aria-hidden>📞</span> Call {PHONE_DISPLAY}
              </a>
              <button
                onClick={() => setSubmitted(false)}
                className="py-2 text-sm text-[#3D2914]/60 underline-offset-4 hover:text-[#8B4513] hover:underline"
              >
                Edit details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
            <div>
              <label className={label} htmlFor="res-name">Full name</label>
              <input
                id="res-name"
                className={field}
                placeholder="e.g. Youssef Amrani"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
              />
              {errors.name && <p className="mt-1.5 text-sm text-red-600">{errors.name}</p>}
            </div>

            <div>
              <label className={label} htmlFor="res-phone">Phone number</label>
              <input
                id="res-phone"
                type="tel"
                inputMode="tel"
                className={field}
                placeholder="06 00 00 00 00"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
              />
              {errors.phone && <p className="mt-1.5 text-sm text-red-600">{errors.phone}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={label} htmlFor="res-date">Date</label>
                <input
                  id="res-date"
                  type="date"
                  min={todayISO()}
                  className={field}
                  value={form.date}
                  onChange={(e) => update('date', e.target.value)}
                />
                {errors.date && <p className="mt-1.5 text-sm text-red-600">{errors.date}</p>}
              </div>
              <div>
                <label className={label} htmlFor="res-time">Time</label>
                <select
                  id="res-time"
                  className={field}
                  value={form.time}
                  onChange={(e) => update('time', e.target.value)}
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className={label}>Guests</label>
              <div className="flex flex-wrap gap-2">
                {['1', '2', '3', '4', '5', '6', '8', '10+'].map((g) => (
                  <button
                    type="button"
                    key={g}
                    onClick={() => update('guests', g)}
                    className={`h-11 min-w-11 rounded-xl px-3 text-sm font-medium transition ${
                      form.guests === g
                        ? 'bg-[#C4A77D] text-[#2C1810]'
                        : 'border border-[#C4A77D]/40 text-[#3D2914]/70 hover:border-[#C4A77D]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className={label} htmlFor="res-notes">Special requests <span className="font-normal">(optional)</span></label>
              <textarea
                id="res-notes"
                rows={3}
                className={`${field} resize-none`}
                placeholder="Terrace seating, birthday, allergies…"
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[#8B4513] px-6 py-4 font-medium text-[#F5EDE4] transition hover:bg-[#C4A77D] hover:text-[#2C1810]"
            >
              Confirm Reservation
            </button>
            <p className="text-center text-xs text-[#3D2914]/50">
              We reply within a few minutes during opening hours (07:00 – 23:00).
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

export function FloatingCallButtons({ onReserve }: { onReserve: () => void }) {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <button
        onClick={onReserve}
        className="hidden sm:flex items-center gap-2 rounded-full bg-[#8B4513] px-5 py-3 text-sm font-medium text-[#F5EDE4] shadow-xl transition hover:bg-[#C4A77D] hover:text-[#2C1810]"
      >
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Book a Table
      </button>

      <a
        href={PHONE_TEL}
        aria-label={`Call ${PHONE_DISPLAY}`}
        className="group flex items-center gap-3 rounded-full bg-[#C4A77D] py-3 pl-4 pr-5 font-medium text-[#2C1810] shadow-xl transition hover:bg-[#D4A574]"
      >
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2C1810]/30" />
          <svg className="relative h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.57.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.01l-2.2 2.21z" />
          </svg>
        </span>
        <span className="text-sm">{PHONE_DISPLAY}</span>
      </a>
    </div>
  );
}
