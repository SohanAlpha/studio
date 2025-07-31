import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code2, MonitorSmartphone, Clapperboard, BrainCircuit } from 'lucide-react';

const skills = {
    'Web Development': ['HTML', 'CSS', 'JavaScript'],
    'Programming Languages': ['Java', 'Python'],
    'Tools & Software': ['MS Word', 'Canva', 'Filmora'],
    'Other Skills': ['Fast Typing', 'Video Editing'],
};

const icons = {
    'Web Development': <Code2 className="h-6 w-6" />,
    'Programming Languages': <BrainCircuit className="h-6 w-6" />,
    'Tools & Software': <MonitorSmartphone className="h-6 w-6" />,
    'Other Skills': <Clapperboard className="h-6 w-6" />,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="w-full py-16 md:py-24">
      <div className="container mx-auto">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
          Skills
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(skills).map(([category, skillList]) => (
            <Card key={category} className="transform-gpu transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-primary">
                  {icons[category as keyof typeof icons]}
                  {category}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {skillList.map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-sm">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
