import Layout from "@/components/site/Layout";

export default function Research() {
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Research & Innovations</h1>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {papers.map((p) => (
            <article key={p.title} className="rounded-lg border bg-card p-5 shadow-sm">
              <h3 className="font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.abstract}</p>
              <a href={p.link} className="mt-3 inline-block text-sm text-primary hover:underline">View PDF / DOI</a>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

const papers = [
  { title: "Optimizing Mix Design for Local Materials", abstract: "An investigation into sustainable concrete mixes using locally available aggregates.", link: "#" },
  { title: "Low-Cost Bridge Abutment Solutions", abstract: "Concept designs and analysis for rural infrastructure.", link: "#" },
];
