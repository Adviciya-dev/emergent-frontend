import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from 'lucide-react';
import { toast } from '../hooks/use-toast';
import { Toaster } from '../components/ui/toaster';
import { fetchMetalPrices } from '../services/priceService';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [prices, setPrices] = useState({ gold: null, silver: null });

  const loadPrices = useCallback(async () => {
    try {
      const data = await fetchMetalPrices();
      setPrices({ gold: data.gold, silver: data.silver });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    }
  }, []);

  useEffect(() => {
    loadPrices();
  }, [loadPrices]);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      toast({
        title: 'Message Sent!',
        description: 'Thank you for contacting us. We will get back to you soon.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Toaster />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-900/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm">Get in Touch</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">Contact Us</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Have questions about gold or silver investment? We're here to help.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="premium-card rounded-2xl p-6 gold-glow-hover transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl gold-shimmer flex items-center justify-center mb-4">
                <MapPin className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 font-['Playfair_Display']">Visit Us</h3>
              <p className="text-gray-500 text-sm">Dubai Gold Souk, Deira</p>
              <p className="text-gray-500 text-sm">Dubai, UAE</p>
            </div>

            <div className="premium-card rounded-2xl p-6 gold-glow-hover transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl gold-shimmer flex items-center justify-center mb-4">
                <Phone className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 font-['Playfair_Display']">Call Us</h3>
              <p className="text-gray-500 text-sm">+971 4 226 4000</p>
              <p className="text-gray-500 text-sm">+971 50 123 4567</p>
            </div>

            <div className="premium-card rounded-2xl p-6 gold-glow-hover transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl gold-shimmer flex items-center justify-center mb-4">
                <Mail className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 font-['Playfair_Display']">Email Us</h3>
              <p className="text-gray-500 text-sm">info@torabullion.com</p>
              <p className="text-gray-500 text-sm">sales@torabullion.com</p>
            </div>

            <div className="premium-card rounded-2xl p-6 gold-glow-hover transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl gold-shimmer flex items-center justify-center mb-4">
                <Clock className="w-7 h-7 text-black" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 font-['Playfair_Display']">Working Hours</h3>
              <p className="text-gray-500 text-sm">Daily: 9:00 AM - 10:00 PM</p>
              <p className="text-gray-500 text-sm">Friday: 2:00 PM - 10:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="premium-card rounded-3xl p-8">
              <h2 className="text-2xl font-bold mb-6 font-['Playfair_Display'] gold-text">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-400">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      className="rounded-lg bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-400">Email Address</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="rounded-lg bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-400">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+971 50 123 4567"
                      className="rounded-lg bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-gray-400">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Gold Investment Inquiry"
                      required
                      className="rounded-lg bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-400">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your inquiry..."
                    rows={5}
                    required
                    className="rounded-lg bg-black border-yellow-500/20 text-white focus:border-yellow-500"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="gold-button px-8 py-6 rounded-full w-full md:w-auto"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <Send className="ml-2 w-5 h-5" />
                </Button>
              </form>
            </div>

            <div className="rounded-3xl overflow-hidden gold-glow h-[500px] lg:h-auto">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.5427685285!2d55.29714131501297!3d25.272041983862095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f433df4d07c65%3A0x3ed7b8b3f3f7c0a0!2sDubai%20Gold%20Souk!5e0!3m2!1sen!2sae!4v1620000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) sepia(10%) saturate(500%) hue-rotate(10deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tora Bullion Location"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default ContactPage;
