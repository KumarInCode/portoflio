import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'AI-Powered Legal Document Assistant',
      company: 'Tektronix',
      location: 'Hyderabad, India',
      period: '2023 - Present',
      type: 'Full-time',
      description: [
        'Automated PDF data extraction, reducing manual processing from hours per document to near-instant uploads.',
        'Built multi-index knowledge bases to handle different data types and document formats, enabling accurate extraction.',
        'Reduced operational costs and manual intervention by over 60% through end-to-end AI automation.'
      ],
      technologies: [
        'Python',
        'FastAPI',
        'Azure SQL Database',
        'Azure OpenAI',
        'Azure Cognitive Search',
        'Azure Blob Storage',
        'Azure Function Apps'
      ],
      // website: 'https://maqsoftware.com'
    },
    {
      title: 'AI-Powered Invoice Processing',
      company: 'Origence',
      location: 'Bengaluru, India',
      period: '2022 - 2023',
      type: 'Full-time',
      description: [
        'Reduced PDF processing cost by 90% (from $11 to $0.2) using Azure Document Intelligence OCR and GPT-4.1 for scalable invoice and PII extraction.',
        'Increased extraction speed 6x (from 30 mins to 3–4 mins per PDF) by automating invoices, car purchases, and compliance documents.',
        'Improved data accuracy by combining Azure OCR with GPT-4.1, handling noisy PDFs and scanned invoices more reliably and boosted processing speed by 50% (from 7–8 mins to 3–4 mins).'
      ],
      technologies: [
        'Python',
        'Azure Blob Storage',
        'FastAPI',
        'Azure Open AI',
        'Azure Document Intelligence'
      ],
      // website: 'https://techvantage.com'
    },
    {
      title: 'Data Pipelines for Growth & Innovation',
      company: 'Microsoft',
      location: 'Pune, India',
      period: '2021 - 2022',
      type: 'Internship',
      description: [
        'Built robust ETL pipelines with job-level design for faster debugging and reduced downtime, improving maintenance efficiency.',
        'Created an AI-powered code review agent that identifies issues and suggests fixes before raising a pull request, improving code quality and reducing review time.',
        'Implemented data validation framework to check each stage of the medallion architecture to ensure reliable analytics.',
        'Implemented incremental data pulls instead of full loads, cutting processing time.'
      ],
      technologies: [
        'Pyspark',
        'SQL',
        'Azure Blob Storage',
        'Microsoft Fabric',
        'Azure Data Factory',
        'Azure DevOps',
        'Power BI'
      ],
      // website: 'https://innovatetechlabs.com'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              My professional journey as a software developer.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary opacity-30"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-glow"></div>

                  {/* Content */}
                  <div className="ml-20">
                    <Card className="card-gradient p-8 border-border/50 hover:border-primary/50 transition-all duration-300 group">
                      {/* Header */}
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                            {exp.title}
                          </h3>
                          <div className="flex items-center mt-2">
                            <span className="text-primary font-medium">{exp.company}</span>
                            {exp.website && (
                              <a
                                href={exp.website}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-2 text-muted-foreground hover:text-accent transition-colors duration-300"
                              >
                                <ExternalLink size={16} />
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-4 lg:mt-0">
                          {/* Optional period and location */}
                        </div>
                      </div>

                      {/* Description */}
                      <ul className="text-muted-foreground mb-6 space-y-2">
                        {exp.description.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start">
                            <span className="text-primary mr-2 mt-1.5 text-xs">▸</span>
                            {item}
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge 
                            key={techIndex} 
                            variant="secondary"
                            className="text-xs bg-muted hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
