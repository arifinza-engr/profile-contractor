import { siteConfig } from '../../config/siteConfig';
import { Linkedin, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      data-testid="footer"
      className="bg-navy dark:bg-navy-900 text-white"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold flex items-center justify-center">
                <span className="text-navy font-heading font-black text-lg">A</span>
              </div>
              <span className="font-heading font-bold text-xl">
                Aurelius Prime
              </span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-md mb-6">
              {siteConfig.company.description}
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-linkedin"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-twitter"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-gold hover:text-navy transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    data-testid={`footer-link-${item.label.toLowerCase()}`}
                    className="text-white/60 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact</h3>
            <ul className="space-y-4 text-white/60">
              <li>
                <span className="block text-xs text-white/40 uppercase tracking-wider mb-1">
                  Address
                </span>
                {siteConfig.contact.address}
              </li>
              <li>
                <span className="block text-xs text-white/40 uppercase tracking-wider mb-1">
                  Phone
                </span>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="hover:text-gold transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <span className="block text-xs text-white/40 uppercase tracking-wider mb-1">
                  Email
                </span>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {currentYear} {siteConfig.company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-white/40">
            <button className="hover:text-gold transition-colors">
              Privacy Policy
            </button>
            <button className="hover:text-gold transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
