import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Building2, 
  ArrowRight, 
  Check, 
  Send
} from 'lucide-react';
import { 
  FOUNDING_MEMBERS, 
  MEMBERSHIP_CATEGORIES, 
  MEMBERSHIP_CONTENT,
  COMMITTEES, 
  IPSO_OFFICES
} from '../data/content';

export const Membership: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    role: '',
    email: '',
    website: '',
    category: 'CRDMO company',
    interest: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`IPSO Membership: ${formData.company}`);
    const body = encodeURIComponent(
      `Company: ${formData.company}\n` +
      `Contact name: ${formData.contactName}\n` +
      `Role: ${formData.role}\n` +
      `Work email: ${formData.email}\n` +
      `Website: ${formData.website}\n` +
      `Which best describes you?: ${formData.category}\n` +
      `One line on interest: ${formData.interest}`
    );

    window.location.href = `mailto:${IPSO_OFFICES.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="pt-20 sm:pt-24 md:pt-28 pb-20">
      
      {/* 1. MEMBERSHIP DETAILS — Soft Sage Brand Header */}
      <section className="pt-6 pb-16 md:pb-24 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-4xl space-y-6">
            <motion.h1 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Membership Details
            </motion.h1>

            <motion.p 
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-normal"
            >
              {MEMBERSHIP_CONTENT.intro}
            </motion.p>
          </div>
        </div>
      </section>

      {/* 2. THE TWO MEMBERSHIP CATEGORIES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-black/[0.08]">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
            Membership Categories
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-technical">
            {MEMBERSHIP_CONTENT.categoriesIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MEMBERSHIP_CATEGORIES.map((cat) => {
            const isAssociate = cat.id === 'associate';
            return (
              <div 
                key={cat.id}
                className={`p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] border-t-2 ${
                  isAssociate ? 'border-t-[#F26522]/60' : 'border-t-[#1E5F2F]/55'
                } flex flex-col justify-between`}
              >
                <div className="space-y-6">
                  <h3 className="text-2xl font-medium text-neutral-900 font-sans">
                    {cat.title}
                  </h3>

                  <div className="space-y-1.5 text-sm text-neutral-600 leading-relaxed font-technical">
                    <div className="font-medium text-neutral-900">Eligibility</div>
                    <p>{cat.eligibility}</p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-black/[0.06]">
                    <h4 className="text-sm font-medium text-neutral-900 font-sans">
                      Benefits
                    </h4>
                    <ul className="space-y-2.5">
                      {cat.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-sm text-neutral-600 font-technical">
                          <Check className={`w-4 h-4 ${isAssociate ? 'text-[#C94A0F]' : 'text-[#1E5F2F]'} shrink-0 mt-1`} strokeWidth={1.5} aria-hidden="true" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {'note' in cat && cat.note && (
                    <p className="text-xs text-neutral-500 font-technical leading-relaxed pt-2">
                      {cat.note}
                    </p>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-black/[0.06]">
                  <a 
                    href="#become-a-member"
                    className={`inline-flex items-center gap-2 text-sm font-medium ${
                      isAssociate ? 'text-[#C94A0F]' : 'text-[#1E5F2F]'
                    } hover:text-neutral-900 transition-colors cursor-pointer`}
                  >
                    <span>Become a Member</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. BECOME A MEMBER — Warm Peach Onboarding Band */}
      <section id="become-a-member" className="py-16 md:py-24 bg-[#FDF5F0] border-y border-[#FBC8B4]/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
              Become a Member
            </h2>
          </div>

          {/* 5 Steps Grid — Vertical step rows on mobile, 5 columns on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 sm:gap-4 mb-10 sm:mb-12">
            {MEMBERSHIP_CONTENT.steps.map((stepText, idx) => {
              const cleanText = stepText.replace(/^\d+\.\s*/, '');
              const isIntakeStep = idx < 2;
              return (
                <div 
                  key={idx} 
                  className={`p-4 lg:p-5 rounded-xl bg-white border border-black/[0.08] border-l-2 lg:border-l lg:border-t-2 ${
                    isIntakeStep
                      ? 'border-l-[#F26522]/60 lg:border-t-[#F26522]/55'
                      : 'border-l-[#1E5F2F]/55 lg:border-t-[#1E5F2F]/50'
                  } flex flex-row lg:flex-col items-start gap-3.5 lg:gap-3`}
                >
                  <div className={`text-xs font-medium font-technical tabular-nums shrink-0 mt-0.5 lg:mt-0 ${
                    isIntakeStep ? 'text-[#C94A0F]' : 'text-[#1E5F2F]'
                  }`}>
                    0{idx + 1}
                  </div>
                  <p className="text-sm text-neutral-700 leading-relaxed font-technical">
                    {cleanText}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Form Card */}
          <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08]">
            {submitted ? (
              <div className="p-8 rounded-xl bg-[#FAFAFA] border border-black/[0.06] text-center space-y-4">
                <div className="w-10 h-10 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                  <Check className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-medium text-neutral-900 font-sans">
                  Submitted
                </h3>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-medium text-[#1E5F2F] hover:underline font-technical cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="member-company" className="text-xs font-medium text-neutral-700 font-sans block">
                      Company
                    </label>
                    <input 
                      id="member-company"
                      type="text" 
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="member-contact" className="text-xs font-medium text-neutral-700 font-sans block">
                      Contact name
                    </label>
                    <input 
                      id="member-contact"
                      type="text" 
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="member-role" className="text-xs font-medium text-neutral-700 font-sans block">
                      Role
                    </label>
                    <input 
                      id="member-role"
                      type="text" 
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="member-email" className="text-xs font-medium text-neutral-700 font-sans block">
                      Work email
                    </label>
                    <input 
                      id="member-email"
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="member-website" className="text-xs font-medium text-neutral-700 font-sans block">
                      Website
                    </label>
                    <input 
                      id="member-website"
                      type="url" 
                      required
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="member-category" className="text-xs font-medium text-neutral-700 font-sans block">
                      Which best describes you?
                    </label>
                    <select 
                      id="member-category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full h-11 px-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical cursor-pointer"
                    >
                      <option value="CRDMO company">CRDMO company</option>
                      <option value="Ecosystem organisation">Ecosystem organisation</option>
                      <option value="Not sure">Not sure</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="member-interest" className="text-xs font-medium text-neutral-700 font-sans block">
                    One line on interest
                  </label>
                  <textarea 
                    id="member-interest"
                    rows={2}
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full p-3.5 rounded-lg border border-black/15 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-12 sm:h-11 px-5 rounded-lg bg-[#171717] hover:bg-[#1E5F2F] text-white font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Submit</span>
                  <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. OUR MEMBERS — Deep IPSO Forest Green Brand Band */}
      <section className="py-16 md:py-24 bg-[#164422] text-white border-b border-[#1E5F2F]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10 sm:mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
              Our Members
            </h2>
            <p className="text-[#D4E8D9] text-sm sm:text-base leading-relaxed font-technical">
              {MEMBERSHIP_CONTENT.membersIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {FOUNDING_MEMBERS.map((member) => (
              <div 
                key={member.id}
                className="p-4 sm:p-6 rounded-xl bg-white border border-white/15 flex flex-col items-center justify-center text-center gap-3 sm:gap-4 shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
              >
                <div className="w-full h-12 sm:h-16 rounded-lg bg-[#F5F5F4] border border-black/[0.05] flex items-center justify-center text-neutral-400">
                  <Building2 className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="text-xs sm:text-base font-medium text-neutral-900 font-sans leading-snug">
                  {member.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMMITTEES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-neutral-900 font-sans">
            Committees
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed font-technical">
            {MEMBERSHIP_CONTENT.committeesIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMITTEES.map((committeeName, idx) => {
            const isSupplyChain = committeeName === 'Supply Chain';
            return (
              <div 
                key={idx}
                className={`p-6 rounded-xl bg-[#FAFAFA] border border-black/[0.08] border-l-2 ${
                  isSupplyChain ? 'border-l-[#F26522]/60' : 'border-l-[#1E5F2F]/50'
                } flex items-center gap-4`}
              >
                <span className={`text-xs font-medium font-technical tabular-nums ${
                  isSupplyChain ? 'text-[#C94A0F]' : 'text-[#1E5F2F]'
                }`}>
                  0{idx + 1}
                </span>
                <h3 className="text-lg font-medium text-neutral-900 font-sans">
                  {committeeName}
                </h3>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
