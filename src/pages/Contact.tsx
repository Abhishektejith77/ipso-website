import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, Check } from 'lucide-react';
import { IPSO_OFFICES } from '../data/content';

interface FormData {
  name: string;
  organisation: string;
  email: string;
  enquiryType: string;
  message: string;
}

export const Contact: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    organisation: '',
    email: '',
    enquiryType: 'Membership',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    const subject = encodeURIComponent(
      `IPSO Enquiry [${formData.enquiryType}]: ${formData.organisation || formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
        `Organisation: ${formData.organisation}\n` +
        `Email: ${formData.email}\n` +
        `Enquiry about: ${formData.enquiryType}\n\n` +
        `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${IPSO_OFFICES.contact.email}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  const handleReset = () => {
    setFormData({
      name: '',
      organisation: '',
      email: '',
      enquiryType: 'Membership',
      message: '',
    });
    setStatus('idle');
  };

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      {/* 1. CONTACT HEADER */}
      <section className="bg-[#F4F8F5] pt-6 pb-10 md:pb-12 border-b border-[#1E5F2F]/15">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Contact Us
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
            >
              {IPSO_OFFICES.contact.intro}
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. FORM LEFT & OFFICE CARDS RIGHT */}
      <section className="py-12 md:py-16 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h2 className="text-xl font-semibold text-neutral-900 font-sans mb-5">
                Send us a message
              </h2>

              {status === 'success' ? (
                <div className="p-6 rounded-xl bg-[#EAF3EC] border border-[#1E5F2F] text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="text-sm sm:text-base text-neutral-800 font-technical">
                    Thank you. Your email client should open to send your message to {IPSO_OFFICES.contact.email}. {IPSO_OFFICES.contact.responseTarget}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs sm:text-sm font-semibold text-[#1E5F2F] hover:underline font-technical cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-org" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Organisation
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        autoComplete="organization"
                        value={formData.organisation}
                        onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-enquiry" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Enquiry about
                      </label>
                      <select
                        id="contact-enquiry"
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical cursor-pointer"
                      >
                        <option value="Membership">Membership</option>
                        <option value="Partnership">Partnership</option>
                        <option value="Government">Government</option>
                        <option value="Media">Media</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-sm font-semibold text-neutral-900 font-sans block">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="h-11 px-6 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                  >
                    <span>{status === 'submitting' ? 'Preparing...' : 'Send message'}</span>
                    <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            {/* Direct Contact & Offices */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2">
                <h2 className="text-lg font-semibold text-neutral-900 font-sans">Email</h2>
                <p className="text-base font-medium font-technical">
                  <a
                    href={`mailto:${IPSO_OFFICES.contact.email}`}
                    className="text-[#1E5F2F] hover:underline"
                  >
                    {IPSO_OFFICES.contact.email}
                  </a>
                </p>
                <p className="text-sm text-neutral-600 font-technical">
                  {IPSO_OFFICES.contact.responseTarget}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#FDF5F0] border border-[#FBC8B4]/70 space-y-2">
                <h2 className="text-lg font-semibold text-[#B83F0A] font-sans">
                  {IPSO_OFFICES.secretariat.title}
                </h2>
                <p className="text-sm text-neutral-700 font-technical leading-relaxed">
                  {IPSO_OFFICES.secretariat.address}
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2">
                <h2 className="text-lg font-semibold text-[#1E5F2F] font-sans">
                  {IPSO_OFFICES.registered.title}
                </h2>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                  {IPSO_OFFICES.registered.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
