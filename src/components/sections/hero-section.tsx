import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 md:grid-cols-2">
            <div className="flex flex-col items-start space-y-6">
                <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                    Sohan Paul
                </h1>
                <p className="text-xl font-medium text-foreground md:text-2xl">
                    Full-Stack Developer
                </p>
                <div className="space-y-3 text-muted-foreground">
                    <div className="flex items-center gap-3">
                        <Phone className="h-5 w-5 text-primary" />
                        <span>+91 6289658623</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-primary" />
                        <span>sohanpaul1205007@gmail.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span>Madhyamgram, Chandigarh</span>
                    </div>
                </div>
            </div>
            <div className="flex justify-center">
                <Image
                    src="https://placehold.co/400x400.png"
                    width={400}
                    height={400}
                    alt="Sohan Paul"
                    data-ai-hint="professional headshot"
                    className="rounded-full border-8 border-primary/10 object-cover shadow-2xl"
                />
            </div>
        </div>
    </section>
  );
}
