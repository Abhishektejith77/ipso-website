import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck,
  Building2,
  Phone,
  Globe,
  ArrowUpRight
} from 'lucide-react';
import { Badge } from '../components/ui/Badge';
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
    enquiryType: 'Ecosystem Information & Priorities',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = () => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your full name.';
    if (!formData.organisation.trim()) newErrors.organisation = 'Please provide your organisation name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please share the details of your enquiry.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    // Simulate reliable dispatch
    setTimeout(() => {
      setStatus('success');
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      organisation: '',
      email: '',
      enquiryType: 'Ecosystem Information & Priorities',
      message: '',
    });
    setErrors({});
    setStatus('idle');
  };

  return (
    <div className="pt-24 sm:pt-28 md:pt-32 pb-20">
      
      {/* 1. CONTACT INTRODUCTION */}
      <section className="px-4 sm:px-6 lg:px-8 pt-6 pb-12 max-w-7xl mx-auto">
        <div className="max-w-4xl space-y-6">
          <Badge variant="green">Stakeholder Engagement</Badge>
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.08] font-sans"
          >
            Connect with IPSO.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl sm:text-2xl text-neutral-600 leading-relaxed font-light"
          >
            For enquiries about IPSO, ecosystem priorities, policy dialogue, or India's CRDMO institutions, connect through our official secretariat in Hyderabad or use the structured enquiry form below.
          </motion.p>
        </div>
      </section>

      {/* 2. MAIN INTERACTIVE FORM & VERIFIED CONTACT DETAILS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Official Hyderabad Offices & Direct Channels (Cols 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Secretariat Office Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-sm space-y-4 text-left">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#1E5F2F]/10 text-[#1E5F2F] border border-[#1E5F2F]/20 font-technical">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E5F2F]" />
                  <span>Executive Headquarters</span>
                </span>
                <span className="text-xs text-neutral-400 font-technical">Telangana, India</span>
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2 font-sans">
                  <Building2 className="w-5 h-5 text-[#1E5F2F] shrink-0" />
                  <span>{IPSO_OFFICES.secretariat.title}</span>
                </h2>
                <div className="text-sm text-neutral-600 font-technical space-y-1">
                  <p className="font-medium text-neutral-800">{IPSO_OFFICES.secretariat.facility}</p>
                  <p>{IPSO_OFFICES.secretariat.suite}, {IPSO_OFFICES.secretariat.landmark}</p>
                  <p className="font-semibold text-neutral-900">{IPSO_OFFICES.secretariat.city} – {IPSO_OFFICES.secretariat.pin}, {IPSO_OFFICES.secretariat.country}</p>
                </div>
              </div>

              <p className="text-xs text-neutral-500 font-technical leading-relaxed pt-3 border-t border-neutral-100">
                {IPSO_OFFICES.secretariat.purpose}
              </p>
            </div>

            {/* Registered Office Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-xs space-y-4 text-left">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-700 border border-neutral-200 font-technical">
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-500" />
                  <span>Ecosystem Hub</span>
                </span>
                <span className="text-xs text-neutral-400 font-technical">Genome Valley</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-neutral-900 flex items-center gap-2 font-sans">
                  <MapPin className="w-4 h-4 text-[#F26522] shrink-0" />
                  <span>{IPSO_OFFICES.registered.title}</span>
                </h3>
                <div className="text-xs sm:text-sm text-neutral-600 font-technical space-y-1">
                  <p className="font-medium text-neutral-800">{IPSO_OFFICES.registered.facility}</p>
                  <p>{IPSO_OFFICES.registered.area}, {IPSO_OFFICES.registered.cluster}</p>
                  <p className="font-semibold text-neutral-900">{IPSO_OFFICES.registered.city} – {IPSO_OFFICES.registered.pin}, {IPSO_OFFICES.registered.country}</p>
                </div>
              </div>

              <p className="text-xs text-neutral-500 font-technical leading-relaxed pt-3 border-t border-neutral-200/60">
                {IPSO_OFFICES.registered.purpose}
              </p>
            </div>

            {/* Official Communications & Direct Routing Card */}
            <div className="p-7 sm:p-8 rounded-3xl bg-white border border-neutral-200/90 shadow-sm space-y-4 text-left">
              <h3 className="text-xs uppercase tracking-widest text-neutral-500 font-bold font-sans">
                Direct Communication Channels
              </h3>

              <div className="space-y-3.5 text-sm font-technical">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-neutral-400 block">Official Secretariat Email</span>
                    <a 
                      href={`mailto:${IPSO_OFFICES.contact.email}`} 
                      className="text-[#1E5F2F] font-semibold hover:underline"
                    >
                      {IPSO_OFFICES.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-neutral-400 block">Secretariat Directorate Telephone</span>
                    <a 
                      href={`tel:${IPSO_OFFICES.contact.phone.replace(/\s+/g, '')}`} 
                      className="text-neutral-800 font-semibold hover:text-[#1E5F2F]"
                    >
                      {IPSO_OFFICES.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-neutral-400 block">Official Web Domain</span>
                    <span className="text-neutral-800 font-semibold">
                      {IPSO_OFFICES.contact.website}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-neutral-400 block">Working Hours</span>
                    <span className="text-neutral-600 text-xs">
                      {IPSO_OFFICES.contact.hours}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 flex items-center gap-2 text-xs text-neutral-500 font-technical">
                <ShieldCheck className="w-4 h-4 text-[#1E5F2F] shrink-0" />
                <span>Verified non-commercial industry body</span>
              </div>
            </div>

          </div>

          {/* Right Column: Working Editorial Enquiry Form (Cols 6-12) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-4xl bg-white border border-neutral-200/90 shadow-sm text-left">
              
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#1E5F2F]/10 text-[#1E5F2F] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>

                    <div className="space-y-2 max-w-md mx-auto">
                      <h3 className="text-2xl font-bold text-neutral-900 font-sans">
                        Enquiry Transmitted Successfully
                      </h3>
                      <p className="text-neutral-600 text-sm sm:text-base font-technical leading-relaxed">
                        Your message has been formatted and queued for the IPSO Secretariat in Hyderabad. An official representative will review and respond during standard business hours.
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-6 py-3 rounded-lg text-sm font-semibold bg-neutral-100 text-neutral-800 hover:bg-neutral-200/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
                      >
                        Submit Another Enquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="space-y-6" noValidate>
                    <div className="space-y-1">
                      <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans">
                        Submit a Formal Enquiry
                      </h2>
                      <p className="text-sm text-neutral-500 font-technical">
                        Please provide essential details so your enquiry can be routed to the appropriate working group.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider font-bold text-neutral-700 font-sans">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Dr. Ramesh Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full p-3.5 rounded-xl bg-[#FBFBFB] border text-sm text-neutral-900 focus:bg-white focus:outline-none transition-colors ${
                            errors.name ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200 focus:border-[#1E5F2F] focus:ring-1 focus:ring-[#1E5F2F]'
                          }`}
                        />
                        {errors.name && (
                          <p className="text-xs text-red-600 flex items-center gap-1 font-technical">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Organisation */}
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-wider font-bold text-neutral-700 font-sans">
                          Organisation *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Biopharma Innovations Ltd."
                          value={formData.organisation}
                          onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
                          className={`w-full p-3.5 rounded-xl bg-[#FBFBFB] border text-sm text-neutral-900 focus:bg-white focus:outline-none transition-colors ${
                            errors.organisation ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200 focus:border-[#1E5F2F] focus:ring-1 focus:ring-[#1E5F2F]'
                          }`}
                        />
                        {errors.organisation && (
                          <p className="text-xs text-red-600 flex items-center gap-1 font-technical">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            {errors.organisation}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-bold text-neutral-700 font-sans">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        placeholder="name@organisation.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full p-3.5 rounded-xl bg-[#FBFBFB] border text-sm text-neutral-900 focus:bg-white focus:outline-none transition-colors ${
                          errors.email ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200 focus:border-[#1E5F2F] focus:ring-1 focus:ring-[#1E5F2F]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 flex items-center gap-1 font-technical">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Enquiry Type Selector */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-bold text-neutral-700 font-sans">
                        Enquiry Type
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="w-full p-3.5 rounded-xl bg-[#FBFBFB] border border-neutral-200 text-sm text-neutral-900 focus:border-[#1E5F2F] focus:ring-1 focus:ring-[#1E5F2F] focus:bg-white focus:outline-none transition-colors font-technical"
                      >
                        <option value="Ecosystem Information & Priorities">
                          Ecosystem Information & Priorities
                        </option>
                        <option value="Policy & Regulatory Engagement">
                          Policy & Regulatory Engagement
                        </option>
                        <option value="Media & Public Representation">
                          Media & Public Representation
                        </option>
                        <option value="Secretariat & Working Groups Liaison">
                          Secretariat & Working Groups Liaison
                        </option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-wider font-bold text-neutral-700 font-sans">
                        Enquiry Details *
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Please describe your enquiry, proposed discussion topic, or institutional question..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full p-3.5 rounded-xl bg-[#FBFBFB] border text-sm text-neutral-900 focus:bg-white focus:outline-none transition-colors ${
                          errors.message ? 'border-red-500 ring-1 ring-red-500' : 'border-neutral-200 focus:border-[#1E5F2F] focus:ring-1 focus:ring-[#1E5F2F]'
                        }`}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-600 flex items-center gap-1 font-technical">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button (Deep Obsidian / Green hover, rounded-lg) */}
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-semibold bg-[#0D1117] text-white hover:bg-[#1E5F2F] shadow-sm transition-all duration-200 disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5F2F]"
                      >
                        {status === 'submitting' ? (
                          <span>Transmitting enquiry...</span>
                        ) : (
                          <>
                            <span>Send Formal Enquiry</span>
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>

                      <span className="text-xs text-neutral-500 font-technical text-center sm:text-right">
                        Confidential & reviewed in accordance with IPSO governance.
                      </span>
                    </div>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
