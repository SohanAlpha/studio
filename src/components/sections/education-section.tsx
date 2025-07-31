import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { School, GraduationCap, Percent, MapPin } from 'lucide-react';

const education = {
    school: 'Madhyamgram High School',
    status: 'Class 11 completed (currently pursuing Higher Secondary)',
    score: 'Scored 64%',
    location: 'Madhyamgram',
};

export default function EducationSection() {
  return (
    <section id="education" className="w-full bg-secondary/30 py-16 md:py-24">
      <div className="container mx-auto">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
          Education
        </h2>
        <div className="mt-12 flex justify-center">
          <Card className="w-full max-w-2xl transform-gpu transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <School className="h-6 w-6 text-primary" />
                <span>{education.school}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 text-muted-foreground">
                <GraduationCap className="h-5 w-5 text-accent" />
                <p>{education.status}</p>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <Percent className="h-5 w-5 text-accent" />
                <p>{education.score}</p>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <MapPin className="h-5 w-5 text-accent" />
                <p>{education.location}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
