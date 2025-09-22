import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Github, ExternalLink, Star, GitFork } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Dashboard',
      description: 'A comprehensive admin dashboard for e-commerce management with real-time analytics, inventory tracking, and order management. Built with modern React patterns and optimized for performance.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'Node.js', 'PostgreSQL'],
      githubUrl: 'https://github.com/alexjohnson/ecommerce-dashboard',
      liveUrl: 'https://ecommerce-dashboard-demo.vercel.app',
      stars: 124,
      forks: 32,
      featured: true
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team collaboration features, and advanced filtering. Includes drag-and-drop functionality and notification system.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      technologies: ['Next.js', 'Prisma', 'tRPC', 'Tailwind CSS', 'Socket.io'],
      githubUrl: 'https://github.com/alexjohnson/task-manager',
      liveUrl: 'https://task-manager-pro.vercel.app',
      stars: 89,
      forks: 23,
      featured: true
    },
    {
      title: 'Weather Forecast App',
      description: 'Beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics. Features responsive design and offline capabilities.',
      image: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=600&h=400&fit=crop',
      technologies: ['Vue.js', 'Pinia', 'Weather API', 'PWA', 'SCSS'],
      githubUrl: 'https://github.com/alexjohnson/weather-app',
      liveUrl: 'https://weather-forecast-pro.netlify.app',
      stars: 67,
      forks: 18,
      featured: false
    },
    {
      title: 'Social Media Analytics',
      description: 'Analytics platform for social media management with comprehensive reporting, sentiment analysis, and automated insights generation.',
      image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=400&fit=crop',
      technologies: ['React', 'D3.js', 'Express.js', 'MongoDB', 'Redis'],
      githubUrl: 'https://github.com/alexjohnson/social-analytics',
      liveUrl: 'https://social-analytics-demo.herokuapp.com',
      stars: 156,
      forks: 41,
      featured: false
    },
    {
      title: 'Real Estate Platform',
      description: 'Modern real estate platform with property listings, virtual tours, mortgage calculator, and advanced search filters. Includes agent dashboard and client portal.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
      technologies: ['React', 'Node.js', 'Stripe', 'Mapbox', 'PostgreSQL'],
      githubUrl: 'https://github.com/alexjohnson/real-estate-platform',
      liveUrl: 'https://real-estate-pro.com',
      stars: 203,
      forks: 67,
      featured: true
    },
    {
      title: 'Fitness Tracking App',
      description: 'Comprehensive fitness tracking application with workout plans, progress monitoring, nutrition tracking, and social features for motivation.',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
      technologies: ['React Native', 'Firebase', 'Chart.js', 'Redux'],
      githubUrl: 'https://github.com/alexjohnson/fitness-tracker',
      liveUrl: 'https://fitness-tracker-app.com',
      stars: 91,
      forks: 28,
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Some of my recent work showcasing different technologies and problem-solving approaches
            </p>
          </div>

          {/* Featured Projects */}
          <div className="mb-16">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <Card key={index} className="project-card overflow-hidden border-border/50 animate-fade-in-up group" style={{ animationDelay: `${index * 0.1}s` }}>
                  {/* Project Image */}
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-primary text-primary-foreground">Featured</Badge>
                    </div>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-3 text-muted-foreground text-sm">
                        <div className="flex items-center">
                          <Star size={14} className="mr-1" />
                          {project.stars}
                        </div>
                        <div className="flex items-center">
                          <GitFork size={14} className="mr-1" />
                          {project.forks}
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex}
                          variant="secondary"
                          className="text-xs bg-muted hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3">
                      <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="flex-1 hover:bg-primary/10 hover:border-primary/50"
                      >
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github size={16} className="mr-2" />
                          Code
                        </a>
                      </Button>
                      <Button
                        size="sm"
                        asChild
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">Other Notable Projects</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <Card key={index} className="project-card p-6 border-border/50 animate-fade-in-up group" style={{ animationDelay: `${(index + featuredProjects.length) * 0.1}s` }}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-medium group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h4>
                    <div className="flex items-center space-x-3 text-muted-foreground text-sm">
                      <div className="flex items-center">
                        <Star size={12} className="mr-1" />
                        {project.stars}
                      </div>
                      <div className="flex items-center">
                        <GitFork size={12} className="mr-1" />
                        {project.forks}
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <Badge 
                        key={techIndex}
                        variant="secondary"
                        className="text-xs bg-muted"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="secondary" className="text-xs bg-muted">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-muted-foreground hover:text-primary"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={16} />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      asChild
                      className="text-muted-foreground hover:text-primary"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} />
                      </a>
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
