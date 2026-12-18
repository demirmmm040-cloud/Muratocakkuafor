/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutSection} from './components/AboutSection';
import {AppointmentBanner} from './components/AppointmentBanner';
import {ContactSection} from './components/ContactSection';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {Hero} from './components/Hero';
import {InstagramSection} from './components/InstagramSection';
import {Navbar} from './components/Navbar';
import {SalonVideosSection} from './components/SalonVideosSection';
import {ServicesSection} from './components/ServicesSection';
import {TestimonialsSection} from './components/TestimonialsSection';
import {WhyUsSection} from './components/WhyUsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#14110F]">
      <Navbar />
      <main>
        <Hero />
        <SalonVideosSection />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <WhyUsSection />
        <TestimonialsSection />
        <InstagramSection />
        <AppointmentBanner />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
