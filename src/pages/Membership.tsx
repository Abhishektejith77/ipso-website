import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  Send, 
  CheckCircle
} from 'lucide-react';
import { 
  FOUNDING_MEMBERS, 
  MEMBERSHIP_CATEGORIES, 
  MEMBERSHIP_CONTENT,
  COMMITTEES, 
  IPSO_OFFICES
} from '../data/content';

export const Membership: React.FC = () => {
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
    <div className="pt-24 sm:pt-28 md:pt-36 pb-20">
      
      {/* 1. MEMBERSHIP DETAILS */}
      <section className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-16 md:pb-24 border-b border-neutral-200/80">
        <div className="max-w-4xl space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 leading-[1.1] font-sans"
          >
            Membership Details
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg sm:text-2xl text-neutral-700 leading-relaxed font-light"
          >
            {MEMBERSHIP_CONTENT.intro}
          </motion.p>
        </div>
      </section>

      {/* 2. THE TWO MEMBERSHIP CATEGORIES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Membership Categories
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            {MEMBERSHIP_CONTENT.categoriesIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MEMBERSHIP_CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className="p-8 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:border-neutral-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-neutral-900 font-sans">
                  {cat.title}
                </h3>

                <div className="p-4 rounded-xl bg-white border border-neutral-200/80 text-xs sm:text-sm text-neutral-700 leading-relaxed font-technical">
                  <span className="font-semibold text-neutral-900 block mb-1">Eligibility:</span>
                  {cat.eligibility}
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-sans">
                    Benefits
                  </h4>
                  <ul className="space-y-2.5">
                    {cat.benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 font-technical">
                        <CheckCircle2 className="w-4 h-4 text-[#1E5F2F] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {'note' in cat && cat.note && (
                  <p className="text-xs text-neutral-600 font-technical leading-relaxed pt-2">
                    {cat.note}
                  </p>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-200/70">
                <a 
                  href="#become-a-member"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5F2F] hover:text-[#164421] transition-colors"
                >
                  <span>Become a Member</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BECOME A MEMBER (PROCESS + FORM) */}
      <section id="become-a-member" className="py-16 md:py-24 bg-[#FAFAFA] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Become a Member
            </h2>
          </div>

          {/* 5 Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
            {MEMBERSHIP_CONTENT.steps.map((stepText, idx) => (
              <div 
                key={idx} 
                className="p-5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs flex flex-col justify-between"
              >
                <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-technical">
                  {stepText}
                </p>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="max-w-3xl mx-auto p-6 sm:p-10 rounded-3xl bg-white border border-neutral-200 shadow-sm">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#1E5F2F]/5 border border-[#1E5F2F]/20 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-neutral-900 font-sans">
                  Submitted
                </h4>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#1E5F2F] hover:underline font-technical"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Company
                    </label>
                    <input 
                      type="text" 
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Contact name
                    </label>
                    <input 
                      type="text" 
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Role
                    </label>
                    <input 
                      type="text" 
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Work email
                    </label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Website
                    </label>
                    <input 
                      type="url" 
                      required
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Which best describes you?
                    </label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    >
                      <option value="CRDMO company">CRDMO company</option>
                      <option value="Ecosystem organisation">Ecosystem organisation</option>
                      <option value="Not sure">Not sure</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-800 font-sans block">
                    One line on interest
                  </label>
                  <textarea 
                    rows={2}
                    required
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-neutral-900 hover:bg-[#1E5F2F] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Submit</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. OUR MEMBERS (11 FOUNDING MEMBERS GRID) */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 border-b border-neutral-200/80">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Our Members
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            {MEMBERSHIP_CONTENT.membersIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {FOUNDING_MEMBERS.map((member) => (
            <div 
              key={member.id}
              className="p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs hover:shadow-sm hover:border-[#1E5F2F]/40 transition-all flex flex-col items-center justify-center text-center gap-4"
            >
              <div className="w-full h-16 rounded-lg bg-[#F7F7F7] border border-dashed border-neutral-200 flex items-center justify-center text-neutral-400">
                <Building2 className="w-6 h-6 opacity-60" />
              </div>

              <h3 className="text-sm sm:text-base font-bold text-neutral-900 font-sans">
                {member.name}
              </h3>
            </div>
          ))}
        </div>
      </section>

      {/* 5. COMMITTEES */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
            Committees
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
            {MEMBERSHIP_CONTENT.committeesIntro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMITTEES.map((committeeName, idx) => (
            <div 
              key={idx}
              className="p-7 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs flex items-center gap-4"
            >
              <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-xs font-bold text-[#1E5F2F] font-technical shadow-2xs shrink-0">
                0{idx + 1}
              </div>
              <h3 className="text-lg font-bold text-neutral-900 font-sans">
                {committeeName}
              </h3>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
