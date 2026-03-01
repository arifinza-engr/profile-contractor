import { siteConfig } from '../../config/siteConfig';
import { Building2, Factory, Landmark, Hammer } from 'lucide-react';

const iconMap = {
  Building2: Building2,
  Factory: Factory,
  Landmark: Landmark,
  Hammer: Hammer,
};

export function ServicesSection() {
  return (
    <section
      id="services"
      data-testid="services-section"
      className="py-24 md:py-32 bg-muted/30"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold mb-6">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">
            Comprehensive Construction Solutions
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            From concept to completion, we deliver end-to-end construction services
            tailored to your project's unique requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <div
                key={service.id}
                data-testid={`service-card-${service.id}`}
                className="group relative bg-card border border-border rounded-lg p-8 md:p-10 transition-all duration-300 hover:border-gold/50 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-14 h-14 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6 transition-colors group-hover:bg-gold/20">
                  {IconComponent && (
                    <IconComponent className="w-7 h-7 text-gold" />
                  )}
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-heading font-bold mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>

                {/* Hover Accent Line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-lg" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
