import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Users, 
  FileText, 
  ExternalLink, 
  Send, 
  Layers, 
  Clock, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { 
  FOUNDING_MEMBERS, 
  MEMBERSHIP_CATEGORIES, 
  COMMITTEES, 
  IPSO_OFFICES, 
  BRAND_INFO 
} from '../data/content';

export const Membership: React.FC = () => {
  // Membership Enquiry Form state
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
    
    // Construct mailto for director@ipso.in
    const subject = encodeURIComponent(`IPSO Membership Expression of Interest: ${formData.company}`);
    const body = encodeURIComponent(
      `Company Name: ${formData.company}\n` +
      `Contact Name: ${formData.contactName}\n` +
      `Designation / Role: ${formData.role}\n` +
      `Work Email: ${formData.email}\n` +
      `Company Website: ${formData.website}\n` +
      `Category Classification: ${formData.category}\n\n` +
      `Brief Note on Interest:\n${formData.interest}\n\n` +
      `---\nSubmitted via IPSO Website Membership Portal`
    );

    window.location.href = `mailto:${IPSO_OFFICES.contact.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const steps = [
    {
      num: "01",
      title: "Express Interest",
      desc: "Submit your basic details using the enquiry form below. Keep it concise; full documentation follows."
    },
    {
      num: "02",
      title: "Category & Form A",
      desc: "The Secretariat reviews your organization, confirms the qualifying category, and issues Form A with the documentation checklist."
    },
    {
      num: "03",
      title: "Application Submission",
      desc: "Submit completed Form A alongside required supporting credentials and operational verification."
    },
    {
      num: "04",
      title: "Executive Approval",
      desc: "Application is formally reviewed and confirmed upon approval by the Core Members and both Co-Presidents."
    },
    {
      num: "05",
      title: "Formal Induction",
      desc: "Membership takes effect upon statutory fee payment and signed onboarding governance declarations."
    }
  ];

  return (
    <div className="pt-24 sm:pt-28 md:pt-36 pb-20">
      
      {/* 1. HERO / MEMBERSHIP DETAILS */}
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
            IPSO is a collective-good body, not a commercial service provider. Members join to shape the sector’s operating environment together — a stronger voice in policy, a more enabling ecosystem, and a deeper talent base. Membership is open to organisations working in the CRDMO sector that support IPSO’s objectives, and is offered under two categories.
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
            Tailored structures ensuring rigorous industry governance alongside inclusive ecosystem collaboration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {MEMBERSHIP_CATEGORIES.map((cat) => (
            <div 
              key={cat.id}
              className="p-8 rounded-3xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs hover:border-neutral-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="space-y-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#1E5F2F] font-technical">
                    {cat.subtitle}
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-900 font-sans">
                    {cat.title}
                  </h3>
                </div>

                <div className="p-4 rounded-xl bg-white border border-neutral-200/80 text-xs sm:text-sm text-neutral-700 leading-relaxed font-technical">
                  <span className="font-semibold text-neutral-900 block mb-1">Eligibility Criteria:</span>
                  {cat.criteria}
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 font-sans">
                    Category Rights & Representation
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
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-200/70">
                <a 
                  href="#become-a-member"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E5F2F] hover:text-[#164421] transition-colors"
                >
                  <span>Apply for {cat.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. BECOME A MEMBER (5-STEP PROCESS + ENQUIRY FORM) */}
      <section id="become-a-member" className="py-16 md:py-24 bg-[#FAFAFA] border-b border-neutral-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12 space-y-3">
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-900 font-sans">
              Become a Member
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              A transparent, consensus-driven admission pathway ensuring every member shares our commitment to scientific excellence and collective development.
            </p>
          </div>

          {/* 5 Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-16">
            {steps.map((step, idx) => (
              <div 
                key={idx} 
                className="p-5 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs space-y-3 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-[#1E5F2F] font-technical tracking-wider mb-2">
                    STEP {step.num}
                  </div>
                  <h3 className="text-base font-bold text-neutral-900 font-sans mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed font-technical">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className="max-w-3xl mx-auto p-6 sm:p-10 rounded-3xl bg-white border border-neutral-200 shadow-sm">
            <div className="space-y-2 mb-8">
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 font-sans">
                Membership Expression of Interest
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-technical">
                Submissions are received directly by the IPSO Secretariat ({IPSO_OFFICES.contact.email}). We aim to respond within three working days.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#1E5F2F]/5 border border-[#1E5F2F]/20 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#1E5F2F] text-white flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-neutral-900 font-sans">
                  Expression of Interest Ready
                </h4>
                <p className="text-sm text-neutral-600 font-technical max-w-md mx-auto">
                  Your email client has been prepared with your application details to {IPSO_OFFICES.contact.email}. You may also reach out directly to the Secretariat.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#1E5F2F] hover:underline font-technical"
                >
                  Edit or submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Company Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Acme Life Sciences Ltd"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Contact Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Dr. Jane Doe"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Role / Designation *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Managing Director / VP Strategy"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Work Email *
                    </label>
                    <input 
                      type="email" 
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Company Website *
                    </label>
                    <input 
                      type="url" 
                      required
                      placeholder="https://www.example.com"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-800 font-sans block">
                      Which best describes you? *
                    </label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical"
                    >
                      <option value="CRDMO company">CRDMO company (Operating entity)</option>
                      <option value="Ecosystem organisation">Ecosystem organisation (Vendor / Partner / Academia)</option>
                      <option value="Not sure">Not sure (Need Secretariat Guidance)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-800 font-sans block">
                    One line on your interest in IPSO *
                  </label>
                  <textarea 
                    rows={2}
                    required
                    placeholder="Briefly state your core interest (e.g. policy working groups, supply chain collaboration)..."
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1E5F2F] font-technical resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-neutral-900 hover:bg-[#1E5F2F] text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>Submit Expression of Interest</span>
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
            IPSO was founded by eleven of India’s leading CRDMO companies, confirmed in public launch coverage at BioAsia 2025.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOUNDING_MEMBERS.map((member) => (
            <div 
              key={member.id}
              className="p-6 rounded-2xl bg-white border border-neutral-200/90 shadow-2xs hover:shadow-sm hover:border-neutral-300 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1E5F2F] font-technical">
                      {member.category}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-900 font-sans">
                      {member.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
                  {member.description}
                </p>

                <div className="pt-2 text-xs text-neutral-500 font-technical">
                  <span className="text-neutral-400">Headquarters / Hub:</span> {member.headquarters}
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-neutral-100 flex items-center justify-end">
                <a 
                  href={member.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-[#1E5F2F] transition-colors font-technical"
                >
                  <span>Visit website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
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
            IPSO’s work is carried out through member-led committees, each focused on a part of the sector’s agenda. Members contribute their operational expertise through the working committees relevant to them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMITTEES.map((comm, idx) => (
            <div 
              key={idx}
              className="p-7 rounded-2xl bg-[#FBFBFB] border border-neutral-200/90 shadow-2xs space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-xl bg-white border border-neutral-200 flex items-center justify-center text-xs font-bold text-[#1E5F2F] font-technical shadow-2xs">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  {comm.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-technical">
                  {comm.purpose}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
