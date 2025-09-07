import Layout from "@/components/site/Layout";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Users, MessageSquare, Award, ShieldCheck } from "lucide-react";

export default function SoftSkills() {
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Soft Skills & Achievements</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="grid gap-4">
            <Skill icon={<Users className="h-5 w-5" />} title="Teamwork" desc="Collaborates effectively with diverse project teams." />
            <Skill icon={<MessageSquare className="h-5 w-5" />} title="Communication" desc="Clear technical communication and reporting." />
            <Skill icon={<ShieldCheck className="h-5 w-5" />} title="Safety & Ethics" desc="Upholds high standards of safety and responsibility." />
          </div>
          <div className="relative">
            <h2 className="text-xl font-semibold">Awards & Scholarships</h2>
            <div className="mt-4">
              <Carousel>
                <CarouselContent>
                  {awards.map((a) => (
                    <CarouselItem key={a.title} className="md:basis-1/2 lg:basis-1/3">
                      <div className="rounded-lg border p-5 h-full">
                        <div className="flex items-center gap-3">
                          <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><Award className="h-5 w-5" /></div>
                          <div>
                            <div className="font-medium">{a.title}</div>
                            <div className="text-xs text-muted-foreground">{a.issuer}</div>
                          </div>
                        </div>
                        <p className="mt-3 text-sm text-muted-foreground">{a.desc}</p>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
              </Carousel>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function Skill({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">{icon}</div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-muted-foreground">{desc}</div>
        </div>
      </div>
    </div>
  );
}

const awards = [
  { title: "Dean's List", issuer: "University", desc: "Top academic performance across engineering courses." },
  { title: "Best Capstone Project", issuer: "Engineering Faculty", desc: "Recognized for innovative design and presentation." },
  { title: "Scholarship of Merit", issuer: "National Board", desc: "Awarded for excellence and leadership." },
];
