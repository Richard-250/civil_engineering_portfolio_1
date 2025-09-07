import Layout from "@/components/site/Layout";
import { Button } from "@/components/ui/button";

export default function CV() {
  return (
    <Layout>
      <section className="container py-10 print:py-0">
        <div className="flex items-center justify-between print:hidden">
          <h1 className="text-2xl font-bold">MASEZERANO Obed — Curriculum Vitae</h1>
          <Button onClick={() => window.print()}>Download PDF</Button>
        </div>
        <article className="mt-6 grid gap-6 rounded-lg border bg-card p-6 shadow-sm print:border-0 print:shadow-none">
          <header>
            <h2 className="text-xl font-semibold">Profile</h2>
            <p className="mt-2 text-sm text-muted-foreground">Civil Engineer specializing in structural design, BIM, and site supervision. Focused on safety, sustainability, and effective project delivery.</p>
          </header>
          <section>
            <h3 className="font-semibold">Contact</h3>
            <ul className="mt-2 text-sm text-muted-foreground">
              <li>Email: contact@obed.engineer</li>
              <li>Phone: +250 700 000 000</li>
              <li>LinkedIn: linkedin.com/in/obed</li>
            </ul>
          </section>
          <section>
            <h3 className="font-semibold">Skills</h3>
            <p className="mt-2 text-sm text-muted-foreground">AutoCAD, Revit/BIM, ETABS/SAP2000, Civil 3D, QA/QC, Scheduling, Documentation.</p>
          </section>
          <section>
            <h3 className="font-semibold">Experience</h3>
            <ul className="mt-2 list-disc list-inside text-sm text-muted-foreground">
              <li>Site Engineer — ABC Contractors (2022–Present)</li>
              <li>Design Intern — Structure Studio (2021–2022)</li>
            </ul>
          </section>
          <section>
            <h3 className="font-semibold">Education</h3>
            <p className="mt-2 text-sm text-muted-foreground">BSc. Civil Engineering — Your University (2018–2022)</p>
          </section>
        </article>
      </section>
    </Layout>
  );
}
