import Layout from "@/components/site/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

const all = [
  { title: "Bridge Abutment Detail", category: "Bridges", src: "/placeholder.svg" },
  { title: "BIM Model — Office Block", category: "Buildings", src: "/placeholder.svg" },
  { title: "Road Alignment", category: "Roads", src: "/placeholder.svg" },
  { title: "Materials Lab Report", category: "Research", src: "/placeholder.svg" },
];

export default function Projects() {
  const categories = ["All", "Bridges", "Buildings", "Roads", "Research"] as const;
  return (
    <Layout>
      <section className="container py-16">
        <h1 className="text-3xl font-bold">Projects / Portfolio</h1>
        <Tabs defaultValue="All" className="mt-6">
          <TabsList className="flex-wrap">
            {categories.map((c) => (
              <TabsTrigger key={c} value={c}>{c}</TabsTrigger>
            ))}
          </TabsList>
          {categories.map((c) => (
            <TabsContent key={c} value={c}>
              <Gallery items={c === "All" ? all : all.filter((i) => i.category === c)} />
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </Layout>
  );
}

function Gallery({ items }: { items: typeof all }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((g) => (
        <figure key={g.title} className="group relative overflow-hidden rounded-lg border bg-card shadow-sm">
          <Dialog>
            <DialogTrigger asChild>
              <img src={g.src} alt={g.title} className="h-52 w-full cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-105" />
            </DialogTrigger>
            <DialogContent className="max-w-3xl p-0 overflow-hidden">
              <img src={g.src} alt={g.title} className="w-full object-contain" />
              <div className="p-4 text-sm">{g.title} — <span className="text-muted-foreground">{g.category}</span></div>
            </DialogContent>
          </Dialog>
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 text-sm text-white">
            <div className="font-medium">{g.title}</div>
            <div className="opacity-80">{g.category}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
