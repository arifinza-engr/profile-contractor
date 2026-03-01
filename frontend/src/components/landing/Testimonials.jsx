import { siteConfig } from '../../config/siteConfig';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '../ui/carousel';
import { Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="py-24 md:py-32 bg-muted/30"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold mb-6">
            Client Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Hear from executives who have partnered with Aurelius Prime to bring
            their vision to life.
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="max-w-5xl mx-auto"
        >
          <CarouselContent>
            {siteConfig.testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="md:basis-1/2 lg:basis-1/2 pl-4"
              >
                <div
                  data-testid={`testimonial-card-${testimonial.id}`}
                  className="bg-card border border-border rounded-lg p-8 h-full flex flex-col"
                >
                  {/* Quote Icon */}
                  <div className="w-10 h-10 bg-gold/10 border border-gold/20 rounded-lg flex items-center justify-center mb-6">
                    <Quote className="w-5 h-5 text-gold" />
                  </div>

                  {/* Content */}
                  <p className="text-foreground leading-relaxed flex-1 mb-8">
                    "{testimonial.content}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4 pt-6 border-t border-border">
                    {/* Avatar */}
                    <div className="w-12 h-12 bg-navy dark:bg-navy-800 rounded-full flex items-center justify-center">
                      <span className="text-white font-heading font-bold text-sm">
                        {testimonial.avatar}
                      </span>
                    </div>

                    {/* Info */}
                    <div>
                      <div className="font-heading font-bold">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12 border-border hover:bg-gold hover:text-navy hover:border-gold" />
          <CarouselNext className="hidden md:flex -right-12 border-border hover:bg-gold hover:text-navy hover:border-gold" />
        </Carousel>
      </div>
    </section>
  );
}
