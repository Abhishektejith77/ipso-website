import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, FileCheck2, Mail, Send } from 'lucide-react';
import { SelectField } from '../components/SelectField';
import {
  FOUNDING_MEMBERS,
  MEMBERSHIP_CATEGORY_ROWS,
  MEMBERSHIP_CONTENT,
  COMMITTEES,
  IPSO_OFFICES,
} from '../data/content';
import { PageCapsules, CapsuleNavItem } from '../components/PageCapsules';

const MEMBERSHIP_CAPSULES: CapsuleNavItem[] = [
  { id: 'categories', label: 'Membership details' },
  { id: 'join', label: 'Become a member' },
  { id: 'our-members', label: 'Our members' },
  { id: 'committees', label: 'Committees' },
];

export const Membership: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    role: '',
    email: '',
    website: '',
    category: 'CRDMO company',
    interest: '',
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
        `One line on your interest: ${formData.interest}`
    );

    window.location.href = `mailto:${IPSO_OFFICES.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="pt-20 sm:pt-24 md:pt-28">
      {/* Page Head */}
      <section className="pt-6 pb-8 md:pb-10 bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
        <div className="px-5 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="max-w-3xl space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl sm:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1] font-sans"
            >
              Membership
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

      {/* Sticky Section Capsules */}
      <PageCapsules items={MEMBERSHIP_CAPSULES} />

      {/* 1. TWO MEMBERSHIP CATEGORIES */}
      <section id="categories" className="py-12 md:py-16 bg-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-6">
            Two membership categories
          </h2>

          {/* Responsive comparison table wrapped in crisp container */}
          <div className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <table className="w-full border-collapse text-sm sm:text-base">
              <thead className="hidden sm:table-header-group bg-[#F4F8F5] border-b border-[#1E5F2F]/15">
                <tr>
                  <th className="text-left py-3.5 px-6 text-xs sm:text-sm font-semibold text-[#1E5F2F] font-technical w-48">
                    Category
                  </th>
                  <th className="text-left py-3.5 px-5 text-xs sm:text-sm font-semibold text-neutral-700 font-technical">
                    Who it is for
                  </th>
                  <th className="text-left py-3.5 px-6 text-xs sm:text-sm font-semibold text-neutral-700 font-technical">
                    Rights
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08]">
                {MEMBERSHIP_CATEGORY_ROWS.map((row) => (
                  <tr
                    key={row.id}
                    className="block sm:table-row p-5 sm:p-0 hover:bg-[#FAFAFA] transition-colors"
                  >
                    <td className="block sm:table-cell pb-2 sm:py-5 sm:px-6 font-semibold text-neutral-900 font-sans align-top whitespace-nowrap">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#EAF3EC] text-[#1E5F2F] text-xs sm:text-sm font-semibold">
                        {row.category}
                      </span>
                    </td>
                    <td className="block sm:table-cell py-1.5 sm:py-5 sm:px-5 text-neutral-700 font-technical align-top">
                      <span className="block sm:hidden text-xs font-semibold text-neutral-500 mb-0.5">
                        Who it is for
                      </span>
                      {row.whoFor}
                    </td>
                    <td className="block sm:table-cell pt-1.5 sm:py-5 sm:px-6 text-neutral-700 font-technical align-top">
                      <span className="block sm:hidden text-xs font-semibold text-neutral-500 mb-0.5">
                        Rights
                      </span>
                      {row.rights}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans">
                Core Member eligibility
              </h3>
              <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-neutral-700 font-technical leading-relaxed">
                {MEMBERSHIP_CONTENT.coreEligibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-xs sm:text-sm text-neutral-500 font-technical pt-1">
                {MEMBERSHIP_CONTENT.admissionNote}
              </p>
            </div>

            <div className="lg:col-span-5 p-6 rounded-2xl bg-[#FAFAFA] border border-black/[0.08] space-y-3">
              <h3 className="text-lg font-semibold text-neutral-900 font-sans">Documents</h3>
              <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                {MEMBERSHIP_CONTENT.documentsNote}
              </p>
              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${IPSO_OFFICES.contact.email}?subject=Request%20Membership%20%26%20Fee%20Schedule%20and%20Form%20A`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1E5F2F] text-[#1E5F2F] hover:bg-[#EAF3EC] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span>Request Fee Schedule & Form A</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BECOME A MEMBER — Warm Peach Onboarding Band */}
      <section id="join" className="py-14 md:py-20 bg-[#FDF5F0] border-y border-[#FBC8B4]/60 scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans mb-7">
            Become a member
          </h2>

          {/* 5 Numbered Step Cards */}
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-8">
            {MEMBERSHIP_CONTENT.steps.map((step, idx) => (
              <li
                key={step.title}
                className="p-5 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col"
              >
                <span className="w-8 h-8 rounded-full bg-[#1E5F2F] text-white font-bold text-sm inline-flex items-center justify-center mb-3 font-sans">
                  {idx + 1}
                </span>
                <b className="block text-sm sm:text-base font-semibold text-neutral-900 font-sans mb-1">
                  {step.title}
                </b>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          {/* Balanced 2-Column Layout: Form Card Left + Secretariat Guidance Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 font-sans mb-5">
                Membership enquiry
              </h3>

              {submitted ? (
                <div className="p-6 rounded-xl bg-[#EAF3EC] border border-[#1E5F2F] text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                    <Check className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <p className="text-sm sm:text-base text-neutral-800 font-technical">
                    Thank you. Your email client should open to send your enquiry to {IPSO_OFFICES.contact.email}. {IPSO_OFFICES.contact.responseTarget}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-xs sm:text-sm font-semibold text-[#1E5F2F] hover:underline font-technical cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="member-company" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Company
                      </label>
                      <input
                        id="member-company"
                        type="text"
                        required
                        autoComplete="organization"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="member-contact" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Contact name
                      </label>
                      <input
                        id="member-contact"
                        type="text"
                        required
                        autoComplete="name"
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="member-role" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Role
                      </label>
                      <input
                        id="member-role"
                        type="text"
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="member-email" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Work email
                      </label>
                      <input
                        id="member-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="member-website" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Website
                      </label>
                      <input
                        id="member-website"
                        type="url"
                        placeholder="https://"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        className="w-full h-11 px-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="member-category" className="text-sm font-semibold text-neutral-900 font-sans block">
                        Which best describes you?
                      </label>
                      <SelectField
                        id="member-category"
                        value={formData.category}
                        options={['CRDMO company', 'Ecosystem organisation', 'Not sure']}
                        onChange={(val) => setFormData({ ...formData, category: val })}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="member-interest" className="text-sm font-semibold text-neutral-900 font-sans block">
                      One line on your interest
                    </label>
                    <textarea
                      id="member-interest"
                      rows={2}
                      required
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full p-3.5 rounded-xl border border-black/20 text-base sm:text-sm text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="h-11 px-6 rounded-xl bg-[#1E5F2F] hover:bg-[#174A22] text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send enquiry</span>
                    <Send className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-white border border-[#FBC8B4]/70 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B83F0A] bg-[#FDF5F0] px-3 py-1 rounded-full font-technical">
                  <FileCheck2 className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                  <span>Application Review</span>
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 font-sans">
                  What happens next
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                  The IPSO Secretariat reviews every expression of interest to confirm eligibility under Core or Associate Membership before issuing Form A and the supporting documentation checklist.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white border border-black/[0.08] shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-neutral-900 font-sans">
                  <Mail className="w-4 h-4 text-[#1E5F2F]" strokeWidth={1.5} aria-hidden="true" />
                  <span>Direct Secretariat Desk</span>
                </div>
                <a
                  href={`mailto:${IPSO_OFFICES.contact.email}`}
                  className="inline-block text-sm font-medium text-[#1E5F2F] hover:underline font-technical"
                >
                  {IPSO_OFFICES.contact.email}
                </a>
                <div className="flex items-center gap-2 text-xs text-neutral-500 font-technical pt-1">
                  <Clock className="w-3.5 h-3.5 text-neutral-400" strokeWidth={1.5} aria-hidden="true" />
                  <span>{IPSO_OFFICES.contact.responseTarget}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MEMBERS — Deep IPSO Forest Green Brand Band */}
      <section id="our-members" className="py-14 md:py-20 bg-[#164422] text-white scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white font-sans">
              Our members
            </h2>
            <p className="text-sm sm:text-base text-[#D4E8D9] font-technical">
              {MEMBERSHIP_CONTENT.membersIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {FOUNDING_MEMBERS.map((member) => (
              <a
                key={member.id}
                href={member.website}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 sm:p-5 rounded-2xl bg-white border border-white/15 hover:border-[#72B164] hover:-translate-y-0.5 transition-all flex flex-col gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.08)] group cursor-pointer"
              >
                <div className="h-16 sm:h-20 w-full rounded-xl bg-white border border-black/[0.06] px-3 py-2 flex items-center justify-center mb-1">
                  <img
                    src={member.logo}
                    alt={member.name}
                    loading="lazy"
                    className={`max-w-full w-auto object-contain ${
                      member.compact ? 'h-6 sm:h-[26px]' : 'h-8 sm:h-9'
                    }`}
                  />
                </div>
                <b className="text-sm sm:text-base font-semibold text-neutral-900 group-hover:text-[#1E5F2F] transition-colors font-sans leading-snug">
                  {member.name}
                </b>
                <span className="text-xs text-neutral-500 font-technical mt-auto pt-0.5">
                  Founding member · Core
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMMITTEES */}
      <section id="committees" className="py-14 md:py-20 bg-[#F4F3EF] scroll-mt-36">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 font-sans">
              Committees
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-technical">
              {MEMBERSHIP_CONTENT.committeesIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {COMMITTEES.map((committee, idx) => (
              <div
                key={committee.id}
                className={`p-6 rounded-2xl bg-white border border-black/[0.08] border-t-2 ${
                  idx === 1 ? 'border-t-[#F26522]/60' : 'border-t-[#1E5F2F]/60'
                } shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col space-y-2`}
              >
                <h3 className="text-lg font-semibold text-neutral-900 font-sans leading-snug">
                  {committee.name}
                </h3>
                <p className="text-sm text-neutral-600 font-technical leading-relaxed">
                  {committee.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
