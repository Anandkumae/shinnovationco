import { Globe } from "lucide-react";

export default function OurMission() {
  return (
    <section id="mission" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-6 items-center">
          <div className="flex flex-col justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">
                Our Mission
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
                Fostering the Human-Nature Connection
              </h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                To serve and uplift all beings on our planet through meaningful innovation, compassion and conscious action. We believe in creating and promoting technologies that foster the human-nature connection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
