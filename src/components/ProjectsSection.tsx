import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack MERN application with user authentication, product management, cart functionality, and secure payment integration.",
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    image: "🛒",
    color: "from-primary/20 to-secondary/20",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative project management tool with real-time updates, task assignments, and progress tracking.",
    technologies: ["React", "Firebase", "Tailwind CSS", "TypeScript"],
    image: "📋",
    color: "from-secondary/20 to-accent/20",
  },
  {
    title: "Weather Dashboard",
    description:
      "Interactive weather application with location-based forecasts, historical data, and beautiful visualizations.",
    technologies: ["React", "OpenWeather API", "Chart.js", "CSS3"],
    image: "🌤️",
    color: "from-accent/20 to-primary/20",
  },
  {
    title: "Portfolio Generator",
    description:
      "Dynamic portfolio builder that allows users to create stunning portfolios with customizable themes and layouts.",
    technologies: ["React", "Node.js", "MongoDB", "Framer Motion"],
    image: "💼",
    color: "from-primary/20 to-accent/20",
  },
  {
    title: "Blog Platform",
    description:
      "Content management system with markdown support, SEO optimization, and social sharing features.",
    technologies: ["Python", "Django", "PostgreSQL", "React"],
    image: "📝",
    color: "from-secondary/20 to-primary/20",
  },
  {
    title: "Portrait Art Gallery",
    description:
      "Showcase of 150+ commissioned artworks with categorization, lightbox viewing, and commission request system.",
    technologies: ["React", "Node.js", "Cloudinary", "MongoDB"],
    image: "🎨",
    color: "from-accent/20 to-secondary/20",
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const autoplayPlugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section id="projects" className="py-20 md:py-32 overflow-hidden" ref={ref}>
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="section-heading">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of projects showcasing my skills in full-stack development
          </p>
        </motion.div>

        {/* Projects Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[autoplayPlugin.current]}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {projects.map((project, index) => (
                <CarouselItem
                  key={project.title}
                  className="pl-4 md:basis-1/2 lg:basis-1/3"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    whileHover={{ y: -10 }}
                    className="h-full"
                  >
                    <div className="glass-card rounded-2xl overflow-hidden gradient-border h-full flex flex-col">
                      {/* Project Image/Icon */}
                      <div
                        className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}
                      >
                        <span className="text-6xl">{project.image}</span>
                      </div>

                      {/* Project Content */}
                      <div className="p-6 flex flex-col flex-grow">
                        <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                          {project.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 flex-grow">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-1 text-xs rounded-md bg-primary/10 text-primary border border-primary/20"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Links */}
                        <div className="flex gap-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 border-primary/30 hover:bg-primary/10"
                          >
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Demo
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-4 bg-card border-primary/30 hover:bg-primary/10" />
            <CarouselNext className="hidden md:flex -right-4 bg-card border-primary/30 hover:bg-primary/10" />
          </Carousel>
        </motion.div>

        {/* View All Projects Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-primary/50 hover:bg-primary/10"
          >
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center"
            >
              <Github className="w-5 h-5 mr-2" />
              View All on GitHub
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;