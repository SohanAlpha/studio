import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone } from 'lucide-react';
import Link from 'next/link';

const contactDetails = {
  email: 'sohanpaul1205007@gmail.com',
  phone: '+91 6289658623',
};

export default function ContactSection() {
  return (
    <section id="contact" className="w-full bg-secondary/30 py-16 md:py-24">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
          Contact Me
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          I'm open to discussing new projects and freelance opportunities. Feel free to reach out!
        </p>
        <div className="mt-12 flex justify-center">
          <Card className="w-full max-w-lg transform-gpu transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardHeader>
              <CardTitle>Get in Touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
                <Button asChild size="lg" className="w-full sm:w-auto">
                  <Link href={`mailto:${contactDetails.email}`}>
                    <Mail className="mr-2" />
                    Email Me
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                  <Link href={`tel:${contactDetails.phone}`}>
                    <Phone className="mr-2" />
                    Call Me
                  </Link>
                </Button>
              </div>
              <div className="mt-4 text-center text-muted-foreground">
                <p>{contactDetails.email}</p>
                <p>{contactDetails.phone}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
