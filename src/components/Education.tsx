import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, ShieldCheck } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Indian Institute of Information Technology',
      period: '2019 - 2023',
      gpa: '8.0/10.0'
    },
    {
      degree: 'High School',
      institution: 'The Aryan International School, Varanasi',
      period: '2012 - 2019',
      gpa: '89%'
    }
  ];

  const certifications = [
    {
      title: 'Microsoft Fabric Analytics Engineer',
      issuer: 'Microsoft',
      links: [
        { label: 'DP-600', url: 'https://drive.google.com/file/d/1ck3srKk8UUL3a0NH1wW2gJih9ZNS862X/view?usp=drive_link' },
        { label: 'DP-700', url: 'https://drive.google.com/file/d/1Xr0_pUr_EREWphJlHHC2gJe7nVJCM0Ni/view?usp=sharing' }
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
        </div>

        {/* Education */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <GraduationCap className="h-8 w-8 text-primary mr-3" />
            <h3 className="text-2xl font-semibold">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="p-6 border border-border/50 hover:border-primary/50 transition-all duration-300">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{edu.degree}</h4>
                    <p className="text-primary font-medium">{edu.institution}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                    <p className="text-sm font-medium text-accent">{edu.gpa}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="flex items-center mb-6">
            <ShieldCheck className="h-8 w-8 text-accent mr-3" />
            <h3 className="text-2xl font-semibold">Certifications</h3>
          </div>
          <div className="space-y-4">
            {certifications.map((cert, index) => (
              <Card key={index} className="p-4 border border-border/50 hover:border-accent/50 transition-all duration-300">
                <h4 className="font-semibold text-foreground mb-2">{cert.title}</h4>
                <p className="text-sm text-primary font-medium mb-2">{cert.issuer}</p>
                <div className="flex flex-wrap gap-2">
                  {cert.links.map((link, linkIndex) => (
                    <a
                      key={linkIndex}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-accent underline"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
