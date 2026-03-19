import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Github } from 'lucide-react';

const projects = [
  {
    title: 'Vodacom M-Pesa Payments API integration',
    description: 'A demonstration backend application in GO of the integration of the Vodacom M-pesa payments API.',
    imageId: 'project-1',
    githubUrl: 'https://github.com/tokelo-12/vodacom-mpesa-api-integration',
    // demoUrl: '#',
  },
  {
    title: 'Bonolo AI: Multilingual Telkom Support 🇿🇦',
    description: 'An AI-powered Voice-activated customer support for telecommunications (teleco) services in all major SA indigenous languages.',
    imageId: 'project-2',
    githubUrl: 'https://github.com/tokelo-12/telkom-hack-bonolo',
    demoUrl: 'https://bonolo-ai-ai.netlify.app/',
  },
  {
    title: 'Weather Application in Go',
    description: 'A GO server exposing a REST endpoint for retrieving current weather data. It utilizes a sync map as a cache for efficient data storage and retrieval.',
    imageId: 'project-3',
    githubUrl: 'https://github.com/Tokelo-s-Evil-corp/golang-weather-api-bff',
    // demoUrl: '#',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Here are some of the projects I'm proud to have worked on.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const image = PlaceHolderImages.find((img) => img.id === project.imageId);
            return (
              <Card key={project.title} className="flex flex-col overflow-hidden transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                <CardHeader>
                  {image && (
                     <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={600}
                      height={400}
                      className="rounded-t-lg object-cover w-full h-auto aspect-[3/2]"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription className="mt-2">{project.description}</CardDescription>
                </CardContent>
                <CardFooter className="flex justify-start gap-4">
                  <Button asChild>
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" /> GitHub
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
