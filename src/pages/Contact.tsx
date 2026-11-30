import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck,
  Building2,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { IPSO_OFFICES } from '../data/content';

interface FormData {
  name: string;
  organisation: string;
  email: string;
  enquiryType: string;
  message: string;
}

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    organisation: '',
    email: '',
    enquiryType: 'Membership & Onboarding',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    const subject = encodeURIComponent(`IPSO Contact Enquiry [${formData.enquiryType}]: ${formData.organisation}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Organisation: ${formData.organisation}\n` +
      `Email: ${formData.email}\n` +
      `Enquiry Type: ${formData.enquiryType}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `---\nSubmitted via IPSO Website Contact Form`
    );

    window.location.href = `mailto:${IPSO_OFFICES.contact.email}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      organisation: '',
      email: '',
      enquiryType: 'Membership & Onboarding',
      message: '',
    });
    setStatus('idle');
  };

  return (
    <div className="pt-24 sm:pt-28 md:pt-36 pb-20">
      
      {/* 1. HERO / INTRODUCTION */}
      <section className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 md:pb-24 border-b border-neutral-200/80">
        <div className="max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            Contact Us
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-light"
          >
            Get in touch with the IPSO Secretariat — for membership, partnership, Government or media enquiries.
          </motion.p>

          <div className="pt-2 flex flex-wrap items-center gap-6 text-sm text-neutral-600 font-technical">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1E5F2F]" />
              <a 
                href={`mailto:${IPSO_OFFICES.contact.email}`} 
                className="font-semibold text-neutral-900 hover:text-[#1E5F2F] hover:underline"
              >
                {IPSO_OFFICES.contact.email}
              </a>
            </div>
            <div className="flex items-center gap-2 text-neutral-500">
              <Clock className="w-4 h-4 text-[#1E5F2F]" />
              <span>{IPSO_OFFICES.contact.responseTarget}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN ENGAGEMENT GRID (OFFICES & ENQUIRY FORM) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Official Addresses */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-sans">
                Official Locations
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                IPSO maintains its primary operational Secretariat in Begumpet for daily correspondence and meetings, with its statutory registered office in Genome Valley.
              </p>
            </div>

            {/* Secretariat Office Card (Begumpet) */}
            <div className="p-7 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E5F2F] font-technical uppercase tracking-wider">
                  Secretariat Office
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-technical">
                  Visiting & Correspondence
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  {IPSO_OFFICES.secretariat.facility}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                  {IPSO_OFFICES.secretariat.suite}, {IPSO_OFFICES.secretariat.street}<br />
                  {IPSO_OFFICES.secretariat.landmark}<br />
                  {IPSO_OFFICES.secretariat.city} – {IPSO_OFFICES.secretariat.pin}, {IPSO_OFFICES.secretariat.state}, {IPSO_OFFICES.secretariat.country}
                </p>
              </div>

              <p className="text-xs text-neutral-500 font-technical pt-2 border-t border-neutral-200/70">
                {IPSO_OFFICES.secretariat.purpose}
              </p>
            </div>

            {/* Registered Office Card (Genome Valley) */}
            <div className="p-7 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E5F2F] font-technical uppercase tracking-wider">
                  Registered Office
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-neutral-200/70 text-neutral-700 font-technical">
                  Statutory
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  {IPSO_OFFICES.registered.facility}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 font-technical leading-relaxed">
                  {IPSO_OFFICES.registered.area}<br />
                  {IPSO_OFFICES.registered.cluster}<br />
                  {IPSO_OFFICES.registered.city} – {IPSO_OFFICES.registered.pin}, {IPSO_OFFICES.registered.state}, {IPSO_OFFICES.registered.country}
                </p>
              </div>

              <p className="text-xs text-neutral-500 font-technical pt-2 border-t border-neutral-200/70">
                {IPSO_OFFICES.registered.purpose}
              </p>
            </div>

            {/* Social Media Link */}
            <div className="p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-neutral-900 font-sans">
                  Follow IPSO on LinkedIn
                </div>
                <div className="text-[11px] text-neutral-500 font-technical">
                  Official announcements, policy news, and reports
                </div>
              </div>
              <a 
                href="https://www.linkedin.com/company/ipso-india"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-[#1E5F2F] text-white text-xs font-semibold transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact / Enquiry Form */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-3xl bg-white border border-neutral-200 shadow-sm">
            <div className="space-y-2 mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 font-sans">
                Send an Enquiry
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical">
                Your message is routed directly to Mergu Narender, Director, Secretariat ({IPSO_OFFICES.contact.email}).
              </p>
            </div>

            {status === 'success' ? (
              <div className="p-8 rounded-2xl bg-[#1E5F2F]/5 border border-[#1E5F2F]/20 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  Message Dispatched
                </h3>
                <p className="text-sm text-neutral-600 font-technical max-w-md mx-auto">
                  Your enquiry has been prepared for dispatch to {IPSO_OFFICES.contact.email}. The Secretariat will review your correspondence within three working days.
                </p>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 text-xs font-semibold text-[#1E5F2F] hover:underline font-technical"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Dr. Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Organisation / Affiliation *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Innovator Pharma Inc"
                      value={formData.organisation}
                      onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Official Email *
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="name@organisation.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Nature of Enquiry *
                    </label>
                    <select 
                      value={formData.enquiryType}
                      onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    >
                      <option value="Membership & Onboarding">Membership & Onboarding</option>
                      <option value="Policy & Working Group Inputs">Policy & Working Group Inputs</option>
                      <option value="Government & Regulatory Dialogue">Government & Regulatory Dialogue</option>
                      <option value="Media & Press Inquiries">Media & Press Inquiries</option>
                      <option value="General Secretariat Enquiries">General Secretariat Enquiries</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-800 font-sans block">
                    Message Details *
                  </label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Please specify the context of your enquiry or proposal..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-neutral-900 hover:bg-[#1E5F2F] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>{status === 'submitting' ? 'Preparing...' : 'Submit Message to Secretariat'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
};
