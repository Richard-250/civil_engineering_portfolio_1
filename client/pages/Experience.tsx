import Layout from "@/components/site/Layout";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/site/Badge";

export default function Experience() {
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Experience</h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {items.map((e) => (
            <article key={e.title} className="rounded-lg border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{e.title}</h3>
                  <div className="text-xs text-muted-foreground">{e.company} • {e.period}</div>
                </div>
                <Badge>{e.type}</Badge>
              </div>
              <ul className="mt-4 list-inside list-disc text-sm text-muted-foreground space-y-1">
                {e.highlights.map((h) => (<li key={h}>{h}</li>))}
              </ul>
              <div className="mt-4">
                <Dialog>
                  <DialogTrigger className="text-sm text-primary hover:underline">Read more</DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{e.title}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      {e.details.map((d, i) => (<p key={i}>{d}</p>))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

const items = [
  {
    title: "Site Engineer",
    company: "ABC Contractors",
    period: "2022 – Present",
    type: "Full-time",
    highlights: [
      "Oversaw structural works and reinforcement placement",
      "Coordinated with subcontractors and ensured daily QA/QC",
    ],
    details: [
      "Reviewed drawings, RFIs, and method statements to ensure compliance with design and safety codes.",
      "Maintained accurate site records and progress reports; supported billing and quantity verification.",
    ],
  },
  {
    title: "Design Intern",
    company: "Structure Studio",
    period: "2021 – 2022",
    type: "Internship",
    highlights: ["Prepared AutoCAD drawings and rebar schedules", "Assisted with quantity take-offs and estimates"],
    details: [
      "Produced clear, accurate drawings under supervision and adhered to office CAD standards.",
      "Collaborated with engineers to model structural elements in Revit and perform design checks.",
    ],
  },
];
