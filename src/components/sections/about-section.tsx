export default function AboutSection() {
    return (
      <section id="about" className="w-full py-16 md:py-24">
        <div className="container mx-auto flex flex-col items-center text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
            About Me
          </h2>
          <div className="mt-8 max-w-3xl space-y-4">
            <p className="text-xl text-foreground">
              Motivated and self-taught learner with a strong foundation in web development and programming.
            </p>
            <p className="text-muted-foreground">
              Seeking opportunities to apply technical skills and creative problem-solving in real-world projects and freelance work. Committed to continuous learning and delivering impactful digital solutions.
            </p>
          </div>
        </div>
      </section>
    );
  }
  