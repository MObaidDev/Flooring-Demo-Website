import React, { useEffect, useState } from 'react';
import { Check, MapPin, MessageSquare, Phone } from 'lucide-react';

interface ShowroomFooterProps {
  prefilledInterest: string;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

const SURFACE_INTEREST_OPTIONS = [
  'Porcelain Slabs & Natural Marble',
  'Hardwood & Waterproof SPC Flooring',
  '3D Seamless Metallic / PU Epoxy',
  'Fluted WPC Acoustic Wall Panels',
  'Full-Service Interior Surface Package',
];

export const ShowroomFooter: React.FC<ShowroomFooterProps> = ({
  prefilledInterest,
  nameInputRef,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [interest, setInterest] = useState(
    prefilledInterest || SURFACE_INTEREST_OPTIONS[0]
  );
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledInterest) {
      setInterest(prefilledInterest);
      setSubmittedRef(null);
    }
  }, [prefilledInterest]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 7 || !location.trim()) {
      setErrorMsg(
        'Please complete your name, phone number, and project neighborhood or city.'
      );
      return;
    }
    setErrorMsg('');
    const refCode = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  };

  return (
    <footer id="showroom" className="bg-[#EFECE6] border-t border-[#E2DDD5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Showroom Address, Hours, Direct Actions */}
          <div className="lg:col-span-5 space-y-7 sm:space-y-8">
            <div>
              <h2 className="font-serif text-[clamp(1.85rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#181816] text-balance">
                Visit the Material Library &amp; Showroom
              </h2>
              <p className="mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#5C5A55]">
                Inspect full-scale 1200 × 2400mm porcelain slabs, European oak herringbone boards, and poured metallic epoxy sample plates alongside our architectural specification desk.
              </p>
            </div>

            <div className="pt-6 border-t border-[#D8D2C8] space-y-5 text-[14px]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9A5B36] shrink-0 mt-1" strokeWidth={1.5} />
                <div>
                  <p className="font-medium text-[#181816]">Chicago Flagship Gallery</p>
                  <p className="mt-0.5 text-[#5C5A55]">
                    742 Mercer Architectural Row, Suite 2B, Chicago, IL 60611
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D8D2C8] flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                <span className="font-medium text-[#181816]">Showroom &amp; Trade Hours</span>
                <span className="text-[#5C5A55] tabular-nums">
                  Mon – Sat · 09:00 – 18:30
                </span>
              </div>
              <div className="pt-4 border-t border-[#D8D2C8] flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2">
                <span className="font-medium text-[#181816]">Direct Trade Desk</span>
                <span className="text-[#181816] font-medium tabular-nums">
                  +1 (312) 555-0194
                </span>
              </div>
            </div>

            {/* Direct Phone & WhatsApp Quick-Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
              <a
                href="tel:+13125550194"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#181816] text-[#F7F5F0] text-[13px] font-medium rounded-none hover:bg-[#1E352F] transition-colors duration-150 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                Call Trade Desk
              </a>
              <a
                href="https://wa.me/13125550194?text=Hello%20AURELIA%2C%20I%20would%20like%20to%20schedule%20a%20site%20visit%20or%20showroom%20appointment."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#181816] bg-transparent text-[#181816] text-[13px] font-medium rounded-none hover:bg-[#F7F5F0] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                WhatsApp Consultation
              </a>
            </div>
          </div>

          {/* Right Column: Schedule a Free Site Measurement Form */}
          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#E2DDD5] p-5 sm:p-6 lg:p-10">
            <h3 className="font-serif text-[24px] sm:text-[28px] font-medium leading-[1.15] text-[#181816]">
              Schedule a Free Site Measurement
            </h3>
            <p className="mt-2 text-[14px] text-[#5C5A55]">
              Our field engineer brings laser subfloor leveling gauges, moisture meters, and physical material sample boards directly to your site.
            </p>

            {submittedRef ? (
              <div className="mt-8 p-5 sm:p-6 bg-[#EFECE6] border border-[#1E352F] space-y-3">
                <div className="flex items-center gap-2.5 text-[#1E352F]">
                  <Check className="w-5 h-5 shrink-0" strokeWidth={2} />
                  <span className="text-[14px] font-semibold">
                    Site Measurement Confirmed · Reference {submittedRef}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.6] text-[#181816]">
                  Thank you, {name}. Our technical surveyor has logged your request for{' '}
                  <span className="font-medium">{interest}</span> in{' '}
                  <span className="font-medium">{location}</span> and will confirm your measurement window via {phone} within 2 business hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setName('');
                    setPhone('');
                    setLocation('');
                  }}
                  className="mt-2 px-4 py-2 text-[12px] font-medium border border-[#181816] text-[#181816] rounded-none hover:bg-[#181816] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                >
                  Submit Another Site Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="site-visit-name"
                      className="block text-[12px] font-medium text-[#181816] mb-1.5"
                    >
                      Full Name / Firm
                    </label>
                    <input
                      ref={nameInputRef}
                      id="site-visit-name"
                      type="text"
                      required
                      placeholder="e.g. Elena Vance, AIA"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 text-[14px] bg-[#EFECE6]/60 border border-[#D8D2C8] text-[#181816] placeholder:text-[#5C5A55]/70 rounded-none focus:outline-none focus:border-[#181816]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="site-visit-phone"
                      className="block text-[12px] font-medium text-[#181816] mb-1.5"
                    >
                      Phone or WhatsApp
                    </label>
                    <input
                      id="site-visit-phone"
                      type="tel"
                      required
                      placeholder="+1 (312) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-3 text-[14px] bg-[#EFECE6]/60 border border-[#D8D2C8] text-[#181816] placeholder:text-[#5C5A55]/70 rounded-none focus:outline-none focus:border-[#181816]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label
                      htmlFor="site-visit-location"
                      className="block text-[12px] font-medium text-[#181816] mb-1.5"
                    >
                      Project Location
                    </label>
                    <input
                      id="site-visit-location"
                      type="text"
                      required
                      placeholder="Neighborhood, City"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 text-[14px] bg-[#EFECE6]/60 border border-[#D8D2C8] text-[#181816] placeholder:text-[#5C5A55]/70 rounded-none focus:outline-none focus:border-[#181816]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="site-visit-interest"
                      className="block text-[12px] font-medium text-[#181816] mb-1.5"
                    >
                      Surface Interest
                    </label>
                    <select
                      id="site-visit-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-4 py-3 text-[14px] bg-[#EFECE6]/60 border border-[#D8D2C8] text-[#181816] rounded-none focus:outline-none focus:border-[#181816]"
                    >
                      {!SURFACE_INTEREST_OPTIONS.includes(interest) && (
                        <option value={interest}>{interest}</option>
                      )}
                      {SURFACE_INTEREST_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-[13px] font-medium text-[#9A5B36]" role="alert">
                    {errorMsg}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 bg-[#1E352F] text-[#F7F5F0] text-[13px] font-medium tracking-wide rounded-none hover:bg-[#181816] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                  >
                    Schedule Free Measurement
                  </button>
                  <span className="text-[12px] text-[#5C5A55]">
                    Zero-obligation laser survey · 48-hr written BOQ
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Quiet Bottom Footer Strip */}
      <div className="bg-[#181816] text-[#F7F5F0] border-t border-[#2E2D2A]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#C7C2B8]">
          <div className="flex items-center gap-6">
            <span className="font-serif text-[16px] tracking-[0.14em] text-[#F7F5F0]">
              AURELIA SURFACES &amp; INTERIORS
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a href="#collections" className="hover:text-[#F7F5F0] transition-colors">
              Collections
            </a>
            <a href="#installations" className="hover:text-[#F7F5F0] transition-colors">
              Installations
            </a>
            <a href="#estimator" className="hover:text-[#F7F5F0] transition-colors">
              Estimator
            </a>
            <span className="tabular-nums">
              © {new Date().getFullYear()} Aurelia Architectural Surfaces
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
