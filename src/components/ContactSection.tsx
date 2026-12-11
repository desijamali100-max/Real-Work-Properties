import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Home,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CLIENT_INFO, HERO_VILLA_IMAGE, PROPERTIES } from '../data/properties';
import { ScrollReveal, smoothScrollToId } from './ScrollReveal';

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
  focusTrigger: number;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection({
  selectedTopic,
  onTopicChange,
  focusTrigger,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    topic: string;
    message: string;
  } | null>(null);
  const [showFormHighlight, setShowFormHighlight] = useState(false);

  useEffect(() => {
    if (focusTrigger > 0) {
      setShowFormHighlight(true);
      const input = document.getElementById('contact-name');
      input?.focus();
      const timer = window.setTimeout(() => setShowFormHighlight(false), 1800);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      topic: selectedTopic,
      message: message.trim(),
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setEmail('');
    setMessage('');
    setErrors({});
  };

  const scrollToForm = () => {
    smoothScrollToId('consultation-form', 88);
    const nameInput = document.getElementById('contact-name');
    window.setTimeout(() => nameInput?.focus(), 550);
  };

  return (
    <section id="contact" className="bg-[#F8F5EE] pb-14 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <ScrollReveal>
          {/* Dark Forest Green CTA Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-[#16362B] text-[#FAF8F3] shadow-[0_18px_42px_-16px_rgba(17,42,32,0.5)]">
            <div className="hidden md:block absolute inset-y-0 right-0 w-[44%] pointer-events-none">
              <img
                src={HERO_VILLA_IMAGE}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#16362B] via-[#16362B]/75 to-transparent" />
            </div>

            <div className="relative z-10 px-5 py-7 sm:px-10 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-start sm:items-center gap-4 max-w-xl">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border border-[#D1AE65]/35 bg-[#1E4436]/80 flex items-center justify-center shrink-0 text-[#D1AE65]">
                  <Home className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl sm:text-[2rem] leading-snug text-white">
                    Let’s Find Your Dream Property
                  </h2>
                  <p className="mt-1 text-sm text-[#D6D3C8]">
                    Property selling &amp; real estate consultancy across Hyderabad and Pakistan.
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-stretch sm:items-start md:items-center shrink-0 md:mr-10 lg:mr-28">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center justify-center gap-2.5 liquid-glass-btn-light text-[#17382B] text-sm font-semibold px-6 py-3 rounded-full cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D1AE65]"
                >
                  <span>Get Free Consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={CLIENT_INFO.phoneHref}
                  className="mt-2.5 inline-flex items-center justify-center gap-1.5 text-xs font-medium text-[#E5DFD0] hover:text-[#D1AE65] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D1AE65]" aria-hidden="true" />
                  <span>{CLIENT_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Consultation & Direct Contact Card */}
        <ScrollReveal delay={0.08}>
          <div
            id="consultation-form"
            className={`bg-white rounded-2xl border transition-all duration-300 p-5 sm:p-10 shadow-[0_8px_28px_-12px_rgba(23,56,43,0.1)] ${
              showFormHighlight
                ? 'border-[#B68F46] ring-2 ring-[#B68F46]/25'
                : 'border-[#EAE4D7]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Info with Real Work Properties Contact Details */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#6D6557] mb-1.5">
                    Contact &amp; Consultancy
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[1.9rem] text-[#1A211D] leading-snug">
                    Connect With {CLIENT_INFO.businessName}
                  </h3>
                  <p className="mt-2 text-sm text-[#454D47] leading-relaxed">
                    Visit our office or reach us directly for property selling, valuation advice,
                    and real estate consultancy across Hyderabad and Pakistan.
                  </p>
                </div>

                {/* Client Contact Details List */}
                <div className="space-y-3 pt-1 text-sm text-[#353C37]">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#997432] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{CLIENT_INFO.location}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone
                      className="w-4 h-4 text-[#997432] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={CLIENT_INFO.phoneHref}
                      className="hover:text-[#17382B] font-semibold tabular-nums transition-colors"
                    >
                      {CLIENT_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail
                      className="w-4 h-4 text-[#997432] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={CLIENT_INFO.emailHref}
                      className="hover:text-[#17382B] font-medium transition-colors break-all"
                    >
                      {CLIENT_INFO.email}
                    </a>
                  </div>
                </div>

                {/* Mobile-Optimized Action Grid */}
                <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 pt-1">
                  <a
                    href={CLIENT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-xs font-medium px-4 py-3 sm:py-2.5 rounded-xl cursor-pointer whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#D1AE65]" aria-hidden="true" />
                    <span>WhatsApp {CLIENT_INFO.whatsappDisplay}</span>
                  </a>

                  <a
                    href={CLIENT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 liquid-glass-btn-light text-[#17382B] text-xs font-medium px-3.5 py-2.5 rounded-xl cursor-pointer whitespace-nowrap"
                  >
                    <span>Facebook</span>
                  </a>

                  <a
                    href={CLIENT_INFO.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 liquid-glass-btn-light text-[#17382B] text-xs font-medium px-3.5 py-2.5 rounded-xl cursor-pointer whitespace-nowrap"
                  >
                    <span>TikTok</span>
                  </a>
                </div>

                <div className="rounded-xl bg-[#F8F5EE] border border-[#E6DEC9] p-3.5 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#17382B]">
                    <Info className="w-4 h-4 text-[#997432] shrink-0" aria-hidden="true" />
                    <span>Web Form Validation Preview</span>
                  </div>
                  <p className="text-xs text-[#5A625C] leading-relaxed">
                    Form validation runs locally in your browser. After submitting, you can send
                    your inquiry directly via WhatsApp or email.
                  </p>
                </div>
              </div>

              {/* Right Validated Form */}
              <div className="lg:col-span-7">
                {submittedData ? (
                  <div className="rounded-xl bg-[#F2EDE2] border border-[#DFD6C2] p-5 sm:p-8 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="w-6 h-6 text-[#17382B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <h4 className="font-serif text-xl text-[#1A211D]">
                          Inquiry Prepared
                        </h4>
                        <p className="mt-1 text-sm text-[#454D47]">
                          Thank you, <span className="font-semibold">{submittedData.name}</span>.
                          Your consultation details for{' '}
                          <span className="font-semibold">{submittedData.topic}</span> are ready.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 pt-1">
                      <a
                        href={`${CLIENT_INFO.whatsappHref}?text=${encodeURIComponent(
                          `Assalam-o-Alaikum Real Work Properties,\nName: ${submittedData.name}\nEmail: ${submittedData.email}\nTopic: ${submittedData.topic}\nMessage: ${submittedData.message}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-5 py-2.5 rounded-xl cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${CLIENT_INFO.email}?subject=${encodeURIComponent(
                          `Property Inquiry: ${submittedData.topic}`
                        )}&body=${encodeURIComponent(
                          `Name: ${submittedData.name}\nEmail: ${submittedData.email}\n\n${submittedData.message}`
                        )}`}
                        className="inline-flex items-center justify-center gap-2 liquid-glass-btn-light text-[#17382B] text-sm font-medium px-5 py-2.5 rounded-xl cursor-pointer"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center justify-center gap-2 liquid-glass-btn-light text-[#454D47] text-sm font-medium px-4 py-2.5 rounded-xl cursor-pointer"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#1D2420] mb-1.5"
                        >
                          Full Name <span className="text-[#997432]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Enter your full name"
                          aria-invalid={Boolean(errors.name)}
                          className={`w-full rounded-xl border bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D2420] placeholder:text-[#8E877A] focus:outline-none focus:ring-2 focus:ring-[#17382B]/25 transition-colors ${
                            errors.name ? 'border-red-600' : 'border-[#E2DAC8] focus:border-[#17382B]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-700" role="alert">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#1D2420] mb-1.5"
                        >
                          Email Address <span className="text-[#997432]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="you@domain.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full rounded-xl border bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D2420] placeholder:text-[#8E877A] focus:outline-none focus:ring-2 focus:ring-[#17382B]/25 transition-colors ${
                            errors.email
                              ? 'border-red-600'
                              : 'border-[#E2DAC8] focus:border-[#17382B]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-700" role="alert">
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#1D2420] mb-1.5"
                      >
                        Property or Consultancy Service
                      </label>
                      <select
                        id="contact-topic"
                        value={selectedTopic}
                        onChange={(e) => onTopicChange(e.target.value)}
                        className="w-full rounded-xl border border-[#E2DAC8] bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D2420] focus:outline-none focus:border-[#17382B] focus:ring-2 focus:ring-[#17382B]/25 cursor-pointer"
                      >
                        <option value="General Buying Consultation">
                          General Buying Consultation
                        </option>
                        <option value="Property Selling & Valuation">
                          Property Selling &amp; Valuation
                        </option>
                        <option value="Real Estate Consultancy">
                          Real Estate Consultancy
                        </option>
                        {PROPERTIES.map((prop) => (
                          <option
                            key={prop.id}
                            value={`${prop.title} — ${prop.location}`}
                          >
                            {prop.title} ({prop.location} · {prop.priceLabel})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#1D2420] mb-1.5"
                      >
                        Message <span className="text-[#997432]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => {
                          setMessage(e.target.value);
                          if (errors.message)
                            setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Share your preferred area in Latifabad/Hyderabad, PKR budget, or property selling details..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full rounded-xl border bg-[#FAF8F3] px-4 py-3 text-sm text-[#1D2420] placeholder:text-[#8E877A] focus:outline-none focus:ring-2 focus:ring-[#17382B]/25 transition-colors resize-y ${
                          errors.message
                            ? 'border-red-600'
                            : 'border-[#E2DAC8] focus:border-[#17382B]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs text-[#6D6557]">
                        Direct phone &amp; WhatsApp: {CLIENT_INFO.phoneDisplay}
                      </span>
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 liquid-glass-btn-primary text-[#FAF8F3] text-sm font-medium px-7 py-3.5 sm:py-3 rounded-xl cursor-pointer whitespace-nowrap"
                      >
                        <Send className="w-4 h-4 text-[#D1AE65]" aria-hidden="true" />
                        <span>Submit Consultation Request</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
