import { siteConfig } from '../../config/siteConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content - Left */}
          <div className="order-2 lg:order-1">
            {/* Label */}
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold mb-6">
              About Aurelius Prime
            </span>

            {/* Headline */}
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-8">
              Building Landmarks<br />
              <span className="text-muted-foreground">Since 2000</span>
            </h2>

            {/* Description */}
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p>
                For over two decades, Aurelius Prime Construction has been at the forefront of
                transforming architectural visions into enduring realities. Our commitment to
                excellence has established us as a trusted partner for governments, corporations,
                and institutions across Indonesia and Southeast Asia.
              </p>
              <p>
                We combine cutting-edge engineering with time-tested construction practices,
                ensuring every project meets the highest standards of quality, safety, and
                sustainability. Our portfolio spans commercial towers, industrial complexes,
                and critical infrastructure projects.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
              <div className="p-6 bg-muted/50 border border-border rounded-lg">
                <h3 className="font-heading font-bold text-lg mb-3">Our Mission</h3>
                <p className="text-sm text-muted-foreground">
                  To deliver construction excellence that builds lasting value for our clients,
                  communities, and future generations.
                </p>
              </div>
              <div className="p-6 bg-muted/50 border border-border rounded-lg">
                <h3 className="font-heading font-bold text-lg mb-3">Our Vision</h3>
                <p className="text-sm text-muted-foreground">
                  To be the most trusted and innovative construction partner in Asia Pacific,
                  setting new standards for the industry.
                </p>
              </div>
            </div>
          </div>

          {/* Image - Right */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="https://images.unsplash.com/photo-1770822662831-c361f15790ea?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwxfHxjaXZpbCUyMGVuZ2luZWVyJTIwYXJjaGl0ZWN0JTIwcmV2aWV3aW5nJTIwYmx1ZXByaW50cyUyMGNvbnN0cnVjdGlvbiUyMHNpdGV8ZW58MHx8fHwxNzcyNDAwMDgyfDA&ixlib=rb-4.1.0&q=85"
                alt="Engineer reviewing blueprints"
                className="w-full h-full object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
            </div>

            {/* Stats Card - Overlapping */}
            <div
              data-testid="about-stats-card"
              className="absolute -bottom-8 -left-8 md:left-auto md:-right-8 bg-card border border-border shadow-2xl p-6 md:p-8 rounded-lg max-w-xs"
            >
              <div className="grid grid-cols-2 gap-6">
                {siteConfig.metrics.slice(0, 4).map((metric, index) => (
                  <div key={index}>
                    <div className="text-2xl md:text-3xl font-heading font-black text-foreground">
                      {metric.value}
                      <span className="text-gold">{metric.suffix}</span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
