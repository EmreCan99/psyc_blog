import { useState, useEffect } from 'react';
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

import './App-cream.css'

// Pages
import BlogPage from './pages/BlogPage.jsx'
import AdminPage from './pages/AdminPage.jsx'

// Components
import MobileHeader from "./components/MobileHeader.jsx"
import SidebarNav from "./components/SidebarNav.jsx"
import HeroSection from "./components/HeroSection.jsx"
import BioSection from "./components/BioSection.jsx"
import BlogSection from "./components/BlogSection.jsx"
import ContactSection from "./components/ContactSection.jsx"
import Footer from "./components/Footer.jsx"



export default function App() {

  const [whichPage, setWhichPage] = useState("landing")
  const [isAdminPageOpen, setIsAdminPageOpen] = useState(false)

  // Remove the hash /#* on initial render
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, [whichPage, isAdminPageOpen]);

  // scroll to the top on every page render 
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' }) // or smooth
  }, [whichPage])

  // Keyboard Shortcuts
  useEffect(() => {
    const isApplePlatform = /Mac|iPhone|iPad|iPod/i.test(
      navigator.userAgentData?.platform || navigator.platform || navigator.userAgent
    );

    function handleGlobalShortcuts(event) {
      if (event.repeat) return;

      const target = event.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      if (isEditable) return;

      const hasExpectedModifier = isApplePlatform
        ? event.metaKey && !event.ctrlKey
        : event.ctrlKey && !event.metaKey;

      if (
        hasExpectedModifier &&
        !event.altKey &&
        !event.shiftKey &&
        event.key?.toLowerCase() === "k"
      ) {
        event.preventDefault();

        // OPEN THE ADMIN PAGE
        setIsAdminPageOpen(true);
      }
    }

    window.addEventListener("keydown", handleGlobalShortcuts);
    return () => window.removeEventListener("keydown", handleGlobalShortcuts);
  }, []);


  return (
    <>

      {/* The Admin Page */}
      {isAdminPageOpen ? <AdminPage setIsAdminPageOpen={setIsAdminPageOpen} />
      
      /* The App */
        : <div id="app-shell" className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">

          <MobileHeader />
          <span id="top"></span>

          <div className="max-w-8xl mx-aut lg:mx-5 px-page-margin lg:px-gutter-xl py-gutter-xl lg:py-12 
          grid grid-cols-1 lg:grid-cols-[240px_1fr] lg:gap-16 items-start">

            <SidebarNav whichPage={whichPage} setWhichPage={setWhichPage} />

            <main className="flex flex-col gap-section-mobile lg:gap-section">
              {whichPage === "landing" ?
                <>
                  <HeroSection />
                  <BioSection />
                  <BlogSection whichPage={whichPage} setWhichPage={setWhichPage} />
                </>
                : (whichPage === "blogPage" ?
                  <BlogPage whichPage={whichPage} setWhichPage={setWhichPage} />
                  : null)
              }
              <ContactSection />
              <Footer />

            </main>
          </div>
        </div>}

    </>
  );
}
