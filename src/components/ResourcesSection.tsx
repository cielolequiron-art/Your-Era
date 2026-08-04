import React, { useState } from 'react';
import { BookOpen, ChevronRight, FileText, Sparkles, X } from 'lucide-react';
import { AnimatedSection } from './AnimatedSection';

interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  readTime: string;
  fullContent: string;
}

const ARTICLES: Article[] = [
  {
    id: 'support-at-home-explained',
    title: 'Support at Home Explained',
    category: 'Funding & Government',
    summary: 'A clear, jargon-free breakdown of the new Support at Home program, tier classifications, and government subsidies for older Australians.',
    readTime: '5 min read',
    fullContent: 'The Australian Government’s Support at Home program brings home care, restorative care, and assistive equipment into one streamlined funding model. Families no longer need to navigate complicated tier jumps. Your dedicated Registered Nurse at Your Era helps you assess your care level, manage your package budget with zero hidden markups, and connect with allied health professionals instantly.'
  },
  {
    id: 'helping-mum-stay-independent',
    title: 'Helping Mum Stay Independent',
    category: 'Family Wellbeing',
    summary: 'Practical guidance for adult children supporting aging parents to remain safely in their own home while preserving dignity and choice.',
    readTime: '6 min read',
    fullContent: 'Maintaining independence at home is deeply tied to confidence and social connection. Small adjustments—such as consistent support team members, gentle mobility encouragement, and easy-to-use communication technology—make a profound difference. Our companion care is designed to relieve isolation while honoring your parent’s daily routine.'
  },
  {
    id: 'hospital-discharge-guide',
    title: 'Hospital Discharge Guide',
    category: 'Clinical Recovery',
    summary: 'Essential steps to ensure a smooth, safe transition from hospital back home with 24-hour nursing and rehabilitation support.',
    readTime: '4 min read',
    fullContent: 'Transitioning home after a hospital stay can be daunting for both parents and adult children. Our post-hospital recovery roadmap includes 24-hour Registered Nurse assessments, medication safety checks, home safety equipment coordination, and structured rehabilitation support to prevent readmission.'
  },
  {
    id: 'funding-guide',
    title: 'Funding Guide',
    category: 'Aged Care Finance',
    summary: 'Understanding government contributions, co-contributions, and how to transfer your existing package to Your Era in minutes.',
    readTime: '7 min read',
    fullContent: 'Switching your Home Care Package or Support at Home funding to Your Era is 100% free and seamless. You retain your entire funding level and accrued balance. We handle all paperwork with My Aged Care so your family experiences zero disruption to care.'
  },
  {
    id: 'choosing-the-right-provider',
    title: 'Choosing The Right Provider',
    category: 'Family Advice',
    summary: 'What questions to ask aged care providers regarding administrative fees, staff consistency, and clinical governance.',
    readTime: '5 min read',
    fullContent: 'Not all aged care providers are created equal. When evaluating providers, always check for hidden management surcharges, whether support staff are consistent friendly faces or rotating strangers, and if Registered Nurses oversee the care plan. Your Era proudly offers zero exit fees and complete budget transparency.'
  }
];

export const ResourcesSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);

  return (
    <AnimatedSection id="resources" className="py-20 md:py-32 bg-[#FAF9F6] border-t border-[#E8E4DC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header matching the reference screenshot */}
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#C5A059] block mb-2">
            Resources
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#1A1A1A] font-normal tracking-tight">
            Guides & Articles for Families
          </h2>
        </div>

        {/* Clean Article Cards Grid matching reference screenshot style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTICLES.map((article) => (
            <div
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="bg-white rounded-2xl p-8 border border-[#E8E4DC] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] bg-[#FAF6F0] px-3 py-1 rounded-full inline-block border border-[#E8E4DC]">
                  {article.category}
                </span>
                <h3 className="font-serif text-xl font-normal text-[#1A1A1A] group-hover:text-[#C5A059] transition-colors leading-snug">
                  {article.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed">
                  {article.summary}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F5F2ED] flex items-center justify-between text-xs font-semibold text-[#1A1A1A]">
                <span className="flex items-center space-x-1 text-[#C5A059] group-hover:translate-x-1 transition-transform">
                  <span>Read More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
                <span className="text-[#8C8275] text-[11px] font-normal">{article.readTime}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Article Reader Modal */}
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#FAF9F6] rounded-3xl max-w-2xl w-full p-8 sm:p-10 border border-[#E8E4DC] shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-6 right-6 p-2.5 rounded-full bg-[#F5F2ED] hover:bg-[#EAE7DF] text-[#1A1A1A] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059] bg-[#F5F2ED] px-3 py-1 rounded-full border border-[#E5E2D9]">
                    {activeArticle.category}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] mt-3 font-normal">
                    {activeArticle.title}
                  </h3>
                  <p className="text-xs text-[#8C8275] mt-1">{activeArticle.readTime}</p>
                </div>

                <div className="prose prose-sm text-[#555] font-light leading-relaxed space-y-4 pt-4 border-t border-[#E8E4DC]">
                  <p className="text-base text-[#1A1A1A] font-normal">
                    {activeArticle.summary}
                  </p>
                  <p>
                    {activeArticle.fullContent}
                  </p>
                  <p>
                    Navigating aged care can feel overwhelming, but you do not have to do it alone. Our Registered Nurses and care advisors are always here to provide free, confidential guidance tailored to your family.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E8E4DC] flex justify-end space-x-4">
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="px-6 py-2.5 rounded-full border border-[#D4AF37]/40 text-xs font-semibold text-[#1A1A1A] hover:bg-[#F5F2ED] transition-colors"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setActiveArticle(null)}
                    className="px-6 py-2.5 rounded-full bg-[#1A1A1A] hover:bg-[#2D2D2D] text-white text-xs font-semibold transition-colors"
                  >
                    Talk With a Care Advisor
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </AnimatedSection>
  );
};
