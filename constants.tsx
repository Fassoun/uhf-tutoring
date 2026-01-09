
import React from 'react';
import { BookOpen, GraduationCap, School, FileText, Compass, Users, PhoneCall, Search, PenTool, TrendingUp } from 'lucide-react';
import { PricingTier, ServiceCardProps, Testimonial, FAQItem } from './types';

export const SERVICES: ServiceCardProps[] = [
  {
    title: "Primary School",
    tag: "Foundation",
    icon: <School className="w-6 h-6" />,
    description: "Building strong habits in numeracy and literacy through patient, engaging sessions.",
    features: ["Numeracy & Literacy", "Confidence Building", "Regular Parent Updates"]
  },
  {
    title: "GCSE",
    tag: "Exam Focus",
    icon: <BookOpen className="w-6 h-6" />,
    description: "Foundation knowledge plus exam performance. I fix topic gaps and master the mark scheme.",
    features: ["Topic Gaps List", "Timed Question Drills", "Mark Scheme Technique"]
  },
  {
    title: "A-Level",
    tag: "Advanced",
    icon: <GraduationCap className="w-6 h-6" />,
    description: "Depth, precision, and past-paper mastery. Breaking down hard topics into simple steps.",
    features: ["Higher-Mark Questions", "Revision Planning", "Critical Thinking"]
  }
];

export const HOW_IT_WORKS = [
  {
    title: "Free Consultation",
    description: "A 15-minute discovery call to discuss your current grades, goals, and any specific challenges.",
    icon: <PhoneCall className="w-6 h-6" />
  },
  {
    title: "Gap Analysis",
    description: "A diagnostic test to identify exactly where your knowledge gaps are, creating a custom roadmap.",
    icon: <Search className="w-6 h-6" />
  },
  {
    title: "Structured Revision",
    description: "Lessons focused on active recall, past papers, and simplifying the hardest concepts.",
    icon: <PenTool className="w-6 h-6" />
  },
  {
    title: "Measured Progress",
    description: "Regular assessments and topic tracking to ensure you are consistently moving towards your target grade.",
    icon: <TrendingUp className="w-6 h-6" />
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "primary",
    name: "Primary School",
    price: 15,
    subtitle: "Ages 5-11",
    features: ["Expert Numeracy Support", "Literacy & Reading", "Progress Reports", "Interactive Learning"],
    recommended: false
  },
  {
    id: "gcse",
    name: "GCSE",
    price: 20,
    subtitle: "Ages 11-16",
    features: ["Exam Board Specific", "Past Paper Practice", "Topic Checklists", "Strategy & Technique"],
    recommended: false
  },
  {
    id: "alevel",
    name: "A-Level",
    price: 25,
    subtitle: "Ages 16-18",
    features: ["Deep Subject Mastery", "Advanced Problem Solving", "Exam Strategy", "Weekly Assessment"],
    recommended: false
  },
  {
    id: "ucas",
    name: "UCAS & Uni",
    price: 35,
    subtitle: "Ages 16+",
    features: ["Line-by-line Statement Review", "Interview Coaching", "Admissions Support", "1-on-1 Strategy"],
    recommended: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "I went from getting grade 3/4s to 7s in 3 months. Lessons were structured and I always knew what to revise after.",
    author: "GCSE Student (Maths)",
    tag: "Grade Improvement"
  },
  {
    quote: "My personal statement finally sounded like me. Clear edits, great structure, and realistic advice on course choices.",
    author: "UCAS Applicant (UCL Offer)",
    tag: "Higher Education"
  },
  {
    quote: "Umar has a unique way of making hard concepts seem obvious. My confidence in Science skyrocketed.",
    author: "Year 11 Student",
    tag: "Subject Support"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you tutor in person?",
    answer: "Yes — I typically tutor online via Zoom/Teams for convenience. If you require in-person sessions, I cover specific zones in London (please enquire via the contact form)."
  },
  {
    question: "Which exam boards do you cover?",
    answer: "I primarily cover Edexcel and AQA. However, since the curriculum is often similar, I can tailor lessons to any specific specification your school follows."
  },
  {
    question: "How do you track progress?",
    answer: "I use diagnostic tests, interactive topic checklists, and regular timed questions. Parents receive brief updates on focus areas every week."
  },
  {
    question: "Is there a discount for block bookings?",
    answer: "Yes, I offer discounted rates for blocks of 5 or 10 sessions. Please mention this during our free consultation call."
  }
];

export const UCAS_FEATURES = [
  {
    title: "Line-by-Line Review",
    icon: <FileText className="w-5 h-5" />,
    description: "Expert line-by-line review of your personal statement to ensure it hits the mark."
  },
  {
    title: "Course Strategy",
    icon: <Compass className="w-5 h-5" />,
    description: "I build a shortlist that fits your profile and maximises your chance of offers."
  },
  {
    title: "Interview Prep",
    icon: <Users className="w-5 h-5" />,
    description: "Mock interviews and confidence coaching tailored for your specific target course."
  }
];
