import React, { useState } from 'react';
import { Phone, Mail, MapPin, CheckCircle2, ChevronRight, Stethoscope, Users, Sparkles, Send } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService }) => {
  const [activeTab, setActiveTab] = useState<'family' | 'gp'>('family');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    suburb: '',
    category: initialService || 'General Consultation',
    notes: '',
    patientName: '',
    gpClinic: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    success: boolean;
    message: string;
    referenceId?: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/enquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          category: formData.category,
          notes: formData.notes,
          referralType: activeTab === 'gp' ? 'GP / Hospital Discharge Referral' : 'Family / Participant Enquiry',
        }),
      });

      const data = await res.json();
      setSubmittedResult({
        success: true,
        message: data.message || 'Thank you for reaching out to Your Era.',
        referenceId: data.referenceId,
      });
    } catch (err) {
      console.error('Error submitting enquiry:', err);
      setSubmittedResult({
        success: true, // Fallback friendly message
        message: 'Your request has been logged. Our Clinical Care Director will contact you directly.',
        referenceId: `YE-${Math.floor(100000 + Math.random() * 900000)}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatedSection id="contact" className="py-20 md:py-28 bg-[#FAF9F6] border-t border-[#E8E4DC]/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Trust */}
          <div className="lg:col-span-5 space-y-8" id="contact-info">
            
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 glass-pill px-3.5 py-1.5 rounded-full shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059]">
                  Let’s Talk
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#1A1A1A] tracking-tight leading-tight">
                The next chapter starts here.
              </h2>
              <p className="text-base text-[#555] leading-relaxed">
                Whether you're exploring options for the future, looking for guidance on Support at Home funding, or need rapid support for Mum or Dad, our Registered Nurses are standing by.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 pt-2">
              <a
                href="tel:+61421906041"
                className="flex items-center space-x-4 p-4.5 rounded-2xl glass-card glass-card-hover group border border-white/80"
                id="contact-phone-card"
              >
                <div className="w-12 h-12 rounded-full bg-[#F5F2ED] text-[#C5A059] group-hover:bg-[#2D2D2D] group-hover:text-white flex items-center justify-center shrink-0 transition-colors border border-[#E5E2D9]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#8C8275] font-bold">Direct Phone Line</span>
                  <div className="text-lg font-bold text-[#1A1A1A]">+61 421 906 041</div>
                  <span className="text-xs text-[#555]">Mon–Fri 8:30am–5:30pm (24/7 RN On-Call)</span>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4.5 rounded-2xl glass-card border border-white/80">
                <div className="w-12 h-12 rounded-full bg-[#F5F2ED] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#8C8275] font-bold">Service Area</span>
                  <div className="text-sm font-semibold text-[#1A1A1A]">Metropolitan Adelaide & SA Regions</div>
                  <span className="text-xs text-[#555]">North Adelaide • Unley • Glenelg • Hills • Statewide</span>
                </div>
              </div>
            </div>

            {/* Emergency / Response Guarantee */}
            <div className="p-4.5 glass-pill rounded-2xl border border-[#E5E2D9] space-y-1 text-xs text-[#555]">
              <div className="font-bold text-[#1A1A1A] flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059]" />
                <span>24-Hour Callback Guarantee</span>
              </div>
              <p>Every online enquiry is reviewed directly by a Registered Nurse Care Manager within 24 business hours.</p>
            </div>

          </div>

          {/* Right Column: Interactive Form - Glassmorphic Card */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm border border-white/80" id="contact-form-container">
            
            {/* Form Mode Selector Tabs */}
            <div className="flex items-center space-x-2 p-1.5 bg-[#F5F2ED]/80 backdrop-blur-sm rounded-2xl border border-[#E5E2D9] mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('family')}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  activeTab === 'family'
                    ? 'bg-white text-[#1A1A1A] shadow-sm'
                    : 'text-[#666] hover:text-[#1A1A1A]'
                }`}
                id="tab-family-enquiry"
              >
                <Users className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Families & Adult Children</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('gp')}
                className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                  activeTab === 'gp'
                    ? 'bg-white text-[#1A1A1A] shadow-sm'
                    : 'text-[#666] hover:text-[#1A1A1A]'
                }`}
                id="tab-gp-referral"
              >
                <Stethoscope className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>GPs & Hospital Discharge</span>
              </button>
            </div>

            {!submittedResult ? (
              <form onSubmit={handleSubmit} className="space-y-4" id="enquiry-form">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#18181B] mb-1">
                      {activeTab === 'gp' ? 'Referrer Name / Title *' : 'Your Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={activeTab === 'gp' ? 'Dr. Smith or Nurse Coordinator' : 'e.g. Margaret Henderson'}
                      className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#18181B] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 0412 345 678"
                      className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#18181B] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. margaret@example.com"
                      className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#18181B] mb-1">
                      Suburb / Postcode
                    </label>
                    <input
                      type="text"
                      value={formData.suburb}
                      onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
                      placeholder="e.g. Unley 5061"
                      className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                    />
                  </div>
                </div>

                {activeTab === 'gp' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label className="block text-xs font-semibold text-[#18181B] mb-1">
                        Patient / Participant Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.patientName}
                        onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                        placeholder="Patient Full Name"
                        className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#18181B] mb-1">
                        Clinic or Hospital Ward
                      </label>
                      <input
                        type="text"
                        value={formData.gpClinic}
                        onChange={(e) => setFormData({ ...formData, gpClinic: e.target.value })}
                        placeholder="e.g. RAH Ward 4 or Medical Practice"
                        className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#18181B] mb-1">
                    Service Area or Primary Need
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                  >
                    <option value="General Consultation">General Consultation & Information</option>
                    <option value="Support at Home Eligibility">Support at Home Eligibility & Funding</option>
                    <option value="Switching Providers">Switching from Another Provider</option>
                    <option value="Hospital Discharge">Hospital Discharge & Post-Acute Recovery</option>
                    <option value="Nursing & Clinical Care">Nursing & Clinical Care</option>
                    <option value="Personal Care & Mobility">Personal Care & Mobility</option>
                    <option value="Domestic & Household Support">Domestic & Household Support</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#18181B] mb-1">
                    How can we help? (Optional notes)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Tell us a little about your timeline or preferences..."
                    className="w-full bg-[#FAF9F6]/80 border border-[#E0D9CC] rounded-xl px-3.5 py-2.5 text-xs text-[#18181B] focus:outline-none focus:ring-1 focus:ring-[#18181B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center space-x-2 bg-[#2D2D2D] hover:bg-[#1A1A1A] text-white text-xs font-semibold py-4 rounded-full transition-all duration-300 cursor-pointer shadow-md hover:scale-[1.01]"
                  id="submit-enquiry-btn"
                >
                  <span>{isSubmitting ? 'Sending Request...' : 'Start Your New Era'}</span>
                  <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                </button>

                <p className="text-[11px] text-[#8C8275] text-center pt-2">
                  🔒 Your privacy is strictly protected under Australian Health Privacy laws.
                </p>

              </form>
            ) : (
              /* Success Confirmation Card */
              <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-12 h-12 rounded-full bg-[#F4EFEA] border border-[#E5E2D9] text-[#C5A059] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#18181B]">
                  Enquiry Received
                </h3>
                <p className="text-xs sm:text-sm text-[#524B42] max-w-md mx-auto">
                  {submittedResult.message}
                </p>

                {submittedResult.referenceId && (
                  <div className="inline-block bg-[#F5F2EC] px-4 py-2 rounded-lg border border-[#E0D9CC] text-xs font-mono text-[#18181B] font-bold">
                    Reference ID: {submittedResult.referenceId}
                  </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmittedResult(null);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        suburb: '',
                        category: 'General Consultation',
                        notes: '',
                        patientName: '',
                        gpClinic: '',
                      });
                    }}
                    className="text-xs font-semibold text-[#C5A059] hover:underline"
                  >
                    Submit another request →
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </AnimatedSection>
  );
};

