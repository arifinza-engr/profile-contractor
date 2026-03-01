import { siteConfig } from '../../config/siteConfig';
import { Button } from '../ui/button';
import { ArrowRight, Play } from 'lucide-react';

export function HeroSection() {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      data-testid="hero-section"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1763209230598-3efb61fc36bb?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTB8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBnbGFzcyUyMHNreXNjcmFwZXIlMjBjb25zdHJ1Y3Rpb24lMjBibHVlJTIwc2t5fGVufDB8fHx8MTc3MjQwMDA4MXww&ixlib=rb-4.1.0&q=85"
          alt="Modern construction project"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy-900/85 dark:bg-navy-900/90" />
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-7xl pt-20">
        <div className="max-w-4xl">
          {/* Label */}
          <div
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: '100ms' }}
          >
            <span className="inline-block px-4 py-1.5 bg-gold/20 border border-gold/30 text-gold text-xs font-bold uppercase tracking-widest mb-8">
              Premier Construction Partner
            </span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-black tracking-tight leading-[0.9] text-white mb-8 opacity-0 animate-fade-in"
            style={{ animationDelay: '200ms' }}
          >
            Engineering<br />
            <span className="text-gold">Excellence.</span><br />
            Building the Future.
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 leading-relaxed opacity-0 animate-fade-in"
            style={{ animationDelay: '400ms' }}
          >
            {siteConfig.company.description}
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in"
            style={{ animationDelay: '600ms' }}
          >
            <Button
              data-testid="hero-cta-projects"
              size="lg"
              onClick={() => scrollToSection('#projects')}
              className="bg-gold hover:bg-gold-600 text-navy font-semibold h-14 px-8 text-base group"
            >
              View Our Projects
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              data-testid="hero-cta-contact"
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#contact')}
              className="border-white/30 text-white hover:bg-white/10 hover:text-white h-14 px-8 text-base"
            >
              Request Consultation
            </Button>
          </div>

          {/* Stats Preview */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-white/10 opacity-0 animate-fade-in"
            style={{ animationDelay: '800ms' }}
          >
            {siteConfig.metrics.map((metric, index) => (
              <div key={index} className="text-center md:text-left">
                <div className="text-3xl md:text-4xl font-heading font-black text-white">
                  {metric.value}
                  <span className="text-gold">{metric.suffix}</span>
                </div>
                <div className="text-sm text-white/50 mt-1">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <button
          onClick={() => scrollToSection('#about')}
          className="flex flex-col items-center gap-2 text-white/50 hover:text-gold transition-colors group"
          aria-label="Scroll to about section"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-current rounded-full animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  );
}
