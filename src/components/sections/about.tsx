import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Tokelo MALOI
          </h1>
          <p className="mt-4 text-lg text-primary font-medium">
            Full-Stack Software Developer
          </p>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            I am a passionate software developer with expertise in building modern, responsive, and scalable web applications. My journey in tech is driven by a desire to solve complex problems and create meaningful user experiences. I thrive in collaborative environments and am always eager to learn new technologies.
          </p>
          <div className="mt-8 flex justify-center items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/tokelo-12" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.linkedin.com/in/tokelo-maloi-490b84266" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            {/* <Button variant="ghost" size="icon" asChild>
              <a href="mailto:contact@example.com" aria-label="Email">
                <Mail className="h-6 w-6" />
              </a>
            </Button> */}
          </div>
        </div>
      </div>
    </section>
  );
}
