import Layout from "@/components/site/Layout";
import { Badge } from "@/components/site/Badge";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Phone, Award } from "lucide-react";

export default function About() {
  return (
    <Layout>
      <section className="container py-16">
        <Badge>About</Badge>
        <h1 className="mt-4 text-3xl font-bold">MASEZERANO Obed</h1>
        <p className="mt-2 max-w-3xl text-muted-foreground">
          Civil Engineer passionate about resilient structures and sustainable development. Experienced in structural design, site supervision, and project delivery across buildings and transport infrastructure.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
          <a className="inline-flex items-center gap-2 rounded-md border px-3 py-2 hover:bg-accent/20" href="mailto:contact@obed.engineer"><Mail className="h-4 w-4" /> contact@obed.engineer</a>
          <a className="inline-flex items-center gap-2 rounded-md border px-3 py-2 hover:bg-accent/20" href="tel:+250791762918"><Phone className="h-4 w-4" /> +250 791 762 918</a>
          <a className="inline-flex items-center gap-2 rounded-md border px-3 py-2 hover:bg-accent/20" href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4" /> LinkedIn</a>
          <Button asChild><a href="/cv">Download CV</a></Button>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Professional Summary</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Results-driven engineer with strong fundamentals in structural analysis, AutoCAD/Revit drafting, and site coordination. Adept at collaborating with multidisciplinary teams and communicating technical information clearly.
            </p>
            <h3 className="mt-6 text-sm font-semibold text-muted-foreground">Career Objective</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              To contribute to safe, efficient, and sustainable infrastructure projects while advancing expertise in BIM and modern design workflows.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-2"><Award className="h-4 w-4 text-primary" /> Committed to safety-first design</li>
              <li className="flex items-center gap-2"><Award className="h-4 w-4 text-primary" /> Strong documentation and QA/QC habits</li>
              <li className="flex items-center gap-2"><Award className="h-4 w-4 text-primary" /> Continuous learning in BIM and codes</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Key Tools Proficiency</h2>
            <div className="mt-4 space-y-4">
              {skills.map((s) => (
                <div key={s.name} className="rounded-lg border p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{s.name}</span>
                    <span className="text-muted-foreground">{s.percent}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-muted">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent" style={{ width: `${s.percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

const skills = [
  { name: "AutoCAD", percent: 92 },
  { name: "Revit / BIM", percent: 85 },
  { name: "ETABS / SAP2000", percent: 80 },
  { name: "Civil 3D", percent: 78 },
  { name: "Project Management", percent: 88 },
];
