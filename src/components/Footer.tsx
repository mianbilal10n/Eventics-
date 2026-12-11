import React from 'react';
import { Phone } from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { EventicsLogo } from './EventicsLogo';
import { WhatsAppButton } from './WhatsAppButton';

export const Footer: React.FC = () => {
  const { t, isUrdu } = useLanguage();

  const confirmedServices = BusinessConfig.services
    .filter((s) => s.confirmed)
    .slice(0, 6);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#services', label: t.nav.services },
    { href: '#styles', label: t.nav.styles },
    { href: '#portfolio', label: t.nav.portfolio },
    { href: '#planner', label: t.nav.planner },
    { href: '#contact', label: t.nav.contact },
  ];

  const socialLinks = [
    { label: 'Instagram', url: BusinessConfig.instagramUrl },
    { label: 'Facebook', url: BusinessConfig.facebookUrl },
    { label: 'TikTok', url: BusinessConfig.tiktokUrl },
  ].filter((s) => Boolean(s.url.trim()));

  return (
    <footer className="w-full bg-[#0A0A0A] text-[#FAF8F3] border-t border-[#B8963E]/30">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-10">
        {/* Top Wordmark Row */}
        <div className="pb-12 mb-12 border-b border-[#FAF8F3]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <EventicsLogo variant="light" showTagline size="lg" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <p
              dir="rtl"
              lang="ur"
              className="font-urdu text-lg sm:text-xl text-[#D4B45C]"
            >
              {t.footer.urduClosing}
            </p>
          </div>
        </div>

        {/* Multi-Column Links & Direct Contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F3]/12">
          {/* Quick Navigation */}
          <div className="lg:col-span-3">
            <h3
              className={`text-xs uppercase tracking-[0.2em] text-[#D4B45C] mb-5 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-medium'
              }`}
            >
              {t.footer.navHeading}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`text-sm text-[#FAF8F3]/80 hover:text-[#D4B45C] transition-colors ${
                      isUrdu ? 'font-urdu text-base' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Services */}
          <div className="lg:col-span-4">
            <h3
              className={`text-xs uppercase tracking-[0.2em] text-[#D4B45C] mb-5 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-medium'
              }`}
            >
              {t.footer.servicesHeading}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
              {confirmedServices.map((srv) => (
                <li key={srv.id}>
                  <a
                    href="#services"
                    className={`text-sm text-[#FAF8F3]/80 hover:text-[#D4B45C] transition-colors ${
                      isUrdu ? 'font-urdu text-base' : ''
                    }`}
                  >
                    {isUrdu ? srv.titleUr : srv.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & WhatsApp CTA */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <h3
              className={`text-xs uppercase tracking-[0.2em] text-[#D4B45C] mb-5 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-medium'
              }`}
            >
              {t.footer.contactHeading}
            </h3>

            <a
              href={BusinessConfig.callUrl}
              dir="ltr"
              className="inline-flex items-center gap-2.5 text-lg font-editorial text-[#FAF8F3] hover:text-[#D4B45C] transition-colors tabular-nums mb-3"
            >
              <Phone className="w-4 h-4 text-[#D4B45C]" />
              <span>{BusinessConfig.displayPhone}</span>
            </a>

            {BusinessConfig.completeAddress && (
              <p className="text-sm text-[#FAF8F3]/75 mb-3">
                {BusinessConfig.completeAddress}
                {BusinessConfig.city ? `, ${BusinessConfig.city}` : ''}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="flex flex-wrap gap-4 mb-5">
                {socialLinks.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.14em] text-[#FAF8F3]/75 hover:text-[#D4B45C] underline underline-offset-4"
                  >
                    {soc.label}
                  </a>
                ))}
              </div>
            )}

            <WhatsAppButton
              source="footer_cta"
              variant="gold"
              size="md"
              className="mt-2"
            />
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/60">
          <span>
            © {new Date().getFullYear()} {BusinessConfig.businessName}. {t.footer.rights}
          </span>
          <span className="tracking-[0.2em] uppercase text-[#D4B45C]/80">
            {BusinessConfig.businessTagline}
          </span>
        </div>
      </div>
    </footer>
  );
};
