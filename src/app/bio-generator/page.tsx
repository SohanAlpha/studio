import BioGeneratorClientPage from './client-page';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function BioGeneratorPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center justify-between">
            <h1 className="text-xl font-bold font-headline text-primary">AI Bio Generator</h1>
            <Button asChild variant="outline">
                <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" />Back to Portfolio</Link>
            </Button>
        </div>
      </header>
      <main>
        <BioGeneratorClientPage />
      </main>
    </div>
  );
}
