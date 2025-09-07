import Layout from "@/components/site/Layout";
import { GraduationCap, BadgeCheck } from "lucide-react";

export default function Education() {
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Education</h1>
        <ol className="mt-8 relative border-l">
          {timeline.map((t) => (
            <li key={t.title} className="ml-6 mb-10">
              <span className="absolute -left-3 grid h-6 w-6 place-items-center rounded-full border bg-background text-primary">
                <GraduationCap className="h-3.5 w-3.5" />
              </span>
              <h3 className="font-semibold">{t.title}</h3>
              <div className="text-xs text-muted-foreground">{t.school} • {t.years}</div>
              <p className="mt-2 text-sm text-muted-foreground">{t.desc}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-12 text-xl font-semibold">Certifications</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => (
            <div key={c.name} className="group rounded-lg border p-4 transition-colors hover:bg-accent/10">
              <div className="flex items-center gap-2 font-medium"><BadgeCheck className="h-4 w-4 text-primary" /> {c.name}</div>
              <div className="text-xs text-muted-foreground">{c.issuer}</div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

const timeline = [
  { title: "BSc. Civil Engineering", school: "Your University", years: "2018 – 2022", desc: "Core courses in structural analysis, geotechnics, transportation, and water resources." },
];

const certs = [
  { name: "AutoCAD Professional", issuer: "Autodesk" },
  { name: "Revit Architecture / BIM", issuer: "Autodesk" },
  { name: "Project Management (PMP prep)", issuer: "PMI" },
  { name: "Construction Safety", issuer: "Safety Board" },
];
