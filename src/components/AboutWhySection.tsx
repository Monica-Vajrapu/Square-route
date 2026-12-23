import { Check } from 'lucide-react';
import {
  ABOUT_DATA,
  PDF_IMAGES,
  VALUE_PROPOSITIONS,
  WHY_CHOOSE_US,
} from '../data/carbonData';

export function AboutWhySection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-[#F6F7F4] border-b border-[#DCE1D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Split: About Us + Dark Monograph Value Proposition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="h-px w-6 bg-[#C6983F]" aria-hidden="true" />
                <p className="text-xs font-semibold text-[#8B6318] tracking-wide">
                  About Square Route Activated Carbon · Manufacturing Heritage Since 2008
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B261F] tracking-tight leading-[1.12]">
                {ABOUT_DATA.headline}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#3E4C46] leading-relaxed">
              {ABOUT_DATA.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Editorial Motto & Sustainability Showcase */}
            <div className="bg-white border border-[#DCE1D9] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-5 surface-elevated">
              <div className="w-32 h-24 rounded-lg border border-[#ECEFE9] bg-white p-2 flex items-center justify-center shrink-0">
                <img
                  src={PDF_IMAGES.handsCarbonSprout}
                  alt="Hands holding activated carbon with green sprout from brochure"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <p className="text-xs font-mono text-[#8B6318] font-semibold">
                  Guiding Quality Philosophy
                </p>
                <p className="font-display text-2xl font-semibold text-[#0B261F] mt-0.5 leading-snug">
                  “{ABOUT_DATA.motto}”
                </p>
                <p className="text-xs text-[#55635D] mt-1.5">
                  Manufactured to Your Specifications · Quality Monitored · Delivered Worldwide
                </p>
              </div>
            </div>
          </div>

          {/* Right: High-Contrast Dark Value Proposition Monograph Card */}
          <div className="lg:col-span-5 bg-[#0B261F] text-white rounded-xl p-7 sm:p-8 flex flex-col justify-between surface-dark-glow border border-[#164E3E]/60 shadow-xl shadow-[#061713]/15">
            <div>
              <p className="text-xs font-semibold text-[#DFB664] tracking-wide">
                Our Value Proposition
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-[1.7rem] font-semibold text-white leading-snug">
                Single-point export reliability from India.
              </h3>
              <p className="mt-2.5 text-xs sm:text-sm text-[#BFD0C9] leading-relaxed">
                Every commercial, technical, quality, and container logistics milestone managed
                under one accountable export partner.
              </p>

              <ul className="mt-6 space-y-3.5 border-t border-white/12 pt-6">
                {VALUE_PROPOSITIONS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#EEF3F0]">
                    <span className="w-5 h-5 rounded-full bg-[#DFB664]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#DFB664]" />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 pt-5 border-t border-white/12 flex items-center justify-between text-xs text-[#AFC1B9]">
              <span>FOB Indian Port &amp; CIF Global Supply</span>
              <span className="font-mono text-[#DFB664]">Up to 150 CTC</span>
            </div>
          </div>
        </div>

        {/* Bottom Grid: Why Choose Square Route Activated Carbon? (All 8 Pillars) */}
        <div className="mt-16 pt-12 border-t border-[#DCE1D9]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B261F]">
              Why Choose Square Route Activated Carbon?
            </h3>
            <span className="text-xs font-medium text-[#55635D]">
              8 Core Guarantees for International Importers &amp; Industrial Buyers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.num}
                className="bg-white border border-[#DCE1D9] hover:border-[#C6983F]/70 rounded-xl p-6 transition-all duration-200 hover:-translate-y-0.5 surface-elevated flex flex-col justify-between"
              >
                <div>
                  <span className="font-display text-2xl font-semibold text-[#C6983F]/80 tabular-nums">
                    {item.num}
                  </span>
                  <h4 className="mt-3 font-display text-base font-semibold text-[#0B261F] leading-snug">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-[#4A5852] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
