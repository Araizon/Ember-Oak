import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Check } from 'lucide-react';

export const LocationContact: React.FC = () => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const address = '40 No. North Patenga Ward, Chattogram, Bangladesh';
  const phone = '+880 1704-743309';
  const email = 'simo9696969696@gmail.com';

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <section id="location" className="py-24 sm:py-32 bg-[#0c0a09] relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-mono uppercase tracking-widest text-[#c27847]">
            07 · Location &amp; Hours
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#faf7f2] tracking-tight">
            Find Us &amp; Connect
          </h2>
          <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed">
            Experience contemporary wood-fired cuisine, premium steaks, and warm hearth hospitality.
          </p>
        </div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Info Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              {/* Address */}
              <div className="p-5 rounded-2xl bg-[#14100e] border border-stone-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c27847] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#c27847]" />
                    Restaurant Address
                  </span>
                  <button
                    onClick={handleCopyAddress}
                    className="text-xs font-mono text-stone-400 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : null}
                    {copiedAddress ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="text-base font-semibold text-white">40 No. North Patenga Ward</div>
                <div className="text-xs text-stone-400">Chattogram, Bangladesh</div>
                <div className="text-[11px] text-stone-500 font-mono pt-1">
                  Near Coastal Patenga Sea Beach Area
                </div>
              </div>

              {/* Operating Hours */}
              <div className="p-5 rounded-2xl bg-[#14100e] border border-stone-800 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#c27847] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#c27847]" />
                  Service Hours
                </span>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between pb-1.5 border-b border-stone-800/80">
                    <span className="text-stone-300">Tuesday – Thursday</span>
                    <span className="font-mono text-white">5:00 PM – 10:30 PM</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-stone-800/80">
                    <span className="text-stone-300">Friday – Saturday</span>
                    <span className="font-mono text-white">5:00 PM – 11:30 PM</span>
                  </div>
                  <div className="flex justify-between pb-1.5 border-b border-stone-800/80">
                    <span className="text-stone-300">Sunday Dinner</span>
                    <span className="font-mono text-white">4:30 PM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between text-stone-500 italic">
                    <span>Monday</span>
                    <span className="font-mono">Closed for Prep &amp; Sourcing</span>
                  </div>
                </div>
              </div>

              {/* Direct Lines with Real User Credentials */}
              <div className="p-5 rounded-2xl bg-[#14100e] border border-stone-800 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#c27847]">
                    Direct Contacts
                  </span>
                </div>
                <a
                  href={`tel:${phone.replace(/[\s-]/g, '')}`}
                  className="flex items-center gap-2.5 text-stone-300 hover:text-[#c27847] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#c27847] shrink-0" />
                  <span className="font-mono font-medium">{phone}</span>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 text-stone-300 hover:text-[#c27847] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#c27847] shrink-0" />
                  <span className="font-mono font-medium truncate">{email}</span>
                </a>
              </div>
            </div>

            <div className="text-[11px] font-mono text-stone-500">
              Personalized Direct Booking &amp; Inquiries Support
            </div>
          </div>

          {/* Real Google Maps Iframe Embed */}
          <div className="lg:col-span-7 rounded-3xl bg-[#14100e] border border-stone-800 overflow-hidden shadow-2xl flex flex-col justify-between relative min-h-[420px] p-3 sm:p-4">
            <div className="w-full flex-1 rounded-2xl overflow-hidden border border-stone-800/80 bg-stone-950 relative min-h-[360px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d29538.800884593846!2d91.77279460080997!3d22.264723751541815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30acde52b388c72b%3A0xd72f815d25bad54b!2s40%20No.%20North%20Patenga%20Ward%2C%20Chattogram!5e0!3m2!1sen!2sbd!4v1793552461026!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                className="w-full h-full min-h-[360px] sm:min-h-[420px] border-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                title="EMBER & OAK Restaurant Location - North Patenga, Chattogram"
              />
            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-3 px-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
              <span className="font-mono">40 No. North Patenga Ward, Chattogram</span>
              <a
                href="https://www.google.com/maps/place/40+No.+North+Patenga+Ward,+Chattogram/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider bg-[#c27847] hover:bg-[#d97736] text-[#0c0a09] transition-all shadow-md cursor-pointer shrink-0"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
