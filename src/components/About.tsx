import { Card } from './ui/card';
import { Code, Rocket, Briefcase, Lightbulb } from 'lucide-react';


const About = () => {
const highlights = [
  {
    icon: Code,
    title: 'Clean & Scalable Code',
    description: 'Writing maintainable and efficient code with best practices.',
  },
  {
    icon: Rocket,
    title: 'Innovation & Learning',
    description: 'Exploring new technologies and building practical solutions.',
  },
  {
    icon: Briefcase,
    title: 'Project Experience',
    description: 'Led projects in data engineering and GenAI.',
  },
  {
    icon: Lightbulb,
    title: 'Building with Impact',
    description: 'Creating projects that are practical, scalable, and meaningful to users.',
  },
];


  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate developer with 2+ years of experience creating data and AI solutions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div className="animate-fade-in-up">
              <h3 className="text-2xl font-semibold mb-6 text-primary">
                Software Engineer & Problem Solver
              </h3>
             <div className="space-y-4 text-muted-foreground">
<p>
  I am a software engineer with 2+ years of experience in building scalable ETL pipelines and GenAI applications. 
  Skilled in Python, PySpark, SQL, and Azure services, with hands-on experience in RAG-based AI systems 
  and Prompt Engineering.
</p>

<p>
I focus on solving problems and designing efficient solutions, from optimizing data workflows to enabling intelligent search with AI and architecting cloud-based systems. I value writing clean, maintainable code and following best practices to deliver reliable results.
</p>

<p>
Outside of coding, I enjoy learning new technologies, experimenting with AI-driven ideas, and sharing knowledge within the developers.
</p>


  <p className="text-lg font-semibold text-foreground">
    Client's worked with:
  </p>
</div>


              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">Microsoft</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent">Tektronix</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">Origence</div>
                </div>
              </div>
            </div>

            {/* Right side - Highlights grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-slide-in-right">
              {highlights.map((highlight, index) => (
                <Card key={index} className="card-gradient p-6 border-border/50 hover:border-primary/50 transition-all duration-300 group">
                  <div className="mb-4">
                    <highlight.icon className="h-8 w-8 text-primary group-hover:text-accent transition-colors duration-300" />
                  </div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground">
                    {highlight.title}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {highlight.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;