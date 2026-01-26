import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const profileImage = PlaceHolderImages.find((img) => img.id === 'profile');

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="md:col-span-1 flex justify-center">
            {profileImage && (
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={250}
                height={250}
                className="rounded-full object-cover border-4 border-primary shadow-lg"
                data-ai-hint={profileImage.imageHint}
              />
            )}
          </div>
          <div className="md:col-span-2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              John Doe
            </h1>
            <p className="mt-4 text-lg text-primary font-medium">
              Full-Stack Software Developer
            </p>
            <p className="mt-6 max-w-2xl mx-auto md:mx-0 text-muted-foreground leading-relaxed">
              I am a passionate software developer with expertise in building modern, responsive, and scalable web applications. My journey in tech is driven by a desire to solve complex problems and create meaningful user experiences. I thrive in collaborative environments and am always eager to learn new technologies.
            </p>
            <div className="mt-8 flex justify-center md:justify-start items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-6 w-6" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="mailto:contact@example.com" aria-label="Email">
                  <Mail className="h-6 w-6" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
