import { Check } from 'lucide-react';
import {
  ABOUT_DATA,
  PDF_IMAGES,
  VALUE_PROPOSITIONS,
  WHY_CHOOSE_US,
} from '../data/carbonData';

export function AboutWhySection() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-[#E1E5DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Split: About Us + Our Value Proposition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#8D661C] tracking-wide mb-2">
                About Square Route Activated Carbon · Manufacturing Heritage Since 2008
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B261F] tracking-tight">
                {ABOUT_DATA.headline}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[#44524C] leading-relaxed">
              {ABOUT_DATA.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E1E5DF] flex flex-col sm:flex-row sm:items-center gap-4">
              <img
                src={PDF_IMAGES.handsCarbonSprout}
                alt="Hands holding activated carbon with green sprout from brochure"
                referrerPolicy="no-referrer"
                className="w-28 h-20 object-contain rounded-lg border border-[#E1E5DF] bg-white p-1.5 shrink-0"
              />
              <div>
                <p className="text-xs font-mono text-[#8D661C] font-semibold">
                  Guiding Quality Philosophy
                </p>
                <p className="font-display text-xl font-bold text-[#0B261F] mt-0.5">
                  “{ABOUT_DATA.motto}”
                </p>
                <p className="text-xs text-[#55635D] mt-1">
                  Manufactured to Your Specifications · Quality Monitored · Delivered Worldwide
                </p>
              </div>
            </div>
          </div>

          {/* Right: Our Value Proposition Card */}
          <div className="lg:col-span-5 bg-[#F8F9F7] border border-[#E1E5DF] rounded-xl p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#8D661C] tracking-wide">
              Our Value Proposition
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#0B261F]">
              Single-point export reliability from India.
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#55635D] leading-relaxed">
              Every commercial, technical, and logistics milestone handled under one accountable
              partner.
            </p>

            <ul className="mt-6 space-y-3.5 border-t border-[#E1E5DF] pt-5">
              {VALUE_PROPOSITIONS.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#1F2C26]">
                  <Check className="w-4 h-4 text-[#0E3B2E] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Grid: Why Choose Square Route Activated Carbon? (All 8 Points) */}
        <div className="mt-14 pt-12 border-t border-[#E1E5DF]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl font-bold text-[#0B261F]">
              Why Choose Square Route Activated Carbon?
            </h3>
            <span className="text-xs text-[#617069]">
              8 Core Guarantees for International Importers &amp; Industrial Buyers
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.num}
                className="bg-[#F8F9F7] border border-[#E1E5DF] rounded-xl p-5 space-y-2"
              >
                <span className="font-mono text-xs font-semibold text-[#8D661C]">{item.num}.</span>
                <h4 className="font-display text-base font-bold text-[#0B261F]">{item.title}</h4>
                <p className="text-xs sm:text-sm text-[#4A5852] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
