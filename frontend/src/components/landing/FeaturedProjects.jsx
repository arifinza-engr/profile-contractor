import { useState } from 'react';
import { siteConfig } from '../../config/siteConfig';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { ArrowUpRight, MapPin, X } from 'lucide-react';

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      data-testid="projects-section"
      className="py-24 md:py-32 bg-background"
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold mb-6">
              Featured Projects
            </span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight">
              Landmark Projects<br />
              <span className="text-muted-foreground">Across Indonesia</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Explore our portfolio of award-winning projects that showcase our
            engineering excellence and commitment to quality.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[280px]">
          {siteConfig.projects.map((project, index) => (
            <div
              key={project.id}
              data-testid={`project-card-${project.id}`}
              className={`group relative overflow-hidden rounded-lg cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              onClick={() => setSelectedProject(project)}
            >
              {/* Image */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent" />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                {/* Category Badge */}
                <span className="inline-block w-fit px-3 py-1 bg-gold/20 border border-gold/30 text-gold text-xs font-bold uppercase tracking-wider mb-3">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-2 group-hover:text-gold transition-colors">
                  {project.title}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <MapPin className="w-4 h-4" />
                  {project.location}
                </div>

                {/* View Button - Shows on hover */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center">
                    <ArrowUpRight className="w-5 h-5 text-navy" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent
          data-testid="project-modal"
          className="max-w-3xl p-0 overflow-hidden"
        >
          {selectedProject && (
            <>
              {/* Image */}
              <div className="relative aspect-video">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 md:p-8 -mt-16 relative">
                <span className="inline-block px-3 py-1 bg-gold/20 border border-gold/30 text-gold text-xs font-bold uppercase tracking-wider mb-4">
                  {selectedProject.category}
                </span>
                <DialogHeader>
                  <DialogTitle className="text-2xl md:text-3xl font-heading font-bold">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>
                <div className="flex items-center gap-2 text-muted-foreground mt-2 mb-6">
                  <MapPin className="w-4 h-4" />
                  {selectedProject.location}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  This landmark project showcases Aurelius Prime's commitment to
                  engineering excellence and innovative construction solutions.
                  Our team delivered this project with precision, meeting the
                  highest standards of quality and safety.
                </p>
                <div className="flex gap-4 mt-8">
                  <Button
                    className="bg-gold hover:bg-gold-600 text-navy font-semibold"
                    onClick={() => {
                      setSelectedProject(null);
                      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Discuss Your Project
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setSelectedProject(null)}
                  >
                    Close
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
