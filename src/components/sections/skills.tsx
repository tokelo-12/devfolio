import { Braces, Cloud, Code, Container, Database, Server, Smartphone } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import KotlinIcon from '@/app/assets/Kotlin.svg';
import Image from 'next/image';
import GolangIcon from '@/app/assets/GO.svg'
import FirebaseIcon from '@/app/assets/Firebase.svg'
import DockerIcon from '@/app/assets/Docker.svg'
import AndroidIcon from '@/app/assets/android.svg'
import AzureIcon from '@/app/assets/Azure.svg'

const skills = [
  // { name: 'JavaScript', icon: <Braces className="h-8 w-8" /> },
  // { name: 'TypeScript', icon: <Braces className="h-8 w-8" /> },
  // { name: 'React', icon: <Smartphone className="h-8 w-8" /> },
  // { name: 'Next.js', icon: <Server className="h-8 w-8" /> },
  { name: 'Kotlin', icon: <Image src={KotlinIcon} alt="Kotlin" width={32} height={32}/> },
  {name: 'GO', icon: <Image src={GolangIcon} alt="Go icon" height={32}/>},
  {name: 'Firebase', icon: <Image src={FirebaseIcon} alt="Firebase icon" height={32}/>},
  { name: 'Docker', icon: <Image src={DockerIcon} alt="Docker Icon" height={32} /> },
  { name: 'Android', icon: <Image src={AndroidIcon} alt="Android Icon" height={32} /> },
  { name: 'Microsoft Azure', icon: <Image src={AzureIcon} alt="Azure Icon" height={32} /> },
  // { name: 'Docker', icon: <Container className="h-8 w-8" /> },
  // { name: 'AWS', icon: <Cloud className="h-8 w-8" /> },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Technical Skills</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            A snapshot of the technologies and tools I work with.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <CardContent className="p-6 md:p-8">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center">
                {skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-accent transition-colors">
                    <div className="text-primary">{skill.icon}</div>
                    <p className="font-medium text-foreground">{skill.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
