import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Flame,
  ArrowRight,
  ShieldCheck,
  FileText,
} from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Form State
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>(() => {
    // Tomorrow as default
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [time, setTime] = useState<string>('19:00');
  const [seatingArea, setSeatingArea] = useState<string>('Main Hearth Dining');

  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [specialRequest, setSpecialRequest] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedReservation, setConfirmedReservation] = useState<any | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Lock background scroll and handle Escape key when modal is open
  React.useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleReset();
        }
      };

      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow;
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const timeSlots = [
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
    '20:30',
    '21:00',
    '21:30',
    '22:00',
  ];

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) {
      setErrorMessage('Please select a valid date.');
      return;
    }
    setErrorMessage(null);
    setStep(2);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Client-side validations
    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setErrorMessage('Please provide a valid contact telephone number.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        customer_name: name,
        email,
        phone,
        reservation_date: date,
        reservation_time: time,
        guest_count: guests,
        special_request: `${seatingArea ? `[Seating: ${seatingArea}] ` : ''}${specialRequest}`,
      };

      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Server rejected reservation request.');
      }

      setConfirmedReservation(data.reservation);
      setStep(3);
    } catch (err: any) {
      setErrorMessage(err.message || 'Unable to submit reservation. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyCode = () => {
    if (confirmedReservation?.code) {
      navigator.clipboard.writeText(confirmedReservation.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleReset = () => {
    setStep(1);
    setConfirmedReservation(null);
    setErrorMessage(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
      onClick={handleReset}
    >
      <div
        className="relative w-full max-w-xl bg-[#0c0a09] border border-stone-800 rounded-3xl overflow-hidden shadow-2xl text-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800/80 bg-[#120e0c]">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-[#c27847]/15 border border-[#c27847]/30 text-[#c27847]">
              <Flame className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#faf7f2] tracking-tight">
                Table Reservation
              </h3>
              <span className="text-[11px] font-mono text-stone-400">EMBER &amp; OAK · Chattogram</span>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="p-1.5 rounded-lg bg-stone-900 text-stone-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-between px-8 py-3 bg-[#14100e] border-b border-stone-800/60 text-xs font-mono">
          <span className={step >= 1 ? 'text-[#c27847] font-bold' : 'text-stone-500'}>
            1. Party &amp; Time
          </span>
          <span className="text-stone-600">→</span>
          <span className={step >= 2 ? 'text-[#c27847] font-bold' : 'text-stone-500'}>
            2. Guest Details
          </span>
          <span className="text-stone-600">→</span>
          <span className={step === 3 ? 'text-emerald-400 font-bold' : 'text-stone-500'}>
            3. Confirmation
          </span>
        </div>

        {/* Body Content */}
        <div className="p-6 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-center gap-2 text-xs text-rose-300">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Step 1: Party Size, Date & Time */}
          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-5">
              {/* Party Size */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                  Number of Guests ({guests} {guests === 1 ? 'Guest' : 'Guests'})
                </label>
                <div className="grid grid-cols-6 sm:grid-cols-6 gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setGuests(num)}
                      className={`py-2 rounded-lg text-xs font-mono font-bold transition-all ${
                        guests === num
                          ? 'bg-[#c27847] text-[#0c0a09] shadow-md shadow-[#c27847]/30'
                          : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Seating Area */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                    Reservation Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                    Seating Experience
                  </label>
                  <select
                    value={seatingArea}
                    onChange={(e) => setSeatingArea(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs text-white outline-none focus:border-[#c27847]"
                  >
                    <option value="Main Hearth Dining">Main Hearth Dining Room</option>
                    <option value="Chef's Ember Counter">The Ember Chef&apos;s Counter (Front-Row)</option>
                    <option value="The Oak Room (Private)">The Oak Room (Private Salon)</option>
                    <option value="Quiet Corner Table">Quiet Intimate Banquette</option>
                  </select>
                </div>
              </div>

              {/* Preferred Time Slot */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-2">
                  Seating Time Slot
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-2 rounded-lg text-xs font-mono font-semibold transition-all ${
                        time === slot
                          ? 'bg-[#c27847] text-[#0c0a09] shadow-md shadow-[#c27847]/30 font-bold'
                          : 'bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#c27847]/20"
                >
                  <span>Continue to Guest Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* Step 2: Guest Details */}
          {step === 2 && (
            <form onSubmit={handleFinalSubmit} className="space-y-4">
              <div className="p-3.5 rounded-xl bg-stone-900/60 border border-stone-800 flex items-center justify-between text-xs text-stone-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-[#c27847]" />
                  <span>{date} at {time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#c27847]" />
                  <span>{guests} {guests === 1 ? 'Guest' : 'Guests'}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[#c27847] underline hover:text-white"
                >
                  Edit
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Julian Montgomery"
                  required
                  className="w-full p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julian@example.com"
                    required
                    className="w-full p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0192"
                    required
                    className="w-full p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1">
                  Special Requests / Dietary Restrictions
                </label>
                <textarea
                  rows={2}
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                  placeholder="Allergies, anniversary celebration, sommelier reserve request..."
                  className="w-full p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-xs text-white outline-none focus:border-[#c27847] resize-none"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 rounded-xl text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer shadow-lg shadow-[#c27847]/20"
                >
                  {isSubmitting ? 'Submitting to Maître d’...' : 'Confirm Reservation Request'}
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Success Confirmation Slip Pass */}
          {step === 3 && confirmedReservation && (
            <div className="space-y-6 text-center animate-fade-in">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h3 className="text-2xl font-serif font-bold text-[#faf7f2]">
                  Reservation Request Received
                </h3>
                <p className="text-xs sm:text-sm text-stone-300 font-light max-w-md mx-auto">
                  Thank you, <strong className="text-white">{confirmedReservation.customer_name}</strong>. Our maître d&apos; has logged your reservation request into our hearth ledger.
                </p>
              </div>

              {/* Digital Dining Pass Card */}
              <div className="p-5 rounded-2xl bg-[#14100e] border border-stone-800 text-left space-y-4 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-28 h-28 bg-[#c27847]/10 rounded-full blur-2xl" />

                <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                  <div className="flex items-center gap-2">
                    <span className="font-serif font-bold text-base text-[#faf7f2]">EMBER &amp; OAK</span>
                    <span className="text-[10px] font-mono bg-stone-900 px-2 py-0.5 rounded text-[#c27847]">
                      PATENGA, CHATTOGRAM
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-mono font-bold text-[#c27847]">
                      {confirmedReservation.code}
                    </span>
                    <button
                      onClick={handleCopyCode}
                      title="Copy Reference Code"
                      className="p-1 rounded bg-stone-900 hover:bg-stone-800 text-stone-400 hover:text-white"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-stone-500 font-mono text-[10px] uppercase block">Date &amp; Time</span>
                    <span className="font-semibold text-white">
                      {confirmedReservation.reservation_date} at {confirmedReservation.reservation_time}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-500 font-mono text-[10px] uppercase block">Party Size</span>
                    <span className="font-semibold text-white">
                      {confirmedReservation.guest_count} {confirmedReservation.guest_count === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                  <div>
                    <span className="text-stone-500 font-mono text-[10px] uppercase block">Contact Phone</span>
                    <span className="font-mono text-stone-300">{confirmedReservation.phone}</span>
                  </div>
                  <div>
                    <span className="text-stone-500 font-mono text-[10px] uppercase block">Status</span>
                    <span className="inline-flex items-center gap-1 text-amber-400 font-mono font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      Pending Confirmation
                    </span>
                  </div>
                </div>

                {confirmedReservation.special_request && confirmedReservation.special_request !== 'None' && (
                  <div className="pt-2 border-t border-stone-800/80 text-xs">
                    <span className="text-stone-500 font-mono text-[10px] uppercase block">Special Notes</span>
                    <span className="text-stone-300 italic">{confirmedReservation.special_request}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 transition-colors flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-4 h-4" />
                  Print Reservation Slip
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
