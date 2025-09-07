import Layout from "@/components/site/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";

export default function Skills() {
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Skills</h1>
        <Tabs defaultValue="design" className="mt-6">
          <TabsList>
            <TabsTrigger value="design">Design & Analysis</TabsTrigger>
            <TabsTrigger value="survey">Surveying</TabsTrigger>
            <TabsTrigger value="pm">Project Management</TabsTrigger>
            <TabsTrigger value="software">Software/Programming</TabsTrigger>
          </TabsList>
          <TabsContent value="design">
            <Grid items={design} />
          </TabsContent>
          <TabsContent value="survey">
            <Grid items={survey} />
          </TabsContent>
          <TabsContent value="pm">
            <Grid items={pm} />
          </TabsContent>
          <TabsContent value="software">
            <Grid items={software} />
          </TabsContent>
        </Tabs>
      </section>
    </Layout>
  );
}

function Grid({ items }: { items: { name: string; percent: number }[] }) {
  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <SkillCard key={i.name} name={i.name} percent={i.percent} />
      ))}
    </div>
  );
}

function SkillCard({ name, percent }: { name: string; percent: number }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setP(percent));
    return () => cancelAnimationFrame(id);
  }, [percent]);
  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{p}%</span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-muted">
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all" style={{ width: `${p}%` }} />
      </div>
    </div>
  );
}

const design = [
  { name: "Structural Analysis", percent: 86 },
  { name: "ETABS / SAP2000", percent: 80 },
  { name: "Rebar Detailing", percent: 82 },
  { name: "Revit / BIM", percent: 85 },
  { name: "AutoCAD", percent: 92 },
  { name: "Civil 3D", percent: 78 },
];
const survey = [
  { name: "Total Station", percent: 75 },
  { name: "Topographic Survey", percent: 84 },
  { name: "Construction Layout", percent: 82 },
];
const pm = [
  { name: "Scheduling", percent: 80 },
  { name: "QA/QC", percent: 86 },
  { name: "Documentation", percent: 90 },
];
const software = [
  { name: "Excel (Advanced)", percent: 88 },
  { name: "Python (Basics)", percent: 55 },
];
