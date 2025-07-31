const languages = [
    { name: 'Bengali', proficiency: 'Native' },
    { name: 'English', proficiency: 'Fluent' },
    { name: 'Hindi', proficiency: 'Conversational' },
];

export default function LanguagesSection() {
  return (
    <section id="languages" className="w-full py-16 md:py-24">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
          Languages
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-8">
          {languages.map((lang) => (
            <div key={lang.name} className="flex flex-col items-center">
              <p className="text-lg font-semibold text-foreground">{lang.name}</p>
              <p className="text-sm text-muted-foreground">{lang.proficiency}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
