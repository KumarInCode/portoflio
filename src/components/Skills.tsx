import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Code, Database, Globe, Server,Brain } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Languages & Frameworks',
      skills: ['Python', 'SQL', 'FastAPI', 'PySpark'],
    },
    {
      icon: Database,
      title: 'Databases & Storage',
      skills: [
        'PostgreSQL',
        'Supabase',
        'Azure SQL Database',
        'Azure Data Lake Storage Gen2',
        'Azure Blob Storage',
      ],
    },
    {
      icon: Globe,
      title: 'Cloud & Data Services',
      skills: [
        'Azure Functions',
        'Azure OpenAI Service',
        'Azure Cognitive Services',
        'Azure DevOps',
        'Microsoft Fabric (OneLake, Data Factory, Notebooks, Data Warehouse)',
        'ETL Pipelines',
        'Data Warehousing',
      ],
    },
    {
      icon: Brain,
      title: 'AI & GenAI',
      skills: [
        'Azure OpenAI (GPT-4 Vision, Embedding Models)',
        'Azure AI Foundary',
        'Azure Document Intelligence',
        'Retrieval-Augmented Generation (RAG)',
        'Multi-Index Pipelines',
        'Chunking Strategies',
        'Prompt Engineering & Tuning',
        'Semantic Retrieval',
      ],
    },
  ];

const tools = [
  'Git',
  'GitHub',
  'VS Code',
  'Postman',
  'Vite',
  'Prettier',
  'Thunder Client',
];

  return (
    <section id="skills" className="py-20 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="text-gradient">Skills</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="card-gradient p-8 border-border/50 animate-fade-in-up group hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-xl rounded-2xl"
              >
                <div className="flex items-center mb-6">
                  <category.icon className="h-8 w-8 text-primary mr-3 group-hover:text-accent transition-colors duration-300" />
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="px-4 py-2 text-sm bg-card border border-border/50 rounded-full hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Tools & Technologies */}
          <div className="text-center animate-fade-in-up">
            <h3 className="text-2xl font-semibold mb-8">Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {tools.map((tool, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="px-4 py-2 text-sm bg-card border border-border/50 rounded-full hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
                >
                  {tool}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
