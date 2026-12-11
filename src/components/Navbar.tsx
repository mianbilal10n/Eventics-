import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { EventicsLogo } from './EventicsLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';

export const Navbar: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navItems = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.planner },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#E5E2DA] shadow-[0_2px_20px_rgba(10,10,10,0.04)]'
          : 'bg-[#FAF8F3] border-b border-[#E5E2DA]/70'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 h-[68px] lg:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        <a
          href="#home"
          className="shrink-0 whitespace-nowrap focus-visible:outline-none"
          aria-label="Eventics Home"
        >
          <EventicsLogo variant="dark" showTagline={false} size="sm" />
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 2xl:gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-[13px] tracking-[0.08em] uppercase text-[#0A0A0A]/85 hover:text-[#B8963E] transition-colors whitespace-nowrap shrink-0 group ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#B8963E] transition-all duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher />
          <WhatsAppButton
            source="navbar_desktop"
            variant="dark"
            size="sm"
            className="text-[11px] px-4 py-2 min-h-[38px]"
          />
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex xl:hidden items-center gap-2.5 shrink-0">
          <div className="lg:hidden">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex items-center justify-center w-10 h-10 border border-[#E5E2DA] bg-[#FFFFFF] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#FAF8F3] border-b border-[#E5E2DA] px-4 sm:px-6 py-6 shadow-md"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#E5E2DA]">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 text-sm uppercase tracking-[0.12em] text-[#0A0A0A] hover:text-[#B8963E] transition-colors ${
                    isUrdu ? 'font-urdu text-base tracking-normal text-right' : 'font-medium'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-[#E5E2DA] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <WhatsAppButton
                source="navbar_mobile"
                variant="gold"
                size="md"
                className="w-full justify-center"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
