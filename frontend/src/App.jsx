import React from 'react';
import {
  Calendar,
  MessageCircle,
  MapPin,
  Video,
  ArrowRight,
  ArrowUpRight,
  Phone,
  Mail,
  Menu,
} from 'lucide-react';

import './App.css'
import MobileHeader from "./components/MobileHeader.jsx"
import SidebarNav from "./components/SidebarNav.jsx"
import HeroSection from "./components/HeroSection.jsx"
import BioSection from "./components/BioSection.jsx"
import BlogSection from "./components/BlogSection.jsx"
import ContactSection from "./components/ContactSection.jsx"
import Footer from "./components/Footer.jsx"


export default function App() {
  return (
    <div data-elemet="app-shell" className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
      <MobileHeader />

      <div className="max-w-6xl mx-auto px-page-margin lg:px-gutter-xl py-gutter-xl lg:py-12 
          grid grid-cols-1 lg:grid-cols-[240px_1fr] lg:gap-16 items-start">
            
        <SidebarNav />

        <main className="max-w-3xl flex flex-col gap-section-mobile lg:gap-section">
          <HeroSection />
          <BioSection />
          <BlogSection />
          <ContactSection />
          <Footer />
        </main>
      </div>
    </div>
  );
}
