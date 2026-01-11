import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Check, X, Clock, Zap, Shield, ChevronRight, 
  HelpCircle, MessageSquare, ArrowRight, Layout 
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Badge } from "@/components/ui/badge";

import { useCreateInquiry } from "@/hooks/use-inquiries";
import { insertInquirySchema, type InsertInquiry } from "@shared/schema";

// --- ANIMATION VARIANTS ---
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const mutation = useCreateInquiry();
  
  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const onSubmit = (data: InsertInquiry) => {
    mutation.mutate(data, {
      onSuccess: () => {
        form.reset();
      }
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 -z-10 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-blue-400/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3" />

        <div className="container mx-auto px-4 md:px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="flex flex-col items-center text-center max-w-4xl mx-auto"
          >
            <motion.div variants={fadeIn} className="mb-6">
              <Badge variant="secondary" className="px-4 py-2 text-primary font-medium border-primary/10 bg-primary/5 rounded-full">
                <Clock className="w-3 h-3 mr-2" />
                Delivered in 72 Hours
              </Badge>
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-display font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
              Professional Business <br className="hidden md:block" />
              Websites for <span className="text-primary">R1,000</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed">
              Simple, clean websites for small businesses that need to get online fast — without delays, hidden costs, or agency prices.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <ScrollLink to="contact" smooth={true} duration={800} offset={-50}>
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-xl shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
                  Get My Website Started
                </Button>
              </ScrollLink>
              <ScrollLink to="package" smooth={true} duration={800} offset={-80}>
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 rounded-xl bg-white/50 backdrop-blur-sm hover:bg-white border-slate-200">
                  See What’s Included
                </Button>
              </ScrollLink>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- WHO IS IT FOR --- */}
      <section id="who-is-it-for" className="py-20 bg-slate-50/80">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900">Is this service right for you?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">We specialize in speed and simplicity. We are the perfect fit for some, but not for everyone.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Ideal For */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-green-100 shadow-lg shadow-green-900/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-green-500" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Perfect For</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Small businesses & SMEs",
                  "Entrepreneurs & Startups",
                  "Side hustles & Personal Portfolios",
                  "Businesses needing an instant online presence"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Not For */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 border border-red-100 shadow-lg shadow-red-900/5 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-2 h-full bg-red-400" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                  <X className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Not Suitable For</h3>
              </div>
              <ul className="space-y-4">
                {[
                  "Complex online stores (E-commerce)",
                  "Booking or payment gateway systems",
                  "Complex custom web applications",
                  "Businesses needing advanced backend functionality"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-600">
                    <X className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- THE PACKAGE --- */}
      <section id="package" className="py-24 bg-white relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-white to-white" />
        
        <div className="container mx-auto px-4 md:px-6 relative">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20 transition-colors border-none">
              Most Popular
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">The <span className="text-primary">R1,000</span> Package</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Everything you need to look professional online. No bloat, just essentials.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-100 p-8 md:p-12 relative">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-2xl font-bold mb-4">What you get</h3>
                <ul className="space-y-4">
                  {[
                    "1–3 Page Static Website",
                    "Fully Mobile-Responsive Design",
                    "About, Services & Contact Sections",
                    "WhatsApp Button & Contact Form",
                    "Google Maps Integration",
                    "Basic SEO Setup",
                    "Unique Layout (No Duplicates)",
                    "1 Round of Text Revisions"
                  ].map((feature, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 text-slate-700 font-medium"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-primary" />
                      </div>
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-center h-full">
                <div className="text-center mb-8">
                  <span className="text-slate-400 text-lg font-medium line-through decoration-slate-400/50">R3,500</span>
                  <div className="flex items-baseline justify-center gap-1 mt-2">
                    <span className="text-2xl font-semibold text-slate-900">R</span>
                    <span className="text-6xl font-display font-extrabold text-primary tracking-tight">1,000</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-2">One-time payment</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600 justify-center">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span>No hidden monthly fees</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600 justify-center">
                    <Zap className="w-4 h-4 text-yellow-500" />
                    <span>Delivered in 72 hours</span>
                  </div>
                </div>

                <ScrollLink to="contact" smooth={true} duration={500} className="mt-8">
                  <Button size="lg" className="w-full text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all">
                    Claim This Offer
                  </Button>
                </ScrollLink>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
              <div className="flex items-center justify-center gap-2 text-slate-600 font-medium bg-slate-50 py-3 rounded-lg">
                <Check className="w-5 h-5 text-green-500" />
                No hidden costs
              </div>
              <div className="flex items-center justify-center gap-2 text-slate-600 font-medium bg-slate-50 py-3 rounded-lg">
                <Check className="w-5 h-5 text-green-500" />
                No long-term contracts
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- ADD ONS & EXCLUSIONS --- */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            
            {/* What's Not Included */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-2">
                <span className="bg-red-100 text-red-600 p-1.5 rounded-lg"><X className="w-5 h-5" /></span>
                What’s not included
              </h3>
              <Card className="border-none shadow-md">
                <CardContent className="p-6">
                  <ul className="space-y-4">
                    {[
                      "Online stores or payment gateways",
                      "Booking/Reservation systems",
                      "Complex custom animations",
                      "Logo design or branding packages",
                      "Unlimited design revisions",
                      "Hosting & Domain (Available as add-on)"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-slate-400 italic bg-slate-50 p-3 rounded-lg border border-slate-100">
                    Note: This package is designed strictly for a simple, professional online presence.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Optional Add-ons */}
            <div>
              <h3 className="text-2xl font-bold mb-6 text-slate-900 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-600 p-1.5 rounded-lg"><Layout className="w-5 h-5" /></span>
                Optional Add-ons
              </h3>
              <Card className="border-none shadow-md">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {[
                      { name: "Hosting & Maintenance", price: "from R199/month" },
                      { name: "Additional Pages", price: "R300 per page" },
                      { name: "Professional Copywriting", price: "from R500" },
                      { name: "Advanced SEO Upgrade", price: "from R1,500" },
                      { name: "Dynamic/CMS Upgrade", price: "Quoted separately" }
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                        <span className="font-medium text-slate-700">{item.name}</span>
                        <Badge variant="secondary" className="font-normal text-slate-500 bg-slate-100">{item.price}</Badge>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 text-sm text-primary font-medium flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    You can start simple and upgrade anytime.
                  </p>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>

      {/* --- HOW IT WORKS --- */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-slate-500">From start to finish in a few simple steps.</p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting line for desktop */}
              <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-slate-100 -z-10" />

              {[
                { 
                  step: "01", 
                  title: "Contact & Pay", 
                  desc: "Reach out via the form below. Choose your package and confirm payment to secure your slot." 
                },
                { 
                  step: "02", 
                  title: "Submit Content", 
                  desc: "Fill out our simple onboarding form with your business details, text, and images." 
                },
                { 
                  step: "03", 
                  title: "We Build", 
                  desc: "We design and build your professional website within 72 hours of receiving content." 
                },
                { 
                  step: "04", 
                  title: "Review", 
                  desc: "We send you the preview link. You get one round of text changes to perfect it." 
                },
                { 
                  step: "05", 
                  title: "Go Live!", 
                  desc: "Once approved, your website is launched and ready to help you grow." 
                },
                { 
                  step: "06", 
                  title: "Support", 
                  desc: "We provide basic handover instructions so you know how everything works." 
                }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 hover:border-primary/20 hover:shadow-lg transition-all group">
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 text-slate-400 font-bold text-lg rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Delivery Timeline Banner */}
            <div className="mt-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
              <div className="bg-primary/20 p-4 rounded-full shrink-0">
                <Clock className="w-12 h-12 text-primary-foreground" />
              </div>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold mb-2">The 72-Hour Promise</h3>
                <p className="text-slate-300 max-w-2xl">
                  Once payment and all required content are received, your website will be completed within 72 business hours. 
                  <span className="block mt-2 text-sm text-slate-400 opacity-80">* Delays in sending content may result in delivery delays.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section id="faq" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {[
                {
                  q: "Is the price really just R1,000?",
                  a: "Yes! For the standard 1-3 page package, it is a one-time fee of R1,000. Hosting and domain are separate, but the design and build are fixed price."
                },
                {
                  q: "Will my website look unique?",
                  a: "Absolutely. While we use efficient frameworks to keep costs low, every website is styled to match your brand colors and content. We don't copy-paste; we design for you."
                },
                {
                  q: "Can I upgrade my website later?",
                  a: "Yes. The best part about our tech stack is that it scales. You can add more pages, a blog, or even e-commerce features later as your business grows."
                },
                {
                  q: "Do you offer refunds?",
                  a: "We offer a refund if we haven't started work yet. Once the design process begins, the fee covers our time and expertise."
                },
                {
                  q: "Do you use templates or AI?",
                  a: "We use a combination of modern coding tools and professional design patterns. We leverage AI for efficiency (like dummy copy), but a real human developer builds and checks your site."
                },
                {
                  q: "Who hosts the website?",
                  a: "You can host it anywhere! We can set up hosting for you for R199/month, or we can hand over the files for you to host on your own server."
                }
              ].map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-slate-200 px-6 rounded-lg shadow-sm">
                  <AccordionTrigger className="text-left font-medium text-slate-800 hover:text-primary hover:no-underline py-4">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-slate-600 pb-4 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="contact" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
            
            <div className="space-y-8">
              <div>
                <Badge className="bg-primary text-white mb-4 hover:bg-primary">Limited Availability</Badge>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                  Ready to get your business online?
                </h2>
                <p className="text-lg text-slate-500">
                  Slots fill up fast. Fill out the form to secure your place in our queue. We'll contact you within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-slate-100 p-3 rounded-lg text-primary">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">WhatsApp Friendly</h4>
                    <p className="text-slate-500 text-sm">We communicate via WhatsApp for faster turnaround times.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-slate-100 p-3 rounded-lg text-primary">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Secure Process</h4>
                    <p className="text-slate-500 text-sm">Payment is safe, and we don't ask for sensitive passwords upfront.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-xl">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-slate-900">Start Project</h3>
                <p className="text-slate-500 text-sm">No payment required to inquire.</p>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Smith" {...field} className="bg-white border-slate-200 h-12" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@company.com" {...field} className="bg-white border-slate-200 h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone (WhatsApp)</FormLabel>
                          <FormControl>
                            <Input placeholder="082 123 4567" {...field} className="bg-white border-slate-200 h-12" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tell us about your business</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="I need a website for my plumbing business..." 
                            {...field} 
                            className="bg-white border-slate-200 min-h-[120px] resize-none" 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-lg font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
                    disabled={mutation.isPending}
                  >
                    {mutation.isPending ? (
                      <>Processing...</>
                    ) : (
                      <>
                        Start My Website <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
