import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 text-center md:flex-row">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sohan Paul. All Rights Reserved.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href="/bio-generator" className="transition-colors hover:text-primary">
                AI Bio Generator Tool
            </Link>
        </div>
      </div>
    </footer>
  );
}
