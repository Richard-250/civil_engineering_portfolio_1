import { useEffect, useState } from "react";
import Layout from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/site/Badge";
import { Building2, Ruler, Cog, FileDown, Layers3, LineChart } from "lucide-react";

export default function Index() {

  return (
    <Layout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,theme(colors.primary.DEFAULT)/15%,transparent_40%),radial-gradient(ellipse_at_bottom_right,theme(colors.accent.DEFAULT)/15%,transparent_40%)]" />
        <div className="container grid gap-10 py-20 md:grid-cols-2 md:items-center">
          <div className="animate-fade-up">
            <Badge>Professional Civil Engineer</Badge>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              MASEZERANO Obed
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Designing sustainable and safe infrastructure solutions with a focus on bridges, buildings, and transportation systems.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="#portfolio">View Portfolio</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="#contact">Contact Me</a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="/cv">
                  <FileDown className="mr-2" /> Download CV
                </a>
              </Button>
            </div>
          </div>
          <div className="md:justify-self-end">
            <div className="relative mx-auto h-56 w-56 md:h-72 md:w-72">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent opacity-20 blur-2xl" />
              <div className="relative grid h-full w-full place-items-center rounded-full border bg-card shadow-xl">
                <span className="text-5xl font-bold text-primary">MO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick highlights */}
      <section className="container py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <Feature icon={<Building2 className="h-5 w-5" />} title="Structural Design" desc="Reinforced concrete, steel structures, and seismic design principles for resilient infrastructure." />
          <Feature icon={<Ruler className="h-5 w-5" />} title="Surveying & Site" desc="Topographic surveying, site planning, and construction layout with precision and safety." />
          <Feature icon={<Cog className="h-5 w-5" />} title="Project Delivery" desc="Project management, QA/QC, and documentation for on-time, high-quality delivery." />
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="border-t bg-muted/20">
        <div className="container py-16">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold">Core Skills</h2>
            <p className="mt-2 text-muted-foreground">Tools and disciplines across design, surveying, and management.</p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Skill name="AutoCAD" percent={92} />
            <Skill name="Revit / BIM" percent={85} />
            <Skill name="ETABS / SAP2000" percent={80} />
            <Skill name="Civil 3D" percent={78} />
            <Skill name="Project Management" percent={88} />
            <Skill name="Quantity Survey" percent={74} />
          </div>
        </div>
      </section>

      {/* Portfolio preview */}
      <section id="portfolio" className="container py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">Selected Projects</h2>
          <p className="mt-2 text-muted-foreground">A snapshot of drawings, BIM models, and site work. Explore more on the Projects page.</p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((g) => (
            <figure key={g.title} className="group relative overflow-hidden rounded-lg border bg-card shadow-sm">
              <img src={g.src} alt={g.title} className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-sm text-white">
                <div className="font-medium">{g.title}</div>
                <div className="opacity-80">{g.category}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8">
          <Button variant="outline" asChild>
            <a href="/projects">View all projects</a>
          </Button>
        </div>
      </section>

      {/* Experience and metrics */}
      <section className="border-t bg-muted/20">
        <div className="container py-16 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold">Experience</h2>
            <p className="mt-2 text-muted-foreground">Hands-on experience delivering safe and sustainable infrastructure across buildings and transport.</p>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="rounded-md border p-4"><span className="font-semibold">Site Engineer</span> — Oversaw structural works, quality control, and contractor coordination.</li>
              <li className="rounded-md border p-4"><span className="font-semibold">Design Intern</span> — Assisted with AutoCAD drafting, quantity take-offs, and reinforcement detailing.</li>
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Stat icon={<Layers3 className="h-5 w-5" />} label="Projects" value="> 15" />
            <Stat icon={<LineChart className="h-5 w-5" />} label="Years" value="> 3" />
            <Stat icon={<Building2 className="h-5 w-5" />} label="Disciplines" value="Bridges, Buildings, Roads" />
            <Stat icon={<Cog className="h-5 w-5" />} label="Certifications" value="AutoCAD, Revit, Safety" />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container py-16">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold">Get in touch</h2>
          <p className="mt-2 text-muted-foreground">For roles, collaborations, or consulting — I’ll reply promptly.</p>
        </div>
        <form className="mt-8 grid gap-4 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm font-medium">Name</label>
            <input id="name" name="name" className="h-11 rounded-md border bg-background px-3 outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required />
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input id="email" type="email" name="email" className="h-11 rounded-md border bg-background px-3 outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required />
          </div>
          <div className="sm:col-span-2 grid gap-2">
            <label htmlFor="message" className="text-sm font-medium">Message</label>
            <textarea id="message" name="message" rows={4} className="rounded-md border bg-background p-3 outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" required />
          </div>
          <div>
            <Button type="submit">Send Message</Button>
          </div>
        </form>
      </section>
    </Layout>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm transition-colors hover:bg-accent/10">
      <div className="flex items-center gap-3 text-primary">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">{icon}</div>
        <h3 className="font-semibold">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}

function Skill({ name, percent }: { name: string; percent: number }) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{percent}%</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-muted">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary">{icon}</div>
        <div>
          <div className="text-xs text-muted-foreground">{label}</div>
          <div className="font-semibold">{value}</div>
        </div>
      </div>
    </div>
  );
}

const gallery = [
  { title: "Bridge Abutment Detail", category: "Bridges", src: "/placeholder.svg" },
  { title: "BIM Model — Office Block", category: "Buildings", src: "/placeholder.svg" },
  { title: "Road Alignment", category: "Roads", src: "/placeholder.svg" },
];
