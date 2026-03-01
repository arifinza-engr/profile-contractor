import { siteConfig } from '../../config/siteConfig';
import { Award, Shield, Clock, Leaf, MessageSquare, CheckCircle } from 'lucide-react';

const iconMap = {
  Award: Award,
  Shield: Shield,
  Clock: Clock,
  Leaf: Leaf,
  MessageSquare: MessageSquare,
  CheckCircle: CheckCircle,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      data-testid="why-choose-us-section"
      className="py-24 md:py-32 bg-navy dark:bg-navy-900"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold mb-6">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-white mb-6">
            The Aurelius Advantage
          </h2>
          <p className="text-white/60 text-lg leading-relaxed">
            We combine decades of experience with innovative practices to deliver
            exceptional results on every project.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon];
            return (
              <div
                key={index}
                data-testid={`why-us-card-${index}`}
                className="group bg-white/5 border border-white/10 rounded-lg p-8 transition-all duration-300 hover:bg-white/10 hover:border-gold/30"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6 transition-colors group-hover:bg-gold/20">
                  {IconComponent && (
                    <IconComponent className="w-6 h-6 text-gold" />
                  )}
                </div>

                {/* Content */}
                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
