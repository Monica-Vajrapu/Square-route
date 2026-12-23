import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, FileText, Trash2 } from 'lucide-react';

export interface InquiryPreset {
  tab?: 'quote' | 'sample' | 'technical';
  product?: string;
  rawMaterial?: string;
  grade?: string;
  mesh?: string;
  application?: string;
  destination?: string;
}

interface SavedInquiry {
  refId: string;
  submittedAt: string;
  type: 'quote' | 'sample' | 'technical';
  company: string;
  contactName: string;
  email: string;
  destination: string;
  productForm: string;
  rawMaterial: string;
  targetSpec: string;
  incoterm: string;
  quantity: string;
}

interface InquirySectionProps {
  preset: InquiryPreset | null;
}

const STORAGE_KEY = 'srac_submitted_inquiries_v1';

const TAB_LABELS: Record<'quote' | 'sample' | 'technical', { title: string; cta: string; subtitle: string }> = {
  quote: {
    title: 'Request a Quotation',
    cta: 'Submit Quotation Request',
    subtitle: 'Receive transparent FOB Indian port or CIF destination port pricing with matched ASTM spec sheet.',
  },
  sample: {
    title: 'Request a Lab Sample',
    cta: 'Request Evaluation Sample',
    subtitle: 'Evaluate pre-production activated carbon samples alongside a full batch Certificate of Analysis (COA).',
  },
  technical: {
    title: 'Discuss Technical Requirements',
    cta: 'Schedule Technical Review',
    subtitle: 'Work directly with our India sourcing and quality team on custom mesh, acid-wash, or chemical impregnation.',
  },
};

export function InquirySection({ preset }: InquirySectionProps) {
  const [activeTab, setActiveTab] = useState<'quote' | 'sample' | 'technical'>('quote');
  const [contactName, setContactName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [productForm, setProductForm] = useState('Granular Activated Carbon (GAC)');
  const [rawMaterial, setRawMaterial] = useState('Coconut Shell-Based');
  const [targetSpec, setTargetSpec] = useState('1100 mg/g Iodine · 8 × 30 US Mesh');
  const [packaging, setPackaging] = useState('500 kg Jumbo Bags (ISPM 15 Pallet)');
  const [incoterm, setIncoterm] = useState('CIF Destination Port');
  const [quantity, setQuantity] = useState('1 × 20ft FCL (10–12 MT)');
  const [notes, setNotes] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<SavedInquiry | null>(null);
  const [history, setHistory] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!preset) return;
    if (preset.tab) setActiveTab(preset.tab);
    if (preset.product) setProductForm(preset.product);
    if (preset.rawMaterial) setRawMaterial(preset.rawMaterial);
    if (preset.destination) setDestination(preset.destination);

    const specParts: string[] = [];
    if (preset.grade) specParts.push(preset.grade);
    if (preset.mesh) specParts.push(preset.mesh);
    if (preset.application) specParts.push(`Application: ${preset.application}`);
    if (specParts.length > 0) {
      setTargetSpec(specParts.join(' · '));
    }
    setConfirmation(null);
    setErrorMsg(null);
  }, [preset]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!contactName.trim() || !company.trim()) {
      setErrorMsg('Please enter your name and company name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }
    if (!destination.trim()) {
      setErrorMsg('Please specify your destination country or discharge port.');
      return;
    }

    const refNumber = `SRAC-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;

    const record: SavedInquiry = {
      refId: refNumber,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      type: activeTab,
      company: company.trim(),
      contactName: contactName.trim(),
      email: trimmedEmail,
      destination: destination.trim(),
      productForm,
      rawMaterial,
      targetSpec: targetSpec.trim() || 'Custom specification',
      incoterm,
      quantity: activeTab === 'sample' ? 'Lab Evaluation Sample (500 g – 2 kg)' : quantity,
    };

    const updated = [record, ...history].slice(0, 6);
    setHistory(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setConfirmation(record);
    setNotes('');
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const tabInfo = TAB_LABELS[activeTab];

  return (
    <section id="inquiry" className="py-16 lg:py-24 bg-[#061713] surface-dark-glow text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Conversion Value Statement & Saved Requests */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <span className="h-px w-6 bg-[#DFB664]" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#DFB664]">
                  One Partner · Complete Supply Chain · Global Reach
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight">
                Partner with Square Route for reliable Indian activated carbon supply.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#C4D3CC] leading-relaxed">
                Share your target Iodine number, CTC activity, US mesh range, and destination port.
                Our export desk responds with matched factory capacity, laboratory specifications, and
                transparent FOB or CIF terms.
              </p>
            </div>

            {/* Direct Commitments */}
            <dl className="pt-6 border-t border-white/12 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-white">Pre-Production Lab Samples &amp; COA</dt>
                <dd className="text-xs sm:text-sm text-[#B7C7C0] mt-0.5">
                  Verify ASTM D 4607 Iodine, D 3467 CTC, and D 3802 Hardness prior to bulk
                  production.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Flexible Order Terms</dt>
                <dd className="text-xs sm:text-sm text-[#B7C7C0] mt-0.5">
                  Agreed MOQs, private-label 25 kg or 500/1,000 kg jumbo bags, and third-party
                  pre-shipment inspection on request.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Export Documentation Included</dt>
                <dd className="text-xs sm:text-sm text-[#B7C7C0] mt-0.5">
                  Commercial Invoice, Packing List, Certificate of Origin, Batch COA, and Safety
                  Data Sheet (SDS).
                </dd>
              </div>
            </dl>

            {/* Recent Saved RFQs (localStorage) */}
            {history.length > 0 && (
              <div className="pt-6 border-t border-white/12">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold text-[#D7AE5E]">
                    Your Recent Inquiry Log ({history.length})
                  </h3>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="inline-flex items-center gap-1 text-xs text-[#9BB5AA] hover:text-white cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Clear
                  </button>
                </div>
                <ul className="space-y-2.5">
                  {history.map((item) => (
                    <li
                      key={item.refId}
                      className="p-3 rounded-lg bg-[#0E2B23] border border-white/10 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-[#D7AE5E]">{item.refId}</span>
                        <span className="text-[#9BB5AA]">{item.submittedAt}</span>
                      </div>
                      <p className="mt-1 text-white font-medium">
                        {item.productForm} · {item.destination}
                      </p>
                      <p className="text-[#B7C7C0] truncate">{item.targetSpec}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right: Interactive Tabbed Inquiry Form */}
          <div className="lg:col-span-7 bg-white text-[#111A16] rounded-2xl p-4 sm:p-8 border border-white/15 shadow-2xl shadow-black/30">
            {/* Action Mode Switcher */}
            <div
              role="tablist"
              aria-label="Inquiry type"
              className="grid grid-cols-3 gap-1 p-1 bg-[#F1F3F0] rounded-lg border border-[#E1E5DF]"
            >
              {(['quote', 'sample', 'technical'] as const).map((tab) => {
                const active = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setActiveTab(tab);
                      setConfirmation(null);
                    }}
                    className={`py-2 px-1.5 sm:px-2.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#0B261F] text-white'
                        : 'text-[#44524C] hover:text-[#0B261F]'
                    }`}
                  >
                    {tab === 'quote' ? (
                      <>
                        <span className="sm:hidden">Quote</span>
                        <span className="hidden sm:inline">Request Quote</span>
                      </>
                    ) : tab === 'sample' ? (
                      <>
                        <span className="sm:hidden">Sample</span>
                        <span className="hidden sm:inline">Request Sample</span>
                      </>
                    ) : (
                      <>
                        <span className="sm:hidden">Technical</span>
                        <span className="hidden sm:inline">Technical Desk</span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {confirmation ? (
              <div className="mt-6 py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0E3B2E] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#8D661C]">
                      Reference ID: {confirmation.refId}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0B261F]">
                      Inquiry logged for Square Route Export Desk
                    </h3>
                    <p className="mt-2 text-sm text-[#44524C] leading-relaxed">
                      Thank you, <strong>{confirmation.contactName}</strong> ({confirmation.company}
                      ). Your specification summary for <strong>{confirmation.destination}</strong>{' '}
                      has been recorded below and saved to your browser session.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#F8F9F7] border border-[#E1E5DF] rounded-lg text-xs">
                  <div>
                    <dt className="text-[#617069]">Product &amp; Feedstock</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B261F]">
                      {confirmation.productForm} · {confirmation.rawMaterial}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#617069]">Target Specification</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#0B261F]">
                      {confirmation.targetSpec}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#617069]">Volume / Incoterm</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B261F]">
                      {confirmation.quantity} ({confirmation.incoterm})
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#617069]">Reply Contact</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B261F]">{confirmation.email}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0E3B2E] hover:bg-[#081C17] rounded-md transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Submit Another Specification
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0B261F]">{tabInfo.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#55635D]">{tabInfo.subtitle}</p>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="p-3 text-xs font-medium text-[#8B1E1E] bg-[#FDF2F2] border border-[#F5C6C6] rounded-md"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-name" className="block text-xs font-medium text-[#3B4842] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="e.g. Henrik Weber"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md focus:border-[#0E3B2E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-company" className="block text-xs font-medium text-[#3B4842] mb-1">
                      Company / Organization *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Rhein Wasser Filtration GmbH"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md focus:border-[#0E3B2E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-email" className="block text-xs font-medium text-[#3B4842] mb-1">
                      Business Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md focus:border-[#0E3B2E]"
                    />
                  </div>
                  <div>
                    <label htmlFor="rfq-dest" className="block text-xs font-medium text-[#3B4842] mb-1">
                      Destination Country / Port *
                    </label>
                    <input
                      id="rfq-dest"
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="e.g. Hamburg, Germany or Jebel Ali, UAE"
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md focus:border-[#0E3B2E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="rfq-form" className="block text-xs font-medium text-[#3B4842] mb-1">
                      Product Form
                    </label>
                    <select
                      id="rfq-form"
                      value={productForm}
                      onChange={(e) => setProductForm(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md"
                    >
                      <option>Granular Activated Carbon (GAC)</option>
                      <option>Powdered Activated Carbon (PAC)</option>
                      <option>Extruded / Pelletized Activated Carbon (EAC)</option>
                      <option>Acid-Washed Carbon (AW Series)</option>
                      <option>Impregnated Carbon (IMC Series)</option>
                      <option>Super Activated Carbon (1300–2000+ IV)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="rfq-raw" className="block text-xs font-medium text-[#3B4842] mb-1">
                      Raw Material Base
                    </label>
                    <select
                      id="rfq-raw"
                      value={rawMaterial}
                      onChange={(e) => setRawMaterial(e.target.value)}
                      className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md"
                    >
                      <option>Coconut Shell-Based</option>
                      <option>Coal-Based (Bituminous)</option>
                      <option>Wood-Based</option>
                      <option>Open to Recommendation</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="rfq-spec" className="block text-xs font-medium text-[#3B4842] mb-1">
                    Target Technical Specification (Iodine / CTC / Mesh / Ash)
                  </label>
                  <input
                    id="rfq-spec"
                    type="text"
                    value={targetSpec}
                    onChange={(e) => setTargetSpec(e.target.value)}
                    placeholder="e.g. 1100 mg/g Iodine, 8×30 US Mesh, ≤3% Ash, 98% Hardness"
                    className="w-full px-3 py-2 text-sm font-mono bg-white border border-[#CBD2C8] rounded-md"
                  />
                </div>

                {activeTab !== 'technical' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="rfq-qty" className="block text-xs font-medium text-[#3B4842] mb-1">
                        Estimated Quantity
                      </label>
                      <select
                        id="rfq-qty"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#CBD2C8] rounded-md"
                      >
                        <option>Lab Sample (500 g – 2 kg)</option>
                        <option>Trial LCL (1 – 5 MT)</option>
                        <option>1 × 20ft FCL (10–12 MT)</option>
                        <option>1 × 40ft HC FCL (20–24 MT)</option>
                        <option>Annual Contract (100+ MT/yr)</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rfq-pack" className="block text-xs font-medium text-[#3B4842] mb-1">
                        Packaging Preference
                      </label>
                      <select
                        id="rfq-pack"
                        value={packaging}
                        onChange={(e) => setPackaging(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#CBD2C8] rounded-md"
                      >
                        <option>25 kg HDPE Bags (Palletised)</option>
                        <option>500 kg Jumbo Bags (ISPM 15 Pallet)</option>
                        <option>1,000 kg Jumbo Bags (FIBC 5:1)</option>
                        <option>Private Label / Buyer Branding</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rfq-term" className="block text-xs font-medium text-[#3B4842] mb-1">
                        Delivery Terms
                      </label>
                      <select
                        id="rfq-term"
                        value={incoterm}
                        onChange={(e) => setIncoterm(e.target.value)}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#CBD2C8] rounded-md"
                      >
                        <option>FOB Indian Port</option>
                        <option>CIF Destination Port</option>
                        <option>Courier (Sample Only)</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="rfq-notes" className="block text-xs font-medium text-[#3B4842] mb-1">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify third-party inspection needs, chemical impregnation targets, or private-label artwork requirements..."
                    className="w-full px-3 py-2 text-sm bg-white border border-[#CBD2C8] rounded-md"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#617069]">
                    Detailed ASTM technical data sheets are provided with every quotation.
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-sm font-semibold text-[#061713] bg-[#DFB664] hover:bg-[#E9C478] rounded-md transition-all duration-200 hover:-translate-y-px shadow-md shadow-[#DFB664]/20 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {tabInfo.cta}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
