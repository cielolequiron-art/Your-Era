import { Service, SupportAtHomeLevel, TeamMember, Testimonial } from '../types';
import { IMAGES } from './images';

export const SERVICES: Service[] = [
  {
    id: 'personal-care',
    title: 'Keeping Dignity Intact',
    category: 'Confidence Every Day',
    iconName: 'UserCheck',
    heroImage: IMAGES.activeWalk,
    shortDesc: 'Discreet, respectful support that helps your loved one start and end every day with confidence, dignity, and independence.',
    fullDesc: 'We know that accepting help with personal routines requires profound trust. Our approach to personal care is never rushed, intrusive, or clinical. Our consistent, background-checked support team assists with showering, grooming, mobility, and morning or evening routines tailored to your loved one’s exact preferences—giving family members total peace of mind.',
    benefits: [
      'Registered Nurse oversight on all daily care plans',
      'Consistent support team members who understand personal habits and preferences',
      'Gentle, dignified support that protects self-esteem and independence',
      'Flexible scheduling aligned with your loved one’s natural daily rhythm'
    ],
    whoItsFor: [
      'Older parents wanting reassuring, dignified help with morning or evening routines',
      'Adult children seeking reliable, compassionate care for a parent living alone',
      'Individuals recovering strength after a stay in hospital'
    ],
    faqs: [
      {
        question: 'Can my parent keep their usual morning and evening schedule?',
        answer: 'Yes, absolutely. We adapt completely to your loved one’s natural routine rather than forcing rigid visit windows.'
      },
      {
        question: 'Will my parent have a familiar support team member each time?',
        answer: 'Yes. We prioritise genuine continuity so your parent builds a comfortable, trusting relationship with a small, dedicated support team.'
      }
    ]
  },
  {
    id: 'nursing-clinical',
    title: 'Confidence Every Day',
    category: 'Clinical Nurse Oversight',
    iconName: 'Stethoscope',
    heroImage: IMAGES.nursingCare,
    shortDesc: 'Hospital-standard clinical nursing provided safely at home by Registered Nurses—wound management, medication support, and proactive health tracking.',
    fullDesc: 'Your Era is clinically led by experienced Registered Nurses who bring hospital-level safety into the comfort of home. From complex wound management and medication administration to post-hospital recovery and proactive chronic condition monitoring, our RN team ensures Mum or Dad remains healthy, safe, and out of hospital.',
    benefits: [
      'Led directly by Registered Nurses with hospital and emergency experience',
      'Comprehensive clinical assessments and proactive health tracking',
      'Post-hospital recovery plans designed to prevent readmission',
      'Direct collaboration with your family GP, specialists, and local pharmacy'
    ],
    whoItsFor: [
      'People requiring wound care, injections, or clinical health checks',
      'Individuals managing heart health, diabetes, or mobility challenges',
      'Families seeking a rapid clinical transition home following hospital discharge'
    ],
    faqs: [
      {
        question: 'Do we need a doctor referral to start clinical nursing support?',
        answer: 'No doctor referral is required to begin. Our RNs perform an initial consultation and liaise directly with your GP.'
      },
      {
        question: 'How qualified is your clinical team?',
        answer: 'All clinical care is delivered or directly supervised by AHPRA-registered Registered Nurses with extensive community health expertise.'
      }
    ]
  },
  {
    id: 'domestic-support',
    title: 'A Home That Still Feels Like Home',
    category: 'Living Well at Home',
    iconName: 'Home',
    heroImage: IMAGES.cookingDomestic,
    shortDesc: 'Keeping life familiar, comfortable, and stress-free with light house cleaning, linen care, and fresh home-cooked meal preparation.',
    fullDesc: 'A fresh, tidy living space supports quiet joy and wellbeing. Our domestic support handles heavy or exhausting household tasks—vacuuming, dusting, linen changes, laundry, and preparing wholesome, delicious meals—so your loved one can save their energy for family visits, gardens, and hobbies.',
    benefits: [
      'Tailored household checklists tailored to your parent’s preferences',
      'Fresh, nutritious home-cooked meals made to personal dietary tastes',
      'Linen changes, laundry care, and light seasonal house upkeep',
      'Gentle, environmentally safe cleaning products for peace of mind'
    ],
    whoItsFor: [
      'Older Australians who prefer to focus their energy on life rather than heavy house chores',
      'Adult children wanting to ensure Mum or Dad’s living environment is safe and spotless',
      'Anyone regaining mobility after surgery or a joint replacement'
    ],
    faqs: [
      {
        question: 'Can your team prepare meals for special dietary requirements?',
        answer: 'Yes, our team prepares meals tailored for diabetic, low-salt, vegetarian, or texture-modified diet plans.'
      },
      {
        question: 'Is household assistance covered under government Support at Home funding?',
        answer: 'Yes, household support is a recognized service category under government-funded Support at Home packages.'
      }
    ]
  },
  {
    id: 'transport-outings',
    title: 'Freedom To Keep Living Life',
    category: 'Active Outings & Transport',
    iconName: 'Car',
    heroImage: IMAGES.transportOuting,
    shortDesc: 'Safe, comfortable door-to-door accompaniment for medical visits, grocery trips, social clubs, and coastal drives.',
    fullDesc: 'Continuing to engage with the local Adelaide community is key to living well. We offer reliable, door-to-door transport driven by friendly support team members. Whether attending a specialist medical appointment, visiting friends, attending church, or taking a scenic coastal drive, we ensure your loved one arrives calmly and comfortably.',
    benefits: [
      'Complete door-to-door accompaniment from inside the home right into the appointment',
      'Spacious, immaculate vehicles configured for comfortable mobility transfers',
      'Patient, unhurried assistance during shopping trips or medical consultations',
      'No waiting around—your driver stays or arrives promptly when needed'
    ],
    whoItsFor: [
      'Older Australians who no longer drive or feel nervous in busy Adelaide traffic',
      'Families seeking dependable transport to doctor or hospital appointments for a parent',
      'Anyone wanting to maintain active social connections, community clubs, and outings'
    ],
    faqs: [
      {
        question: 'Will your support team member wait with my parent during their appointment?',
        answer: 'Yes! Our support team member can wait in the clinic or accompany your parent inside to assist with paperwork or taking notes.'
      }
    ]
  },
  {
    id: 'gardening-maintenance',
    title: 'Keeping Your Independence',
    category: 'Home & Safety Maintenance',
    iconName: 'Trees',
    heroImage: IMAGES.gardeningLife,
    shortDesc: 'Keeping yards beautiful, gutters clear, and living spaces secure with lawn care, light repairs, and fall-prevention modifications.',
    fullDesc: 'A home and garden represent decades of cherished memories. Our gardening and home maintenance specialists handle heavy yard work, lawn mowing, pruning, gutter clearing, and safety modifications (like grab rails or ramp installations) so the family home remains safe, tidy, and secure.',
    benefits: [
      'Regular lawn mowing, weed control, and garden bed maintenance',
      'Safety hazard clearing, gutter maintenance, and pressure washing',
      'Installation of OT-recommended safety grab rails and non-slip mats',
      'Fully vetted, background-checked tradespeople managed directly by our team'
    ],
    whoItsFor: [
      'Homeowners with yards that require lifting or heavy maintenance',
      'Families wishing to implement fall-prevention modifications for an aging parent'
    ],
    faqs: [
      {
        question: 'Can you install grab rails recommended by an Occupational Therapist?',
        answer: 'Yes, we work directly with OTs to install approved safety grab rails and non-slip thresholds quickly.'
      }
    ]
  },
  {
    id: 'social-support',
    title: 'Staying Connected',
    category: 'Meaningful Companionship',
    iconName: 'HeartHandshake',
    heroImage: IMAGES.familyConnection,
    shortDesc: 'Meaningful friendship, shared hobbies, coffee visits, and community engagement built around genuine human warmth and compatibility.',
    fullDesc: 'Human connection is the heart of living well. Our companionship support is centered on genuine friendship and shared interests. Whether your loved one enjoys playing chess, walking in the park, reading books, visiting local art galleries, or simply chatting over coffee, we pair them with a compatible support team member.',
    benefits: [
      'Thoughtful matching based on shared interests, background, and personality',
      'Support with technology—smartphones, video calls, and staying in touch with grandkids',
      'Encouragement to stay active in local South Australian community clubs',
      'Relieving isolation and providing reassuring updates for interstate adult children'
    ],
    whoItsFor: [
      'Older adults seeking warm conversation and engaging outings',
      'Parents living alone who benefit from a friendly, consistent visitor',
      'Families seeking dedicated companion support for a parent’s emotional wellbeing'
    ],
    faqs: [
      {
        question: 'How do you match support team members with people we support?',
        answer: 'During our "Getting to Know You" chat, we learn about life history, hobbies, and personality to pair your parent with someone they truly connect with.'
      }
    ]
  },
  {
    id: 'respite-care',
    title: 'Peace of Mind For Families',
    category: 'Family Respite & Reassurance',
    iconName: 'ShieldHeart',
    heroImage: IMAGES.heroMorning,
    shortDesc: 'Flexible, high-quality respite support giving family caregivers time to recharge with total confidence that Mum or Dad is safe.',
    fullDesc: 'Supporting an aging parent is an act of deep love, but busy adult children and spouses need time to rest, work, and recharge. Our respite services provide flexible in-home support—from a few hours a week to overnight or weekend stays—giving family caregivers true peace of mind.',
    benefits: [
      'Flexible scheduling: daytime, evening, overnight, or weekend coverage',
      'Registered Nurse oversight and experienced senior support team members',
      'Detailed care updates for family members after every visit',
      'Relief from burnout for primary family caregivers'
    ],
    whoItsFor: [
      'Adult children or spouses who act as primary family caregivers',
      'Families needing planned or emergency respite coverage for work or travel'
    ],
    faqs: [
      {
        question: 'Is respite support available on short notice?',
        answer: 'Yes. As a clinically led team with fast response capabilities, we aim to accommodate urgent family respite requests quickly.'
      }
    ]
  },
  {
    id: 'care-management',
    title: 'A Dedicated Clinical Partner',
    category: 'Navigating Funding',
    iconName: 'Compass',
    heroImage: IMAGES.nursingCare,
    shortDesc: 'Your dedicated Registered Nurse advocate managing funding packages, allied health schedules, and transparent family updates.',
    fullDesc: 'Navigating government funding, My Aged Care assessments, and provider schedules can feel confusing and exhausting. Your Era provides a dedicated Registered Nurse Care Coordinator who advocates for your family, manages your Support at Home budget transparently, coordinates physio and OT schedules, and keeps everyone informed.',
    benefits: [
      'Dedicated Registered Nurse as your family’s single, trusted point of contact',
      'Transparent budget management with zero administrative surcharges',
      'Proactive clinical reviews to preserve health and prevent hospital admissions',
      'Real-time digital family portal updates for busy or interstate adult children'
    ],
    whoItsFor: [
      'Support at Home participants seeking clear, transparent package oversight',
      'Adult children who want an expert clinical partner advocating for their parent’s health'
    ],
    faqs: [
      {
        question: 'How often will our family receive clinical care updates?',
        answer: 'Your dedicated RN Care Coordinator provides regular updates after key milestones and is always available whenever you have a question.'
      }
    ]
  }
];

export const SUPPORT_AT_HOME_LEVELS: SupportAtHomeLevel[] = [
  {
    level: 'Class 1-3',
    title: 'Living Well with Light Support',
    estFunding: 'Up to $11,000 / year',
    description: 'Designed for older adults who remain independent but appreciate light house support, garden care, and occasional transport.',
    suitableFor: [
      'Light house upkeep and nutritious meal prep',
      'Garden care, lawn mowing, and safety checks',
      'Transport for local errands and groceries'
    ]
  },
  {
    level: 'Class 4-5',
    title: 'Confidence & Daily Living Support',
    estFunding: 'Up to $28,000 / year',
    description: 'Ideal for parents needing regular assistance with morning routines, showering, social outings, and medication prompts.',
    suitableFor: [
      'Dignified personal care and morning grooming',
      'Regular medical transport & appointment accompaniment',
      'Weekly social outings and household support'
    ]
  },
  {
    level: 'Class 6-7',
    title: 'Clinical Care & Therapy Support',
    estFunding: 'Up to $52,000 / year',
    description: 'Comprehensive support including nursing care, allied health therapy, mobility assistance, and dedicated care management.',
    suitableFor: [
      'Registered Nurse clinical care & wound management',
      'Physiotherapy & occupational therapy coordination',
      'Daily personal care & meal preparation'
    ]
  },
  {
    level: 'Class 8-10',
    title: 'Comprehensive High Care & Recovery',
    estFunding: 'Up to $78,000+ / year',
    description: 'Intensive high-level clinical care, 24/7 nursing oversight, complex respite, and multi-service coordination at home.',
    suitableFor: [
      'High-level clinical nursing & medication management',
      'Post-hospital rehabilitation & complex condition support',
      'Daily multi-visit personal care & family respite coverage'
    ]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'quan-founder',
    name: 'Quan',
    role: 'Founder & Managing Director',
    title: 'Registered Nurse (RN), Mental Health & Emergency Specialist',
    credentials: 'B.Nursing, GradDip Mental Health, SES Emergency Response',
    bio: 'Quan founded Your Era out of a conviction that families deserve complete confidence when arranging care for their aging parents. With a clinical background in emergency health, mental wellbeing, and community nursing, Quan built Your Era around trust, dignity, clear family communication, and clinical excellence.',
    quote: 'We started Your Era so families never have to worry whether Mum or Dad is safe at home. We don’t just deliver services—we become a trusted partner who treats your parents with the exact devotion we would want for our own.',
    image: IMAGES.quanFounder,
    specialties: ['Community Nursing', 'Emergency Healthcare', 'Mental Health Wellbeing', 'Healthcare Operations']
  },
  {
    id: 'shannon-crawford',
    name: 'Shannon Crawford RN',
    role: 'Clinical Director',
    title: 'Registered Nurse & Clinical Governance Lead',
    credentials: 'B.Nursing, PostGrad Clinical Governance, Mental Health Specialist',
    bio: 'Shannon leads clinical governance and nursing operations at Your Era. Drawing from extensive experience in hospital emergency units, mental health, and community health, Shannon ensures every family receives responsive, evidence-based nursing care delivered with profound human warmth.',
    quote: 'Clinical excellence and family reassurance go hand in hand. My focus is ensuring our support team provides medical precision with the gentlest human touch.',
    image: IMAGES.shannonDirector,
    specialties: ['Clinical Governance', 'Post-Hospital Discharge', 'Wound Management', 'Family Communication']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Margaret, 84',
    suburb: 'North Adelaide, SA',
    role: 'Living Independently at Home',
    quote: 'It’s my favourite day of the week.',
    story: 'After losing her husband, Margaret stopped leaving the house and lost her spark. Today, she visits the local markets every Thursday with her matched support worker, picking out fresh flowers and chatting with familiar stallholders.',
    image: IMAGES.activeWalk,
    rating: 5
  },
  {
    id: '2',
    name: 'David, 78',
    suburb: 'Adelaide Hills, SA',
    role: 'Gardening & Home Independence',
    quote: 'I feel like I still have a purpose when I see my garden bloom.',
    story: 'David wanted to maintain his beautiful garden but found the physical heavy work too much. Now, his matched support worker helps him tend to his prized white roses twice a week, keeping his home and passions alive.',
    image: IMAGES.gardeningLife,
    rating: 5
  },
  {
    id: '3',
    name: 'Sarah & Michael',
    suburb: 'Unley, SA',
    role: 'Adult Children of Helen (81)',
    quote: 'Mum smiles again. We finally have peace of mind.',
    story: 'As busy professionals juggling careers and children, we worried constantly about Mum living alone. Since Your Era stepped in with their consistent support team and live family updates, our family dinners are full of laughter again.',
    image: IMAGES.familyConnection,
    rating: 5
  }
];

export const FAQS = [
  {
    q: 'How does Your Era give our family complete peace of mind?',
    a: 'We know how stressful it is to worry about an aging parent living alone. Your Era is clinically led by Registered Nurses who supervise all care, maintain consistent support team members, and provide transparent digital updates so you always know Mum or Dad is safe, happy, and well cared for.'
  },
  {
    q: 'Can we switch to Your Era if Mum or Dad already has a Home Care Package or Support at Home funding?',
    a: 'Yes! Switching is simple, seamless, and completely free. Your parent will not lose any funding level or accrued balance. Our Care Coordination team manages all paperwork and provider transfers on your behalf without any disruption to care.'
  },
  {
    q: 'Are there any hidden fees, management surcharges, or lock-in contracts?',
    a: 'Never. We believe in earning your trust every single day. We charge zero exit fees, zero hidden management surcharges, and offer complete budget transparency.'
  },
  {
    q: 'How quickly can support begin after a hospital stay or health change?',
    a: 'We pride ourselves on rapid intake. For urgent needs, post-hospital recovery, or sudden health changes, our Registered Nurses can complete a "Getting to Know You" home consultation and begin support within 24 to 48 hours.'
  },
  {
    q: 'Which areas across South Australia do you support?',
    a: 'Your Era supports families across metropolitan Adelaide, the Adelaide Hills, coastal suburbs, and surrounding South Australian regional communities.'
  }
];

