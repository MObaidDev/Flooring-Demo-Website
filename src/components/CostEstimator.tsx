import React, { useMemo, useState } from 'react';
import { Check, MessageSquare, PhoneCall } from 'lucide-react';
import { ESTIMATOR_SURFACES } from '../data/surfaces';

interface CostEstimatorProps {
  selectedSurfaceId: string;
  onSelectSurfaceId: (id: string) => void;
}

type ScopeMode = 'supply-only' | 'turnkey';

export const CostEstimator: React.FC<CostEstimatorProps> = ({
  selectedSurfaceId,
  onSelectSurfaceId,
}) => {
  const [areaSqFt, setAreaSqFt] = useState<number>(1450);
  const [areaInputText, setAreaInputText] = useState<string>('1450');
  const [scope, setScope] = useState<ScopeMode>('turnkey');
  const [showQuoteForm, setShowQuoteForm] = useState<boolean>(false);
  const [quoteName, setQuoteName] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteError, setQuoteError] = useState('');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  const activeSurface = useMemo(
    () =>
      ESTIMATOR_SURFACES.find((s) => s.id === selectedSurfaceId) ??
      ESTIMATOR_SURFACES[0],
    [selectedSurfaceId]
  );

  const clampedArea = Math.max(
    100,
    Math.min(10000, Number.isFinite(areaSqFt) ? areaSqFt : 100)
  );

  const calculation = useMemo(() => {
    const wastageSqFt = Math.ceil(clampedArea * (activeSurface.wastagePct / 100));
    const totalOrderSqFt = clampedArea + wastageSqFt;

    const supplyMin = totalOrderSqFt * activeSurface.supplyMinPerSqFt;
    const supplyMax = totalOrderSqFt * activeSurface.supplyMaxPerSqFt;

    const installMin =
      scope === 'turnkey' ? clampedArea * activeSurface.installMinPerSqFt : 0;
    const installMax =
      scope === 'turnkey' ? clampedArea * activeSurface.installMaxPerSqFt : 0;

    const totalMin = supplyMin + installMin;
    const totalMax = supplyMax + installMax;

    const executionDays =
      scope === 'turnkey'
        ? activeSurface.basePrepDays + Math.ceil(clampedArea / activeSurface.sqFtPerDay)
        : 3;

    return {
      wastageSqFt,
      totalOrderSqFt,
      supplyMin,
      supplyMax,
      installMin,
      installMax,
      totalMin,
      totalMax,
      executionDays,
    };
  }, [activeSurface, clampedArea, scope]);

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);

  const whatsappMessage = encodeURIComponent(
    `Hello AURELIA Trade Desk,\nI would like an exact quote for:\n- Surface: ${activeSurface.label}\n- Net Area: ${clampedArea.toLocaleString()} sq. ft. (${calculation.totalOrderSqFt.toLocaleString()} sq. ft. incl. 10% wastage)\n- Scope: ${scope === 'turnkey' ? 'Supply + Turnkey Installation' : 'Material Supply Only'}\n- Estimated Range: ${formatCurrency(calculation.totalMin)} – ${formatCurrency(calculation.totalMax)}`
  );

  const handleAreaInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setAreaInputText(raw);
    if (raw !== '') {
      const parsed = parseInt(raw, 10);
      setAreaSqFt(Math.min(10000, Math.max(100, parsed)));
    }
  };

  const handleAreaInputBlur = () => {
    const parsed = parseInt(areaInputText, 10);
    const nextArea = Number.isNaN(parsed)
      ? 100
      : Math.max(100, Math.min(10000, parsed));
    setAreaSqFt(nextArea);
    setAreaInputText(String(nextArea));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setAreaSqFt(val);
    setAreaInputText(String(val));
  };

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quoteName.trim() || quotePhone.trim().length < 7) {
      setQuoteError('Please enter your name and a valid contact phone number.');
      return;
    }
    setQuoteError('');
    setQuoteSubmitted(true);
  };

  return (
    <section
      id="estimator"
      className="py-12 sm:py-16 lg:py-24 bg-[#EFECE6] border-y border-[#E2DDD5]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-[68ch] pb-8 sm:pb-10 border-b border-[#D8D2C8]">
          <h2 className="font-serif text-[clamp(1.85rem,3.2vw,3rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#181816] text-balance">
            Square-Footage &amp; Project Cost Estimator
          </h2>
          <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.6] text-[#5C5A55]">
            Configure your surface assembly, net floor or wall area, and execution scope for an immediate specification estimate including industry-standard 10% cut wastage.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Side: Interactive Controls */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-9">
            {/* Step 1: Surface Type */}
            <div>
              <label className="block text-[13px] font-medium text-[#181816] mb-3">
                01. Select Surface Assembly
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ESTIMATOR_SURFACES.map((surface) => {
                  const isActive = surface.id === activeSurface.id;
                  return (
                    <button
                      key={surface.id}
                      type="button"
                      onClick={() => {
                        onSelectSurfaceId(surface.id);
                        setQuoteSubmitted(false);
                      }}
                      className={`px-3.5 sm:px-4 py-3 text-left border rounded-none transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A5B36] ${
                        isActive
                          ? 'bg-[#181816] text-[#F7F5F0] border-[#181816]'
                          : 'bg-[#F7F5F0] text-[#181816] border-[#D8D2C8] hover:border-[#181816]'
                      }`}
                    >
                      <span className="block text-[13px] font-medium leading-snug">
                        {surface.shortLabel}
                      </span>
                      <span
                        className={`block mt-1 text-[11px] tabular-nums ${
                          isActive ? 'text-[#D6D0C6]' : 'text-[#5C5A55]'
                        }`}
                      >
                        ${surface.supplyMinPerSqFt}–${surface.supplyMaxPerSqFt} supply / sq. ft.
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Area Size Slider + Numeric Input */}
            <div className="pt-6 border-t border-[#D8D2C8]">
              <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-4">
                <label
                  htmlFor="estimator-area-input"
                  className="text-[13px] font-medium text-[#181816]"
                >
                  02. Net Surface Area (Sq. Ft.)
                </label>
                <div className="flex items-center border border-[#181816] bg-[#F7F5F0]">
                  <input
                    id="estimator-area-input"
                    type="text"
                    inputMode="numeric"
                    value={areaInputText}
                    onChange={handleAreaInputChange}
                    onBlur={handleAreaInputBlur}
                    className="w-24 px-3 py-1.5 text-[15px] font-semibold text-[#181816] bg-transparent text-right tabular-nums focus:outline-none"
                  />
                  <span className="px-3 py-1.5 text-[12px] text-[#5C5A55] border-l border-[#E2DDD5] bg-[#EFECE6]">
                    sq. ft.
                  </span>
                </div>
              </div>

              <input
                type="range"
                aria-label="Area size in square feet"
                min={100}
                max={10000}
                step={50}
                value={clampedArea}
                onChange={handleSliderChange}
                className="aurelia-slider w-full"
              />
              <div className="mt-2.5 flex items-center justify-between text-[11px] sm:text-[12px] text-[#5C5A55] tabular-nums">
                <span>100 sq. ft.</span>
                <span>2,500 sq. ft.</span>
                <span>5,000 sq. ft.</span>
                <span>10,000 sq. ft.</span>
              </div>
            </div>

            {/* Step 3: Scope Toggle */}
            <div className="pt-6 border-t border-[#D8D2C8]">
              <span className="block text-[13px] font-medium text-[#181816] mb-3">
                03. Execution Scope
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setScope('supply-only')}
                  className={`p-4 text-left border rounded-none transition-colors duration-150 cursor-pointer ${
                    scope === 'supply-only'
                      ? 'bg-[#181816] text-[#F7F5F0] border-[#181816]'
                      : 'bg-[#F7F5F0] text-[#181816] border-[#D8D2C8] hover:border-[#181816]'
                  }`}
                >
                  <p className="text-[14px] font-medium">Material Supply Only</p>
                  <p
                    className={`mt-1 text-[12px] ${
                      scope === 'supply-only' ? 'text-[#D6D0C6]' : 'text-[#5C5A55]'
                    }`}
                  >
                    Palletized trade delivery with spec sheet &amp; adhesive schedule
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setScope('turnkey')}
                  className={`p-4 text-left border rounded-none transition-colors duration-150 cursor-pointer ${
                    scope === 'turnkey'
                      ? 'bg-[#181816] text-[#F7F5F0] border-[#181816]'
                      : 'bg-[#F7F5F0] text-[#181816] border-[#D8D2C8] hover:border-[#181816]'
                  }`}
                >
                  <p className="text-[14px] font-medium">Supply + Turnkey Installation</p>
                  <p
                    className={`mt-1 text-[12px] ${
                      scope === 'turnkey' ? 'text-[#D6D0C6]' : 'text-[#5C5A55]'
                    }`}
                  >
                    Includes substrate prep, laser leveling, sealing &amp; 10-yr warranty
                  </p>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Live Itemized Specification Breakdown */}
          <div className="lg:col-span-5 bg-[#F7F5F0] border border-[#181816] p-5 sm:p-6 lg:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#E2DDD5]">
              <h3 className="font-serif text-[24px] sm:text-[26px] font-medium text-[#181816]">
                Itemized Estimate
              </h3>
              <span className="text-[12px] font-medium text-[#9A5B36]">
                {activeSurface.label}
              </span>
            </div>

            <dl className="divide-y divide-[#E2DDD5] text-[13px] sm:text-[14px]">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#5C5A55]">Net Architectural Area</dt>
                <dd className="font-medium text-[#181816] tabular-nums whitespace-nowrap">
                  {clampedArea.toLocaleString()} sq. ft.
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#5C5A55]">
                  10% Cut &amp; Pattern Wastage Buffer
                </dt>
                <dd className="font-medium text-[#181816] tabular-nums whitespace-nowrap">
                  +{calculation.wastageSqFt.toLocaleString()} sq. ft.
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="font-medium text-[#181816]">
                  Total Material Order Quantity
                </dt>
                <dd className="font-semibold text-[#181816] tabular-nums whitespace-nowrap">
                  {calculation.totalOrderSqFt.toLocaleString()} sq. ft.
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#5C5A55]">
                  {scope === 'turnkey'
                    ? 'Estimated Site Execution Timeline'
                    : 'Estimated Warehouse Dispatch'}
                </dt>
                <dd className="font-medium text-[#181816] tabular-nums whitespace-nowrap">
                  {scope === 'turnkey'
                    ? `${calculation.executionDays} Working Days`
                    : '2 – 3 Business Days'}
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#5C5A55]">Material Supply Allocation</dt>
                <dd className="font-medium text-[#181816] tabular-nums whitespace-nowrap">
                  {formatCurrency(calculation.supplyMin)} – {formatCurrency(calculation.supplyMax)}
                </dd>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#5C5A55]">Substrate Prep &amp; Installation</dt>
                <dd className="font-medium text-[#181816] tabular-nums text-right">
                  {scope === 'turnkey'
                    ? `${formatCurrency(calculation.installMin)} – ${formatCurrency(calculation.installMax)}`
                    : 'Excluded (Supply Only)'}
                </dd>
              </div>
            </dl>

            <div className="mt-4 pt-5 border-t border-[#181816] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-4">
              <div>
                <p className="text-[12px] text-[#5C5A55]">Estimated Project Range</p>
                <p className="text-[11px] text-[#5C5A55] mt-0.5">
                  Subject to site moisture &amp; laser level verification
                </p>
              </div>
              <p className="font-serif text-[26px] sm:text-[30px] font-semibold text-[#181816] tabular-nums sm:text-right leading-none whitespace-nowrap">
                {formatCurrency(calculation.totalMin)} – {formatCurrency(calculation.totalMax)}
              </p>
            </div>

            {/* Instant Quote Actions */}
            <div className="mt-6 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`https://wa.me/13125550194?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#1E352F] text-[#F7F5F0] text-[13px] font-medium rounded-none hover:bg-[#181816] transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
                  Quote on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setShowQuoteForm((prev) => !prev);
                    setQuoteSubmitted(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#181816] text-[#181816] text-[13px] font-medium rounded-none hover:bg-[#EFECE6] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4" strokeWidth={1.5} />
                  Request Exact Callback
                </button>
              </div>

              {showQuoteForm && (
                <div className="pt-4 border-t border-[#E2DDD5]">
                  {quoteSubmitted ? (
                    <div className="p-4 bg-[#EFECE6] border border-[#1E352F] text-[13px] text-[#181816] flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#1E352F] shrink-0 mt-0.5" strokeWidth={2} />
                      <div>
                        <p className="font-medium">
                          Estimate Logged — Ref #{String(clampedArea).slice(0, 3)}A-84
                        </p>
                        <p className="mt-1 text-[#5C5A55]">
                          Our senior estimator will call {quoteName} at {quotePhone} within 2 business hours with slab batch availability for {calculation.totalOrderSqFt.toLocaleString()} sq. ft. of {activeSurface.label}.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleCallbackSubmit} className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="Your Name"
                          value={quoteName}
                          onChange={(e) => setQuoteName(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-[13px] bg-[#EFECE6] border border-[#D8D2C8] text-[#181816] placeholder:text-[#5C5A55] rounded-none focus:outline-none focus:border-[#181816]"
                        />
                        <input
                          type="tel"
                          placeholder="Phone / WhatsApp Number"
                          value={quotePhone}
                          onChange={(e) => setQuotePhone(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-[13px] bg-[#EFECE6] border border-[#D8D2C8] text-[#181816] placeholder:text-[#5C5A55] rounded-none focus:outline-none focus:border-[#181816]"
                        />
                      </div>
                      {quoteError && (
                        <p className="text-[12px] text-[#9A5B36] font-medium">
                          {quoteError}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="w-full py-2.5 bg-[#181816] text-[#F7F5F0] text-[13px] font-medium rounded-none hover:bg-[#9A5B36] transition-colors duration-150 cursor-pointer"
                      >
                        Send Estimate &amp; Request Call
                      </button>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
