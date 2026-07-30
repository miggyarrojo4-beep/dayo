import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Mail, MapPin, Phone, MessageSquare, ChevronRight, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Pricing Page ---
export const Pricing = () => {
  const plans = [
    {
      name: "Casual Player",
      price: "Free",
      desc: "Perfect for occasional games.",
      features: ["Standard booking rates", "7-day advance booking", "Community access", "Digital invoices"],
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Elite Member",
      price: "₱1,500",
      period: "/ month",
      desc: "The professional choice for serious athletes.",
      features: ["20% off all court bookings", "14-day priority booking", "Free towel & locker service", "Monthly guest passes", "Member-only tournaments"],
      cta: "Join Elite",
      highlight: true
    },
    {
      name: "Club Pro",
      price: "₱4,000",
      period: "/ month",
      desc: "Ultimate access for teams and coaches.",
      features: ["35% off all court bookings", "30-day ultra-priority booking", "Equipment storage storage", "Free guest access", "Coaching clinic priority"],
      cta: "Go Pro",
      highlight: false
    }
  ];

  return (
    <div className="pt-32 pb-32 max-w-7xl mx-auto px-8">
      <div className="text-center max-w-3xl mx-auto mb-24 space-y-6">
        <Badge className="bg-neutral-100 text-neutral-500 font-black text-[10px] uppercase tracking-widest border-none px-4 py-2">Pricing Plans</Badge>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">ELEVATE YOUR <br />GAME</h1>
        <p className="text-xl text-neutral-500 font-medium leading-relaxed">
          Choose the membership that fits your play style. Save more and play more with our club benefits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {plans.map((plan, i) => (
          <Card key={i} className={cn(
            "rounded-[48px] border-none p-10 flex flex-col h-full transition-all duration-500 hover:scale-[1.02]",
            plan.highlight ? "bg-neutral-900 text-white shadow-3xl" : "bg-neutral-50 text-neutral-900"
          )}>
            <div className="mb-10 space-y-4">
              <h3 className="text-3xl font-black tracking-tight">{plan.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black tracking-tighter">{plan.price}</span>
                {plan.period && <span className={cn("font-bold text-sm uppercase tracking-widest", plan.highlight ? "text-neutral-400" : "text-neutral-500")}>{plan.period}</span>}
              </div>
              <p className={cn("font-medium", plan.highlight ? "text-neutral-400" : "text-neutral-500")}>{plan.desc}</p>
            </div>

            <div className="flex-1 space-y-6 mb-12">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex items-center gap-4">
                  <div className={cn("w-6 h-6 rounded-full flex items-center justify-center shrink-0", plan.highlight ? "bg-white/10" : "bg-white")}>
                    <Check className={cn("w-3.5 h-3.5", plan.highlight ? "text-emerald-400" : "text-emerald-500")} />
                  </div>
                  <span className={cn("font-bold text-sm", plan.highlight ? "text-neutral-200" : "text-neutral-700")}>{feature}</span>
                </div>
              ))}
            </div>

            <Button className={cn(
              "h-20 rounded-[28px] font-black text-xl transition-all",
              plan.highlight ? "bg-white text-neutral-900 hover:bg-neutral-100" : "bg-neutral-900 text-white hover:bg-neutral-800 shadow-xl"
            )}>
              {plan.cta}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

// --- About Page ---
export const About = () => {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <div className="space-y-10">
            <Badge className="bg-neutral-100 text-neutral-500 font-black text-[10px] uppercase tracking-widest border-none px-4 py-2">Our Story</Badge>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">WHERE PASSION MEETS THE COURT</h1>
            <p className="text-xl text-neutral-500 font-medium leading-relaxed">
              Founded in 2024, Dayo's Kitchen Pickleball Court was built with one goal: to provide Calauag, Quezon with a premier dedicated pickleball venue. We believe every player, from casual beginners to tournament enthusiasts, deserves a high-grade court experience.
            </p>
            <div className="flex gap-12">
              <div>
                <p className="text-5xl font-black tracking-tighter mb-2">4</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-400">Pickleball Courts</p>
              </div>
              <div>
                <p className="text-5xl font-black tracking-tighter mb-2">5k+</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-400">Players</p>
              </div>
              <div>
                <p className="text-5xl font-black tracking-tighter mb-2">99%</p>
                <p className="text-xs font-black uppercase tracking-widest text-neutral-400">Satisfaction</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-[64px] overflow-hidden bg-neutral-100 shadow-3xl">
              <img src="https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=2090&auto=format&fit=crop" className="w-full h-full object-cover" alt="About" />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-neutral-900 rounded-[48px] p-10 flex flex-col justify-center text-white hidden md:flex">
              <p className="text-4xl font-black leading-none mb-4">EST.<br />2024</p>
              <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Calauag, Quezon</p>
            </div>
          </div>
        </div>

        <div className="bg-neutral-50 rounded-[64px] p-24 text-center space-y-10">
          <h2 className="text-5xl font-black tracking-tighter">OUR MISSION</h2>
          <p className="text-3xl text-neutral-900 font-bold max-w-4xl mx-auto leading-tight italic">
            "To foster a vibrant community of pickleball enthusiasts by providing world-class court facilities, welcoming hospitality, and unmatched game services in Quezon."
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Contact Page ---
export const Contact = () => {
  return (
    <div className="pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <div className="space-y-6">
              <Badge className="bg-neutral-100 text-neutral-500 font-black text-[10px] uppercase tracking-widest border-none px-4 py-2">Contact Us</Badge>
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">GET IN <br />TOUCH</h1>
              <p className="text-xl text-neutral-500 font-medium leading-relaxed max-w-md">
                Have questions about our courts or memberships? We're here to help you get on the court.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 rounded-3xl bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-black tracking-tight mb-1">Our Location</h4>
                  <p className="text-neutral-500 font-medium">Brgy. Mulay, Calauag, Quezon, Philippines</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 rounded-3xl bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-black tracking-tight mb-1">Phone</h4>
                  <p className="text-neutral-500 font-medium">+63 917 123 4567</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 rounded-3xl bg-neutral-100 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-black tracking-tight mb-1">Email</h4>
                  <p className="text-neutral-500 font-medium">hello@dayoskitchen.com</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="rounded-[48px] border-none shadow-3xl p-12 bg-white">
            <CardContent className="p-0 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-neutral-400">First Name</label>
                  <input type="text" className="w-full h-16 px-6 rounded-2xl border-neutral-100 bg-neutral-50 font-bold focus:border-neutral-900 outline-none transition-all" />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Last Name</label>
                  <input type="text" className="w-full h-16 px-6 rounded-2xl border-neutral-100 bg-neutral-50 font-bold focus:border-neutral-900 outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Email Address</label>
                <input type="email" className="w-full h-16 px-6 rounded-2xl border-neutral-100 bg-neutral-50 font-bold focus:border-neutral-900 outline-none transition-all" />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-neutral-400">Message</label>
                <textarea className="w-full h-40 p-6 rounded-2xl border-neutral-100 bg-neutral-50 font-bold focus:border-neutral-900 outline-none transition-all resize-none"></textarea>
              </div>
              <Button className="w-full h-20 bg-neutral-900 text-white rounded-3xl font-black text-xl hover:scale-105 transition-all">
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

// --- FAQ Page ---
export const FAQ = () => {
  const faqs = [
    { q: "How do I book a court?", a: "You can book directly through our website by selecting a pickleball court, choosing your date/time slot, and completing the payment via GCash or Cash." },
    { q: "What is the cancellation policy?", a: "Cancellations made 24 hours before the reservation time are eligible for a full refund or rescheduling." },
    { q: "Do you provide pickleball paddles and balls?", a: "Yes! High-grade pickleball balls are included free with court bookings. Paddles are also available for rent at our counter." },
    { q: "Can I host a pickleball tournament or group event?", a: "Yes! Please reach out to us through the contact form for court reservations, private events, and tournament hostings." },
    { q: "Is parking available at Dayo's Kitchen?", a: "Yes, we have safe parking spaces available on-site for our players and guests." }
  ];

  return (
    <div className="pt-32 pb-32 max-w-4xl mx-auto px-8">
      <div className="text-center mb-24 space-y-6">
        <Badge className="bg-neutral-100 text-neutral-500 font-black text-[10px] uppercase tracking-widest border-none px-4 py-2">Help Center</Badge>
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.85]">COMMON <br />QUESTIONS</h1>
      </div>

      <div className="space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="p-8 bg-neutral-50 rounded-[40px] border border-neutral-100 space-y-4">
            <div className="flex items-start gap-4">
              <HelpCircle className="w-6 h-6 text-neutral-400 mt-1 shrink-0" />
              <h3 className="text-2xl font-black tracking-tight">{faq.q}</h3>
            </div>
            <p className="text-neutral-500 font-medium text-lg leading-relaxed pl-10">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Legal Pages ---
export const Legal = ({ title }: { title: string }) => {
  return (
    <div className="pt-32 pb-32 max-w-3xl mx-auto px-8">
      <h1 className="text-6xl font-black tracking-tighter mb-12 uppercase">{title}</h1>
      <div className="prose prose-neutral max-w-none space-y-8 text-neutral-600 font-medium leading-relaxed">
        <p className="text-lg">Last updated: July 29, 2026</p>
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight">1. Introduction</h2>
          <p>Welcome to Dayo's Kitchen Pickleball Court. This document governs your use of our reservation portal and pickleball facilities in Brgy. Mulay, Calauag, Quezon. By accessing our services, you agree to these terms.</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight">2. Facility Usage</h2>
          <p>Proper sports attire is mandatory. We reserve the right to refuse entry to anyone not complying with our safety standards or code of conduct.</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight">3. Data Privacy</h2>
          <p>We take your privacy seriously. All personal information collected during booking is encrypted and stored securely following international standards.</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight">4. Payments</h2>
          <p>All bookings are final once payment is confirmed. Refunds are subject to our cancellation policy as outlined in our FAQ.</p>
        </section>
      </div>
    </div>
  );
};
