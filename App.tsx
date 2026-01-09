
import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronDown, 
  MessageCircle, 
  Phone, 
  Mail, 
  Sparkles,
  ArrowRight,
  Star,
  Zap,
  Clock,
  CircleDollarSign,
  Tag
} from 'lucide-react';
import { 
  SERVICES, 
  PRICING_TIERS, 
  TESTIMONIALS, 
  FAQS, 
  UCAS_FEATURES,
  HOW_IT_WORKS
} from './constants';

const App: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    level: 'GCSE',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Tutoring enquiry (${formData.level}) - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Support needed: ${formData.level}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `— Sent from UHF Tutoring Website`
    );
    window.location.href = `mailto:umarhassoun@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" onClick={(e) => scrollToSection(e, 'root')} className="text-2xl font-black gradient-text tracking-tighter">UHF Tutoring</a>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">About</a>
            <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">How it Works</a>
            <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Pricing</a>
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="px-5 py-2.5 bg-indigo-600 text-white rounded-full text-sm font-bold shadow-lg shadow-indigo-200 hover:scale-105 hover:bg-indigo-700 transition-all">Book Free Call</a>
          </div>
          <button onClick={(e: any) => scrollToSection(e, 'contact')} className="md:hidden text-indigo-600">
             <MessageCircle className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="root" className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-40">
           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-200 rounded-full blur-[100px]" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-100 rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-600 text-[10px] font-bold uppercase tracking-widest">
            <Sparkles className="w-3 h-3" />
            <span>London Based • Online & In-Person</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 tracking-tight leading-[1.0] lg:leading-[1.1]">
            Unlock Your <br />
            <span className="gradient-text italic">Academic Potential</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Personalised academic support designed for long-term confidence and elite exam performance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </a>
            <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="w-full sm:w-auto px-10 py-5 bg-white text-indigo-600 border border-indigo-100 rounded-2xl font-bold text-lg shadow-sm hover:bg-indigo-50 transition-all">
              How it Works
            </a>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/3 flex-shrink-0">
            <div className="relative group mx-auto max-w-[280px]">
              <div className="absolute inset-0 bg-indigo-100 rounded-[2.5rem] -rotate-6 group-hover:-rotate-3 transition-transform -z-10" />
              {/* Direct image viewing link from Google Drive ID: 12Hi8WgiQUsT1koRsKYNC8Rx5K0c1_VxO */}
              <img 
                src="https://drive.google.com/thumbnail?id=12Hi8WgiQUsT1koRsKYNC8Rx5K0c1_VxO&sz=w1000" 
                alt="Umar Hassoun" 
                className="rounded-[2.5rem] shadow-2xl object-cover w-full aspect-square border-4 border-white" 
              />
              <div className="absolute -bottom-6 -right-6 bg-white shadow-xl p-4 rounded-2xl border border-slate-100 flex items-center gap-3">
                 <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white">
                    <Star className="fill-current w-5 h-5" />
                 </div>
                 <div className="pr-4">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Expertise</p>
                    <p className="text-sm font-black text-slate-900">3+ Years Tutoring</p>
                 </div>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-2/3 space-y-8 text-center md:text-left">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Hey, I'm <span className="text-indigo-600">Umar.</span>
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed font-medium">
                Currently studying at King's College London, I founded UHF Tutoring to help students navigate the same academic hurdles I faced.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                <p className="text-slate-700 font-medium text-sm leading-relaxed">
                  I don't just teach content; I teach <strong>technique</strong>. I specialise in breaking down complex topics into simple, manageable pieces that stick.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                 <ul className="space-y-3">
                    <li className="flex items-center text-sm font-bold text-slate-700">
                      <Check className="w-4 h-4 mr-2 text-indigo-600" /> Fully DBS Vetted
                    </li>
                    <li className="flex items-center text-sm font-bold text-slate-700">
                      <Check className="w-4 h-4 mr-2 text-indigo-600" /> Mark Scheme Specialist
                    </li>
                    <li className="flex items-center text-sm font-bold text-slate-700">
                      <Check className="w-4 h-4 mr-2 text-indigo-600" /> Patient & Adaptive
                    </li>
                 </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
             <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Expert Academic Support</h2>
             <p className="text-slate-500 max-w-xl mx-auto font-medium">Structured support for every stage of your education.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((s, idx) => (
              <div key={idx} className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl hover:border-indigo-100 transition-all duration-500">
                <div className="mb-8 w-14 h-14 bg-white text-indigo-600 rounded-2xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white shadow-sm transition-all">
                  {s.icon}
                </div>
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-600 rounded-lg text-[10px] font-black uppercase mb-4">{s.tag}</span>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{s.title}</h3>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed font-medium">{s.description}</p>
                <ul className="space-y-4">
                  {s.features.map(f => (
                    <li key={f} className="flex items-center text-xs font-bold text-slate-700">
                      <Zap className="w-3 h-3 mr-2 text-indigo-400" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UCAS Section */}
      <section className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8">
             <div className="space-y-4">
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">
                  University & <br /> <span className="text-indigo-600">UCAS Strategy</span>
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                  Applying to university is a competitive game. I help you build a profile that elite institutions can't ignore, featuring <strong>line-by-line personal statement review</strong> and strategic positioning.
                </p>
             </div>
             
             {/* Offers Box */}
             <div className="bg-white p-8 rounded-[2.5rem] border border-indigo-50 shadow-sm space-y-4">
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                   <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Successful Uni Offers & Interviews</h4>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-bold text-slate-700">
                   {['Cambridge Interview', 'Bristol', 'UCL', 'KCL', 'QMUL', 'Exeter', 'Bath', 'Newcastle', 'Lancaster'].map((uni, i) => (
                      <span key={i} className="flex items-center">
                         {i > 0 && <span className="text-slate-200 mr-4 text-xs font-black">•</span>}
                         {uni}
                      </span>
                   ))}
                </div>
             </div>
          </div>
          
          <div className="lg:w-1/2 grid gap-6 w-full">
             {UCAS_FEATURES.map((feature, idx) => (
               <div key={idx} className="group p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all flex items-start gap-6">
                 <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                    {feature.icon}
                 </div>
                 <div className="space-y-1">
                    <h4 className="text-xl font-black text-slate-900">{feature.title}</h4>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">{feature.description}</p>
                 </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
             <h2 className="text-3xl md:text-5xl font-black text-slate-900">How it Works</h2>
             <p className="text-slate-500 max-w-xl mx-auto font-medium">A structured 4-step process to transform your academic results.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 relative">
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={idx} className="flex flex-col items-center text-center space-y-6 p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:bg-white hover:shadow-xl transition-all group">
                <div className="relative">
                  <div className="w-16 h-16 bg-white border-2 border-indigo-600 text-indigo-600 rounded-2xl flex items-center justify-center shadow-lg relative z-10 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-indigo-600 text-white text-[10px] font-black rounded-lg flex items-center justify-center border-4 border-slate-50 z-20">
                    0{idx + 1}
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-black text-slate-900">{step.title}</h4>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Got Questions?</h2>
            <p className="text-slate-500 font-medium">Everything you need to know about starting your journey.</p>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full px-8 py-7 flex justify-between items-center text-left hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bold text-slate-900">{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-indigo-600 transition-transform ${activeFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                <div className={`px-8 transition-all duration-300 ease-in-out ${activeFaq === idx ? 'py-8 border-t border-slate-50 opacity-100 max-h-[500px]' : 'max-h-0 opacity-0'}`}>
                  <p className="text-slate-600 leading-relaxed font-medium">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900">Transparent Pricing. <br /><span className="text-indigo-600">No Hidden Fees.</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium">Expert tuition that fits your budget. Pay only for the sessions you use with clear, upfront rates.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_TIERS.map((tier) => (
              <div 
                key={tier.id} 
                className={`relative flex flex-col p-8 rounded-[2rem] transition-all duration-500 group bg-white border border-slate-200 hover:border-indigo-100 shadow-sm`}
              >
                <div className="mb-6">
                  <h3 className="text-xl font-black text-slate-900 mb-1">{tier.name}</h3>
                  <p className={`text-[10px] font-black uppercase tracking-widest text-slate-400`}>
                    {tier.subtitle}
                  </p>
                </div>

                <div className="mb-8 flex items-baseline">
                  <span className="text-5xl font-black text-slate-900">£{tier.price}</span>
                  <span className={`text-sm font-bold ml-2 text-slate-500`}>/hour</span>
                </div>

                <ul className="flex-grow space-y-4 mb-10">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start text-xs font-bold text-slate-600">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mr-3 mt-0.5 bg-indigo-50 text-indigo-600`}>
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href="#contact" 
                  onClick={(e) => scrollToSection(e, 'contact')}
                  className={`w-full py-4 rounded-2xl font-black text-center transition-all bg-slate-50 text-slate-900 hover:bg-indigo-600 hover:text-white shadow-sm`}
                >
                  Book Session
                </a>
              </div>
            ))}
          </div>

          {/* Policy Notes */}
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 pt-8 border-t border-slate-100">
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Tag className="w-5 h-5 text-indigo-600 group-hover:text-white" />
               </div>
               <p className="text-[11px] font-bold text-slate-500 leading-tight">
                  <span className="text-slate-900 block mb-0.5 font-black uppercase tracking-wider">Bulk Discounts</span>
                  Discounts available for block bookings.
               </p>
            </div>
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <CircleDollarSign className="w-5 h-5 text-indigo-600 group-hover:text-white" />
               </div>
               <p className="text-[11px] font-bold text-slate-500 leading-tight">
                  <span className="text-slate-900 block mb-0.5 font-black uppercase tracking-wider">Negotiable Rates</span>
                  Prices can be negotiated for long-term support.
               </p>
            </div>
            <div className="flex items-center gap-4 group">
               <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                  <Clock className="w-5 h-5 text-indigo-600 group-hover:text-white" />
               </div>
               <p className="text-[11px] font-bold text-slate-500 leading-tight">
                  <span className="text-slate-900 block mb-0.5 font-black uppercase tracking-wider">Notice Period</span>
                  24-hour cancellation required for all sessions.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-black text-slate-900">Student Success Stories</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, idx) => (
              <div key={idx} className="p-10 bg-white border border-slate-100 rounded-[2.5rem] shadow-sm hover:-translate-y-2 transition-all duration-500 group">
                <div className="flex space-x-1 mb-6">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-slate-700 italic mb-8 leading-relaxed font-medium">"{t.quote}"</p>
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                   <div>
                      <p className="font-black text-slate-900">{t.author}</p>
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{t.tag}</span>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-5 gap-16 items-center">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
               <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Ready to <br /><span className="text-indigo-600">Start?</span></h2>
               <p className="text-slate-500 leading-relaxed font-medium">Fill in the form and I'll get back to you within 24 hours to schedule your free 15-minute consultation.</p>
            </div>
            
            <div className="space-y-4">
              <a href="mailto:umarhassoun@gmail.com" className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-slate-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Me</p>
                  <p className="font-bold text-slate-900">umarhassoun@gmail.com</p>
                </div>
              </a>
              <a href="tel:+447394472338" className="flex items-center space-x-4 p-5 rounded-2xl bg-white border border-slate-100 hover:border-indigo-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">WhatsApp / Call</p>
                  <p className="font-bold text-slate-900">+44 7394 472338</p>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
             <form onSubmit={handleContactSubmit} className="p-10 bg-white rounded-[3rem] shadow-2xl shadow-indigo-100/10 border border-indigo-50 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all font-medium"
                      placeholder="e.g. Alex Smith"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all font-medium"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Support Level</label>
                  <select 
                    value={formData.level}
                    onChange={(e) => setFormData({...formData, level: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all font-bold appearance-none"
                  >
                    <option>Primary School</option>
                    <option>GCSE</option>
                    <option>A-Level</option>
                    <option>UCAS Support</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Your Goals</label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all resize-none font-medium"
                    placeholder="Tell me about your current grades and target goals..."
                  />
                </div>

                <button type="submit" className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-lg shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-1 transition-all">
                  Send Enquiry
                </button>
             </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black gradient-text mb-2">UHF Tutoring</h3>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">Based in London, UK</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-xs font-black text-slate-400 uppercase tracking-widest">
             <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-indigo-600 transition-colors">About</a>
             <a href="#how-it-works" onClick={(e) => scrollToSection(e, 'how-it-works')} className="hover:text-indigo-600 transition-colors">Method</a>
             <a href="#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-indigo-600 transition-colors">Pricing</a>
             <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
          <p className="text-xs text-slate-400 font-bold">
            &copy; {new Date().getFullYear()} UHF Tutoring.
          </p>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-6 right-6 md:hidden z-50">
         <a href="#contact" onClick={(e) => scrollToSection(e, 'contact')} className="w-16 h-16 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform">
            <MessageCircle className="w-8 h-8" />
         </a>
      </div>
    </div>
  );
};

export default App;
