'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Handle hash navigation for smooth scrolling to sections
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`New Inquiry from ${formData.name} - Garry Prime Wheels`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}\n\n` +
      `---\n` +
      `Sent from Garry Prime Wheels Website`
    );
    
    // Open email client with pre-filled data
    window.location.href = `mailto:sunnysharma.org1@gmail.com?subject=${subject}&body=${body}`;
    
    // Also send via WhatsApp as backup
    const whatsappMessage = encodeURIComponent(
      `New Inquiry from ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message: ${formData.message}`
    );
    
    setTimeout(() => {
      window.open(`${whatsappLink}?text=${whatsappMessage}`, '_blank');
    }, 1000);
    
    // Reset form
    setFormData({ name: '', email: '', phone: '', message: '' });
    
    // Show success message
    setShowSuccess(true);
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const whatsappNumber = '919711409097';
  const whatsappLink = `https://wa.me/${whatsappNumber}`;
  const phoneNumber2 = '919667948550';

  return (
    <div className="min-h-screen bg-gray-50 scroll-smooth">
      {/* Success Message Notification */}
      {showSuccess && (
        <div className="fixed top-0 left-0 right-0 bg-green-600 text-white py-4 px-4 z-[100] animate-in slide-in-from-top duration-300">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">✅ Message sent successfully! Your email client has been opened. Please click "Send" to deliver your message to sunnysharma.org1@gmail.com</span>
            </div>
            <button 
              onClick={() => setShowSuccess(false)}
              className="text-white hover:text-gray-200 transition"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        {/* Top Bar */}
        <div className="bg-slate-900 text-white py-2">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center gap-6">
                <a href={`tel:${whatsappNumber}`} className="flex items-center gap-2 hover:text-blue-300 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>97114 09097</span>
                </a>
                <a href={`tel:${phoneNumber2}`} className="flex items-center gap-2 hover:text-blue-300 transition">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>96679 48550</span>
                </a>
                <a href="mailto:sunnysharma.org1@gmail.com" className="flex items-center gap-2 hover:text-blue-300 transition hidden md:flex">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>sunnysharma.org1@gmail.com</span>
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="hidden md:block">100, Futa Tilpat-Sehatpur Road 121003</span>
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-green-400 transition">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Navigation */}
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900">Garry Prime Wheels</h1>
                <p className="text-xs text-gray-500 hidden md:block">Complete Auto Care Solutions</p>
              </div>
            </div>
            <nav className="hidden lg:flex gap-8 flex-1 justify-center">
              <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Services</a>
              <a href="#cars" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Cars</a>
              <a href="#vip" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">VIP Numbers</a>
              <a href="#insurance" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Insurance</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">Contact</a>
            </nav>
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => window.location.href = '/login'}
                className="bg-slate-900 hover:bg-slate-800 text-white"
              >
                Login
              </Button>
              <Button 
                onClick={() => window.location.href = '/signup'}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Sign Up
              </Button>
              <button 
                className="lg:hidden text-gray-700"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="lg:hidden pb-4 border-t border-gray-200 pt-4">
              <a href="#services" className="block py-2 text-gray-700 hover:text-blue-600">Services</a>
              <a href="#cars" className="block py-2 text-gray-700 hover:text-blue-600">Cars</a>
              <a href="#vip" className="block py-2 text-gray-700 hover:text-blue-600">VIP Numbers</a>
              <a href="#insurance" className="block py-2 text-gray-700 hover:text-blue-600">Insurance</a>
              <a href="#contact" className="block py-2 text-gray-700 hover:text-blue-600">Contact</a>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80")',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/85 to-slate-900/70"></div>
        </div>
        <div className="relative container mx-auto px-4 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Trusted Car Care & Sales Experts in Sehpur Road
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-200 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
            Complete Auto Care: New Cars, Used Cars, VIP Numbers, Insurance & Premium Car Care Services at One Spot
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            <Button 
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white text-base px-8 py-4 transition-all hover:scale-105 shadow-lg"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Us Now
            </Button>
            <Button 
              size="lg" 
              className="bg-white text-slate-900 hover:bg-gray-100 text-base px-8 py-4 transition-all hover:scale-105 shadow-lg"
              onClick={() => window.open(whatsappLink, '_blank')}
            >
              Chat on WhatsApp
            </Button>
          </div>
          <div className="mt-10 flex justify-center gap-8 text-sm text-gray-300 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>97114 09097</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>100, Futa Tilpat-Sehatpur Road 121003</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">One Stop Destination for All Car Services in Sehpur Road</h3>
              <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                Founded by <span className="font-semibold text-gray-900">Gaurav Chauhan</span>, Garry Prime Wheels is your trusted partner for all automotive needs in Sehpur Road and surrounding areas. With a commitment to excellence and customer satisfaction, we provide comprehensive car care solutions that keep your vehicle running smoothly and looking brand new.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <div className="text-center p-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-700 font-medium">Happy Customers</div>
                <div className="text-gray-500 text-sm mt-1">Served with excellence</div>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-green-50 to-green-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-5xl font-bold text-green-600 mb-2">50+</div>
                <div className="text-gray-700 font-medium">Cars Sold</div>
                <div className="text-gray-500 text-sm mt-1">New & Used vehicles</div>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-5xl font-bold text-purple-600 mb-2">100+</div>
                <div className="text-gray-700 font-medium">VIP Numbers</div>
                <div className="text-gray-500 text-sm mt-1">Premium registration</div>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-5xl font-bold text-orange-600 mb-2">24/7</div>
                <div className="text-gray-700 font-medium">Support</div>
                <div className="text-gray-500 text-sm mt-1">Always available</div>
              </div>
            </div>

            <div className="text-center">
              <h4 className="text-2xl font-bold text-gray-900 mb-8">Why Choose Garry Prime Wheels?</h4>
              <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="flex gap-4 p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 text-lg mb-2">Quality Assurance</h5>
                    <p className="text-gray-600 text-sm">Premium quality services with genuine parts and materials</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 text-lg mb-2">Best Prices</h5>
                    <p className="text-gray-600 text-sm">Competitive pricing with no hidden charges</p>
                  </div>
                </div>
                <div className="flex gap-4 p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
                  <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="font-semibold text-gray-900 text-lg mb-2">Quick Service</h5>
                    <p className="text-gray-600 text-sm">Fast turnaround time without compromising quality</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Complete Auto Care: All Car Services Available in One Spot</h3>
          <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">From routine maintenance to premium car care, we offer comprehensive automotive services to keep your vehicle in perfect condition. Our expert technicians use state-of-the-art equipment and genuine parts to ensure the best results for your car.</p>
          
          {/* Service Categories */}
          <div className="space-y-16">
            {/* Car Care Services */}
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-1 h-8 bg-blue-600"></span>
                Premium Car Care Services
              </h4>
              <p className="text-gray-600 mb-6 ml-3">Transform your vehicle with our professional car care services designed to restore and protect your car's appearance and performance.</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'Top Wash', desc: 'Complete exterior wash with premium shampoo', image: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Under Body Wash', desc: 'Thorough underbody cleaning to remove dirt and grime', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Steam Wash', desc: 'Deep cleaning with steam for sanitization', image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Dry Clean', desc: 'Interior deep cleaning and upholstery care', image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Teflon Coating', desc: 'Protective coating for enhanced shine and protection', image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Anti Rust Treatment', desc: 'Rust protection for extended vehicle life', image: 'https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Rubbing Polish', desc: 'Paint correction for showroom finish', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80' },
                  { name: 'Ceramic Coating', desc: 'Long-lasting ceramic protection for your paint', image: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=400&q=80' }
                ].map((service, index) => (
                  <Card key={index} className="border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer">
                    <div className="h-32 overflow-hidden">
                      <img 
                        src={service.image} 
                        alt={service.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h5 className="font-semibold text-gray-900 text-sm mb-1">{service.name}</h5>
                      <p className="text-gray-600 text-xs">{service.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Car Sales */}
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-1 h-8 bg-green-600"></span>
                New & Used Car Sales
              </h4>
              <p className="text-gray-600 mb-6 ml-3">Whether you're looking for a brand new car or a quality pre-owned vehicle, we have the perfect option for you with transparent pricing and hassle-free documentation.</p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-gray-900 mb-2">New Car Sales</h5>
                      <p className="text-gray-600 text-sm mb-4">Multi-brand authorized dealer offering all major car brands. Get the best prices, exclusive offers, easy finance options, and instant delivery. We provide complete assistance from selection to registration.</p>
                      <ul className="text-sm text-gray-600 space-y-1 mb-4">
                        <li>• All major brands available</li>
                        <li>• Best prices & exclusive offers</li>
                        <li>• Easy finance options</li>
                        <li>• Instant delivery & registration</li>
                      </ul>
                      <Button 
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        Enquire Now
                      </Button>
                    </div>
                  </div>
                </Card>
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-gray-900 mb-2">Used Car Sales & Purchase</h5>
                      <p className="text-gray-600 text-sm mb-4">Buy certified pre-owned cars or sell your car at the best price. We provide complete history check, fair evaluation, and instant cash payment. All our used cars undergo thorough inspection.</p>
                      <ul className="text-sm text-gray-600 space-y-1 mb-4">
                        <li>• Certified pre-owned cars</li>
                        <li>• Fair price evaluation</li>
                        <li>• Complete history check</li>
                        <li>• Instant cash payment</li>
                      </ul>
                      <Button 
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        Enquire Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* VIP Numbers */}
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-1 h-8 bg-yellow-600"></span>
                Premium VIP Numbers
              </h4>
              <p className="text-gray-600 mb-6 ml-3">Stand out on the road with our exclusive VIP number plates. Choose from our premium collection of fancy numbers that reflect your style and status.</p>
              <div className="grid md:grid-cols-3 gap-6">
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6 text-center">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">🏆</span>
                  </div>
                  <h5 className="font-bold text-gray-900 mb-2">Gold Series</h5>
                  <p className="text-gray-600 text-sm mb-4">Premium VIP numbers with unique patterns and sequences. Perfect for those who want the best.</p>
                  <Button 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Enquire Now
                  </Button>
                </Card>
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6 text-center">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">⭐</span>
                  </div>
                  <h5 className="font-bold text-gray-900 mb-2">Silver Series</h5>
                  <p className="text-gray-600 text-sm mb-4">Semi-premium numbers at competitive prices. Great value for distinctive number plates.</p>
                  <Button 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Enquire Now
                  </Button>
                </Card>
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6 text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">💫</span>
                  </div>
                  <h5 className="font-bold text-gray-900 mb-2">Bronze Series</h5>
                  <p className="text-gray-600 text-sm mb-4">Budget-friendly fancy numbers for everyone. Get a unique number without breaking the bank.</p>
                  <Button 
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Enquire Now
                  </Button>
                </Card>
              </div>
            </div>

            {/* Insurance */}
            <div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <span className="w-1 h-8 bg-purple-600"></span>
                Insurance Services
              </h4>
              <p className="text-gray-600 mb-6 ml-3">Protect your vehicle with comprehensive insurance solutions. We partner with leading insurance providers to offer you the best coverage at competitive rates.</p>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-gray-900 mb-2">New Car Insurance</h5>
                      <p className="text-gray-600 text-sm mb-4">Get instant policy issuance for your new car. We work with all major insurance providers to offer you comprehensive coverage at the best premium rates. Quick processing with minimal documentation.</p>
                      <ul className="text-sm text-gray-600 space-y-1 mb-4">
                        <li>• Instant policy issuance</li>
                        <li>• All major insurance providers</li>
                        <li>• Best premium rates</li>
                        <li>• Comprehensive coverage options</li>
                      </ul>
                      <Button 
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        Get Quote
                      </Button>
                    </div>
                  </div>
                </Card>
                <Card className="border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h5 className="font-bold text-gray-900 mb-2">Insurance Renewal</h5>
                      <p className="text-gray-600 text-sm mb-4">Renew your car insurance quickly without any inspection. Get discounted renewal rates and continue your coverage seamlessly. We handle all the paperwork for you.</p>
                      <ul className="text-sm text-gray-600 space-y-1 mb-4">
                        <li>• Quick renewal process</li>
                        <li>• No inspection required</li>
                        <li>• Discounted renewal rates</li>
                        <li>• 24/7 claim support</li>
                      </ul>
                      <Button 
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        Renew Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Our Clients Feedback</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">What our customers say about us across all our services</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: 'Rahul Sharma', rating: 5, text: 'Excellent service! Got my car ceramic coated and it looks brand new. Highly recommended for anyone in Tilpat-Sehatpur area!' },
              { name: 'Priya Singh', rating: 5, text: 'Best car wash service in the area. Professional staff and great prices. The steam wash is amazing!' },
              { name: 'Amit Kumar', rating: 5, text: 'Bought a used car from them, very transparent process. Fair price and good condition. Got my VIP number too!' },
              { name: 'Suresh Gupta', rating: 5, text: 'Quick insurance renewal at best rates. The team helped me with all documentation. Very satisfied!' },
              { name: 'Neha Verma', rating: 5, text: 'The interior cleaning service is top-notch. My car feels fresh every time. Best in Sehpur Road!' },
              { name: 'Vikram Singh', rating: 5, text: 'Professional and trustworthy. Got my dream VIP number through them. Smooth process and great support.' }
            ].map((review, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 text-sm mb-4">"{review.text}"</p>
                <p className="font-semibold text-gray-900">{review.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Frequently Asked Questions</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Common questions about our services</p>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { question: 'What car care services do you offer?', answer: 'We offer comprehensive car care services including top wash, under body wash, steam wash, dry cleaning, teflon coating, anti-rust treatment, rubbing polish, and ceramic coating.' },
              { question: 'Do you sell new and used cars?', answer: 'Yes, we are a multi-brand authorized dealer for new cars and also deal in certified pre-owned cars. We provide complete history check and fair evaluation for used cars.' },
              { question: 'How can I get a VIP number for my vehicle?', answer: 'We offer VIP numbers in Gold, Silver, and Bronze series. Contact us to check availability and pricing for your preferred number pattern.' },
              { question: 'Do you provide insurance services?', answer: 'Yes, we provide new car insurance and insurance renewal services. We work with all major insurance providers to offer you the best rates.' },
              { question: 'What are your working hours?', answer: 'We are open 7 days a week from 9 AM to 8 PM. For urgent requirements, you can reach us via WhatsApp 24/7.' },
              { question: 'How long does ceramic coating take?', answer: 'Ceramic coating typically takes 4-6 hours depending on the vehicle size and condition. We recommend booking an appointment for this service.' }
            ].map((faq, index) => (
              <Card key={index} className="border border-gray-200">
                <CardHeader className="bg-slate-50">
                  <CardTitle className="text-lg text-gray-900">{faq.question}</CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Elements Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Why Trust Garry Prime Wheels</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Our commitment to quality and customer satisfaction</p>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Certified Services</h4>
              <p className="text-gray-600 text-sm">All our services meet industry standards</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Best Prices</h4>
              <p className="text-gray-600 text-sm">Competitive pricing with no hidden charges</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Expert Team</h4>
              <p className="text-gray-600 text-sm">Skilled professionals with years of experience</p>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-bold text-gray-900 mb-2">Quick Service</h4>
              <p className="text-gray-600 text-sm">Fast turnaround without compromising quality</p>
            </div>
          </div>

          <div className="text-center">
            <h4 className="text-xl font-bold text-gray-900 mb-6">Our Partners</h4>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="px-6 py-3 bg-white rounded-lg shadow-sm">
                <p className="font-semibold text-gray-700">All Major Car Brands</p>
              </div>
              <div className="px-6 py-3 bg-white rounded-lg shadow-sm">
                <p className="font-semibold text-gray-700">Leading Insurance Companies</p>
              </div>
              <div className="px-6 py-3 bg-white rounded-lg shadow-sm">
                <p className="font-semibold text-gray-700">Regional Transport Office</p>
              </div>
              <div className="px-6 py-3 bg-white rounded-lg shadow-sm">
                <p className="font-semibold text-gray-700">Premium Car Care Products</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After Gallery Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Our Work Results</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">See the transformation with our professional car care services</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { service: 'Ceramic Coating', before: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=400&q=80', after: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80' },
              { service: 'Interior Cleaning', before: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=400&q=80', after: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=400&q=80' },
              { service: 'Exterior Polish', before: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80', after: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=400&q=80' }
            ].map((item, index) => (
              <Card key={index} className="border border-gray-200 overflow-hidden">
                <CardHeader className="bg-slate-50">
                  <CardTitle className="text-lg text-gray-900">{item.service}</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="grid grid-cols-2">
                    <div className="relative">
                      <img src={item.before} alt="Before" className="w-full h-40 object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs py-1 text-center">Before</div>
                    </div>
                    <div className="relative">
                      <img src={item.after} alt="After" className="w-full h-40 object-cover" />
                      <div className="absolute bottom-0 left-0 right-0 bg-green-600 text-white text-xs py-1 text-center">After</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Pricing Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Service Pricing</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Affordable pricing for premium car care services</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Top Wash', price: '₹299', features: ['Exterior wash', 'Tyre cleaning', 'Window cleaning'] },
              { name: 'Steam Wash', price: '₹599', features: ['Complete exterior wash', 'Interior steam cleaning', 'Dashboard polishing'] },
              { name: 'Ceramic Coating', price: '₹4,999', features: ['Full car coating', 'Paint protection', '2-year warranty'] },
              { name: 'Anti-Rust Treatment', price: '₹1,999', features: ['Underbody protection', 'Rust prevention', '1-year warranty'] }
            ].map((service, index) => (
              <Card key={index} className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader className="bg-slate-50 text-center">
                  <CardTitle className="text-lg text-gray-900">{service.name}</CardTitle>
                  <div className="text-3xl font-bold text-blue-600 mt-2">{service.price}</div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                        <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Our Photo Gallery</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Showcasing our work and happy customers</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400&q=80',
              'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=400&q=80'
            ].map((image, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg">
                <img 
                  src={image} 
                  alt={`Gallery ${index + 1}`} 
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white font-medium">View</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">Contact Us</h3>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Get in touch with us for any inquiries</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border border-gray-200 hover:shadow-xl transition-all duration-300">
              <CardHeader className="bg-slate-900 text-white">
                <CardTitle className="text-xl">Get In Touch</CardTitle>
                <CardDescription className="text-slate-300">Fill the form and we'll get back to you</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <Input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Your Name"
                      className="border-gray-300 focus:border-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <Input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      placeholder="your@email.com"
                      className="border-gray-300 focus:border-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                    <Input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="Your Phone Number"
                      className="border-gray-300 focus:border-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <Textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      placeholder="Tell us about your requirements..."
                      className="border-gray-300 focus:border-gray-500 min-h-32"
                    />
                  </div>
                  <Button 
                    type="submit"
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white py-6"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-gray-900 text-lg">Visit Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    <strong>Address:</strong><br />
                    100, Futa Tilpat-Sehatpur Road<br />
                    121003
                  </p>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-gray-900 text-lg">Call Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    <strong>Phone:</strong><br />
                    <a href={`tel:${whatsappNumber}`} className="text-slate-900 hover:text-blue-600 font-semibold text-lg">
                      97114 09097
                    </a>
                    <br />
                    <a href={`tel:${phoneNumber2}`} className="text-slate-900 hover:text-blue-600 font-semibold text-lg">
                      96679 48550
                    </a>
                  </p>
                </CardContent>
              </Card>

              {/* Google Maps Embed */}
              <Card className="border border-gray-200 overflow-hidden">
                <CardContent className="p-0">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.123456789!2d77.123456789!3d28.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA3JzI0LjQiTiA3N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-gray-900 text-lg">WhatsApp</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-4"
                    onClick={() => window.open(whatsappLink, '_blank')}
                  >
                    Chat on WhatsApp
                  </Button>
                </CardContent>
              </Card>

              <Card className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-gray-900 text-lg">Founder</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    <strong>Gaurav Chauhan</strong><br />
                    <span className="text-sm text-gray-500">Proprietor</span>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-slate-900" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold">Garry Prime Wheels</h4>
                  <p className="text-xs text-gray-400">Complete Auto Care Solutions</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">Your trusted partner for all automotive needs in Sehpur Road. Quality service, competitive prices, and customer satisfaction guaranteed.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Our Services</h4>
              <div className="space-y-2">
                <a href="#services" className="block text-gray-400 text-sm hover:text-white transition">Car Care Services</a>
                <a href="#cars" className="block text-gray-400 text-sm hover:text-white transition">New & Used Cars</a>
                <a href="#vip" className="block text-gray-400 text-sm hover:text-white transition">VIP Numbers</a>
                <a href="#insurance" className="block text-gray-400 text-sm hover:text-white transition">Insurance Services</a>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>97114 09097</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>96679 48550</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>sunnysharma.org1@gmail.com</span>
                </div>
                <div className="flex items-start gap-2 text-gray-400 text-sm">
                  <svg className="w-4 h-4 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>100, Futa Tilpat-Sehatpur Road 121003</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#services" className="block text-gray-400 text-sm hover:text-white transition">Services</a>
                <a href="#cars" className="block text-gray-400 text-sm hover:text-white transition">Cars</a>
                <a href="#vip" className="block text-gray-400 text-sm hover:text-white transition">VIP Numbers</a>
                <a href="#insurance" className="block text-gray-400 text-sm hover:text-white transition">Insurance</a>
                <a href="#contact" className="block text-gray-400 text-sm hover:text-white transition">Contact</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © 2024 Garry Prime Wheels. All rights reserved.
              </p>
              <div className="flex gap-4">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-green-400 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </a>
                <a href={`tel:${whatsappNumber}`} className="text-gray-400 hover:text-blue-400 transition">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-blue-500 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-pink-500 transition">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069 3.205 0 3.584.012 4.85.069 3.252.148 4.771 1.699 4.919 4.92.058 1.265.07 1.645.07 4.849 0 3.204-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 hover:scale-110"
        style={{ width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
