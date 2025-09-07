import Layout from "@/components/site/Layout";

export default function References() {
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">References</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {refs.map((r) => (
            <div key={r.name} className="rounded-lg border bg-card p-5 shadow-sm">
              <div className="font-semibold">{r.name}</div>
              <div className="text-xs text-muted-foreground">{r.title} • {r.company}</div>
              <p className="mt-3 text-sm text-muted-foreground italic">“{r.quote}”</p>
              <div className="mt-3 text-sm">
                <a className="hover:underline" href={`mailto:${r.email}`}>{r.email}</a> • <a className="hover:underline" href={`tel:${r.phone}`}>{r.phone}</a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}

const refs = [
  { name: "Jane Doe", title: "Senior Structural Engineer", company: "Structure Studio", email: "jane@example.com", phone: "+250700000001", quote: "Obed is diligent, reliable, and detail-oriented." },
  { name: "John Smith", title: "Project Manager", company: "ABC Contractors", email: "john@example.com", phone: "+250700000002", quote: "Consistently delivers high-quality work under pressure." },
];
