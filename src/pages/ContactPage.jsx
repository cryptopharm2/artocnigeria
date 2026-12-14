import { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Navigation,
} from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../data/catalog.js';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Product Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopyAddress = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(BRAND_INFO.fullAddress).catch(() => {});
    }
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  const whatsappDirectUrl = `${BRAND_INFO.whatsappUrl}?text=${encodeURIComponent(
    `Hello ARTOC Nigeria Limited, my name is ${form.name || 'a customer'}. ${
      form.message || 'I would like to inquire about your skincare and cosmetic essentials.'
    }`
  )}`;

  return (
    <div className="bg-[#F7F5F0] min-h-screen pt-28 md:pt-32 pb-24">
      <div className="w-[92%] max-w-[1320px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl pb-12 border-b border-black/10"
        >
          <p className="text-[11px] uppercase tracking-[0.18em] text-[#606D5E]">
            CONCIERGE &amp; LAGOS SHOWROOM
          </p>
          <h1 className="mt-2 font-sans-body font-light text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] tracking-[-0.02em] text-[#242424]">
            Visit or message ARTOC Nigeria Limited.
          </h1>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[#242424]/70">
            Reach out for product recommendations, wholesale beauty inquiries, or showroom pickup at
            Trade Fair Complex, Lagos.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Business Details & WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[6px] p-7 border border-black/[0.06] space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#606D5E]">
                  CORPORATE &amp; RETAIL ADDRESS
                </p>
                <h2 className="mt-2 font-serif-brand text-2xl text-[#242424]">
                  {BRAND_INFO.fullName}
                </h2>
              </div>

              <div className="space-y-4 text-[14px] text-[#242424]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#606D5E] mt-1 shrink-0" />
                  <div>
                    <p>{BRAND_INFO.addressLine1}</p>
                    <p>{BRAND_INFO.addressLine2}</p>
                    <p>{BRAND_INFO.cityCountry}</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex items-center gap-1.5 text-[12px] text-[#606D5E] hover:text-[#242424] font-medium"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Address copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy store address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#606D5E] shrink-0" />
                  <a
                    href="tel:+2348037296570"
                    className="font-medium text-[#242424] hover:text-[#606D5E] tabular-nums"
                  >
                    {BRAND_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#606D5E] shrink-0" />
                  <span>{BRAND_INFO.hours}</span>
                </div>
              </div>

              <div className="pt-4 border-t border-black/10">
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#242424] hover:bg-[#606D5E] text-white text-[12px] uppercase tracking-[0.14em] font-medium px-6 py-3.5 rounded-[4px] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="bg-white rounded-[6px] p-6 border border-black/[0.06]">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#606D5E]">
                    STORE LOCATION MAP
                  </p>
                  <p className="text-[14px] font-medium text-[#242424]">
                    Balogun Market · Trade Fair Complex
                  </p>
                </div>
                <Navigation className="w-4 h-4 text-[#606D5E]" />
              </div>

              {/* Stylized Interactive Map Placeholder */}
              <div className="relative h-60 rounded-[4px] overflow-hidden bg-[#E7DDD0] border border-black/[0.06] flex items-center justify-center">
                <svg
                  viewBox="0 0 400 220"
                  className="absolute inset-0 w-full h-full opacity-55"
                  aria-hidden="true"
                >
                  <rect width="400" height="220" fill="#EFECE5" />
                  <path d="M0 175 L400 155" stroke="#C2CFC3" strokeWidth="14" fill="none" />
                  <path d="M0 70 L400 95" stroke="#D9D3C7" strokeWidth="6" fill="none" />
                  <path d="M120 0 L135 220" stroke="#D9D3C7" strokeWidth="8" fill="none" />
                  <path d="M275 0 L260 220" stroke="#D9D3C7" strokeWidth="6" fill="none" />
                  <rect x="155" y="95" width="85" height="48" rx="4" fill="#C2CFC3" fillOpacity="0.6" />
                </svg>

                <div className="relative z-10 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-[4px] shadow-md border border-black/10 text-center max-w-[260px]">
                  <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#242424] text-white mb-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-[12px] font-medium text-[#242424]">
                    Ekiti Plaza, Shop A13
                  </p>
                  <p className="text-[11px] text-[#242424]/70 mt-0.5">
                    Lagos-Badagry Expy, Trade Fair Complex, Lagos
                  </p>
                  <a
                    href="https://maps.google.com/?q=Balogun+Market+Trade+Fair+Complex+Lagos+Nigeria"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[11px] uppercase tracking-[0.1em] text-[#606D5E] font-medium underline underline-offset-4"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-[6px] p-7 sm:p-10 border border-black/[0.06]">
            <h2 className="font-serif-brand text-3xl text-[#242424]">Send a Concierge Message</h2>
            <p className="mt-2 text-[14px] text-[#242424]/70">
              Complete the form below to prepare your inquiry or connect instantaneously with our
              Lagos team via WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-[12px] font-medium text-[#242424] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Adaora Okafor"
                    className="w-full bg-[#F7F5F0] border border-black/10 focus:border-[#242424] rounded-[4px] px-3.5 py-2.5 text-[13.5px] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[12px] font-medium text-[#242424] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-[#F7F5F0] border border-black/10 focus:border-[#242424] rounded-[4px] px-3.5 py-2.5 text-[13.5px] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-phone" className="block text-[12px] font-medium text-[#242424] mb-1.5">
                    Phone / WhatsApp (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+234 800 000 0000"
                    className="w-full bg-[#F7F5F0] border border-black/10 focus:border-[#242424] rounded-[4px] px-3.5 py-2.5 text-[13.5px] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-[12px] font-medium text-[#242424] mb-1.5">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full bg-[#F7F5F0] border border-black/10 focus:border-[#242424] rounded-[4px] px-3.5 py-2.5 text-[13.5px] focus:outline-none"
                  >
                    <option value="Product Inquiry">Product Inquiry</option>
                    <option value="Routine Recommendation">Routine Recommendation</option>
                    <option value="Lagos Pickup & Delivery">Lagos Pickup &amp; Delivery</option>
                    <option value="Wholesale / Stockist">Wholesale / Stockist</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[12px] font-medium text-[#242424] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what skincare or cosmetics essentials you are looking for..."
                  className="w-full bg-[#F7F5F0] border border-black/10 focus:border-[#242424] rounded-[4px] px-3.5 py-2.5 text-[13.5px] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-[12px] text-red-700 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  className="bg-[#242424] hover:bg-[#141414] text-white text-[12px] uppercase tracking-[0.14em] font-medium px-7 py-3.5 rounded-[4px] transition-colors"
                >
                  Validate &amp; Prepare Inquiry
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-black/20 hover:border-[#242424] text-[#242424] text-[12px] uppercase tracking-[0.12em] font-medium px-5 py-3.5 rounded-[4px] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send via WhatsApp</span>
                </a>
              </div>

              {submitted && (
                <div className="mt-4 p-4 rounded-[4px] bg-[#C2CFC3]/35 border border-[#606D5E]/30 text-[13.5px] text-[#242424] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#606D5E] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-medium">Inquiry prepared for {form.name}.</p>
                    <p className="text-[12.5px] text-[#242424]/75 mt-0.5">
                      For fastest response from our Trade Fair Complex counter, click{' '}
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-medium text-[#242424]"
                      >
                        Send via WhatsApp
                      </a>{' '}
                      or call {BRAND_INFO.phone}.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
