import React, { useState } from 'react';
import { Calendar, Clock, Users, Flame, CheckCircle2, AlertCircle, ShieldCheck } from 'lucide-react';

export const ReservationSection: React.FC = () => {
  const [guests, setGuests] = useState<number>(2);
  const [date, setDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [time, setTime] = useState<string>('19:30');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [successReservation, setSuccessReservation] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const timeOptions = [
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
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please provide your name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid email.');
      return;
    }
    if (!phone.trim()) {
      setError('Please provide a phone number.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: name,
          email,
          phone,
          reservation_date: date,
          reservation_time: time,
          guest_count: guests,
          special_request: notes,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit reservation request.');
      }

      setSuccessReservation(data.reservation);
    } catch (err: any) {
      setError(err.message || 'Error communicating with reservation server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservations" className="py-24 sm:py-32 bg-[#120e0c] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto rounded-3xl bg-[#0c0a09] border border-stone-800 p-6 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#c27847]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Header */}
          <div className="text-center max-w-xl mx-auto space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#c27847]">
              <Flame className="w-4 h-4 text-[#c27847]" />
              <span>06 · Table Inquiries &amp; Bookings</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#faf7f2] tracking-tight">
              Reserve Your Table
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
              Reservations release 30 days in advance at midnight. For parties exceeding 8 guests or private events in The Oak Room, kindly note your preferences below.
            </p>
          </div>

          {successReservation ? (
            <div className="p-8 rounded-2xl bg-[#14100e] border border-emerald-500/30 text-center space-y-4 animate-fade-in">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#faf7f2]">
                Booking Request Recorded
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 max-w-md mx-auto">
                Reference Code: <strong className="text-[#c27847] font-mono">{successReservation.code}</strong>. Your request for {successReservation.guest_count} guests on {successReservation.reservation_date} at {successReservation.reservation_time} has been stored in our reservation ledger.
              </p>
              <button
                onClick={() => setSuccessReservation(null)}
                className="mt-4 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-center gap-2 text-xs text-rose-300">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Top row: Guests, Date, Time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#c27847]" />
                    Party Size
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(parseInt(e.target.value, 10))}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#c27847]" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#c27847]" />
                    Time Slot
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contact info row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Marcus Vance"
                    required
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="simo9696969696@gmail.com"
                    required
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+880 1704-743309"
                    required
                    className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs sm:text-sm text-white outline-none focus:border-[#c27847]"
                  />
                </div>
              </div>

              {/* Dietary and notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-400 mb-1.5">
                  Special Notes or Occasion
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Seating preferences, dietary restrictions, wine pairing requests..."
                  className="w-full p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs text-white outline-none focus:border-[#c27847] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-stone-500 font-mono">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Secure Server-Validated Booking · Instant Reference Code</span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-xl shadow-[#c27847]/20 active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Recording Request...' : 'Submit Reservation Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
