import { ArrowDown, Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  
  const codeLines = [
    'const developer = {',
    '  name: "Nishant Kumar",',
    '  role: "Software Developer",',
    '  experience: ["ETL", "GenAI", "Problem Solving"],',
    '  status: "Available for hire"',
    '};'
  ];

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (currentLineIndex < codeLines.length) {
      const currentLine = codeLines[currentLineIndex];
      if (currentCharIndex < currentLine.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(prev => prev + currentLine[currentCharIndex]);
          setCurrentCharIndex(prev => prev + 1);
        }, 20);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setDisplayedText(prev => prev + '\n');
          setCurrentLineIndex(prev => prev + 1);
          setCurrentCharIndex(0);
        }, 100);
        return () => clearTimeout(timeout);
      }
    } else {
      // Restart animation after completion
      const resetTimeout = setTimeout(() => {
        setDisplayedText('');
        setCurrentLineIndex(0);
        setCurrentCharIndex(0);
      }, 3000); // Wait 3 seconds before restarting
      return () => clearTimeout(resetTimeout);
    }
  }, [currentCharIndex, currentLineIndex, codeLines]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 hero-gradient"></div>
      
      {/* Floating code particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-xs font-mono text-primary/20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          >
            {['<>', '{}', '[]', '()', '=>', '&&', '||', '??', '...'][Math.floor(Math.random() * 9)]}
          </div>
        ))}
      </div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left side - Content */}
            <div className="space-y-8 animate-fade-in-up">
              {/* Main heading */}
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Hi, I'm{' '}
                <span className="text-gradient bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Nishant Kumar
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                Software Developer experienced in{' '}
                <span className="text-primary font-semibold">ETL pipelines</span>,{' '}
                <span className="text-accent font-semibold">GenAI applications</span>, and{' '}
                <span className="text-primary font-semibold">backend development.</span>
              </p>

              {/* Description */}
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                I enjoy building clean, reliable, and scalable applications that solve real problems.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  className="px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-md font-medium flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-primary/25"
                  onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  View My Work
                  <ExternalLink className="h-4 w-4" />
                </button>
                <button 
                  className="px-6 py-3 border border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-md font-medium flex items-center justify-center gap-2 transition-all duration-300"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Get In Touch
                  <Mail className="h-4 w-4" />
                </button>
              </div>

              {/* Social Links */}
              <div className="flex space-x-6 animate-slide-in-right">
                <a
                  href="https://github.com/KumarInCode"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 transform hover:scale-110"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/nishantkumar2002/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors duration-300 transform hover:scale-110"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:nishantkumar072002@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 transform hover:scale-110"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>

            {/* Right side - Animated Code Display */}
            <div className="flex justify-center lg:justify-end animate-scale-in">
              <div className="relative w-full max-w-lg">
                {/* Code Terminal */}
                <div className="bg-gray-900 rounded-lg shadow-2xl border border-gray-700 overflow-hidden">
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between bg-gray-800 px-4 py-3 border-b border-gray-700">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="text-gray-400 text-sm font-mono">portfolio.js</div>
                    <div className="w-12"></div>
                  </div>
                  
                  {/* Terminal Body */}
                  <div className="p-6 h-80 overflow-hidden">
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="text-green-400 font-mono">$</span>
                      <span className="text-gray-300 font-mono">node portfolio.js</span>
                      <span className="animate-pulse text-gray-300">|</span>
                    </div>
                    
                    {/* Code Animation */}
                    <pre className="font-mono text-sm leading-relaxed">
                      <code className="text-gray-300">
                        {displayedText.split('\n').map((line, index) => (
                          <div key={index} className="min-h-[20px]">
                            {line.includes('const') && (
                              <span className="text-purple-400">const </span>
                            )}
                            {line.includes('developer') && (
                              <>
                                <span className="text-blue-400">developer</span>
                                <span className="text-gray-300"> = </span>
                              </>
                            )}
                            {line === 'const developer = {' && (
                              <>
                                <span className="text-purple-400">const </span>
                                <span className="text-blue-400">developer</span>
                                <span className="text-gray-300"> = </span>
                                <span className="text-yellow-400">{'{'}</span>
                              </>
                            )}
                            {line === '  name: "Nishant Kumar",' && (
                              <>
                                <span className="text-red-400">  name</span>
                                <span className="text-gray-300">: </span>
                                <span className="text-green-400">"Nishant Kumar"</span>
                                <span className="text-gray-300">,</span>
                              </>
                            )}
                            {line === '  role: "Software Developer",' && (
                              <>
                                <span className="text-red-400">  role</span>
                                <span className="text-gray-300">: </span>
                                <span className="text-green-400">"Software Developer"</span>
                                <span className="text-gray-300">,</span>
                              </>
                            )}
                            {line === '  experience: ["ETL", "GenAI", "Problem Solving"],' && (
                              <>
                                <span className="text-red-400">  experience</span>
                                <span className="text-gray-300">: </span>
                                <span className="text-yellow-400">[</span>
                                <span className="text-green-400">"ETL"</span>
                                <span className="text-gray-300">, </span>
                                <span className="text-green-400">"GenAI"</span>
                                <span className="text-gray-300">, </span>
                                <span className="text-green-400">"Problem Solving"</span>
                                <span className="text-yellow-400">]</span>
                                <span className="text-gray-300">,</span>
                              </>
                            )}
                            {line === '  status: "Available for hire"' && (
                              <>
                                <span className="text-red-400">  status</span>
                                <span className="text-gray-300">: </span>
                                <span className="text-green-400">"Available for hire"</span>
                              </>
                            )}
                            {line === '};' && (
                              <span className="text-yellow-400">{'};'}</span>
                            )}
                          </div>
                        ))}
                        {currentLineIndex >= codeLines.length && (
                          <div className="flex items-center mt-4">
                            <span className="text-green-400 font-mono">✓</span>
                            <span className="text-gray-300 font-mono ml-2">Ready to build something amazing!</span>
                          </div>
                        )}
                      </code>
                    </pre>
                    
                    {/* Cursor */}
                    {currentLineIndex < codeLines.length && (
                      <span className="inline-block w-2 h-5 bg-primary animate-pulse ml-1"></span>
                    )}
                  </div>
                </div>
                
                {/* Floating Tech Stack Badges */}
                {/* <div className="absolute -right-8 top-12 space-y-4 hidden lg:block">
                  {['React', 'Python', 'FastAPI', 'AI', 'Azure'].map((tech, index) => (
                    <div
                      key={tech}
                      className="bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-full px-3 py-1 text-sm font-medium text-primary animate-pulse"
                      style={{ animationDelay: `${index * 0.5}s` }}
                    >
                      {tech}
                    </div>
                  ))}
                </div> */}
                
                {/* Floating Tech Stack Badges - Left Side */}
                {/* <div className="absolute -left-8 top-20 space-y-4 hidden lg:block">
                  {['JS', 'CSS', 'HTML'].map((tech, index) => (
                    <div
                      key={tech}
                      className="bg-accent/10 backdrop-blur-sm border border-accent/20 rounded-full px-3 py-1 text-sm font-medium text-accent animate-pulse"
                      style={{ animationDelay: `${index * 0.7}s` }}
                    >
                      {tech}
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
          </div>
          
          {/* Scroll indicator - centered below */}
          <div className="flex justify-center mt-16">
            <button
              onClick={scrollToAbout}
              className="animate-bounce text-muted-foreground hover:text-primary transition-colors duration-300 p-2 rounded-full hover:bg-primary/10"
            >
              <ArrowDown size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;