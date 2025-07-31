import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Github } from 'lucide-react';
import Link from 'next/link';

const project = {
    title: 'Blockchain App',
    description: 'Developed a prototype of a blockchain-based application demonstrating concepts like decentralization, smart contracts, and secure transaction validation.',
    keyFeatures: [
        'Decentralized architecture simulation',
        'Smart contract implementation',
        'Secure transaction validation model',
    ],
    technologies: ['JavaScript', 'Blockchain Libraries'],
    link: 'https://github.com',
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="w-full bg-secondary/30 py-16 md:py-24">
      <div className="container mx-auto">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
          Featured Project
        </h2>
        <div className="mt-12 flex justify-center">
            <Card className="w-full max-w-3xl overflow-hidden transform-gpu transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="mb-2 font-semibold text-foreground">Key Features:</h3>
                        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
                            {project.keyFeatures.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-2 font-semibold text-foreground">Technologies Used:</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <Badge key={tech} variant="default" className="bg-primary/80 text-primary-foreground">
                                    {tech}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="bg-secondary/50 p-4">
                    <Button asChild className="w-full md:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href={project.link} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-4 w-4" />
                            View on GitHub
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
            </Card>
        </div>
      </div>
    </section>
  );
}
