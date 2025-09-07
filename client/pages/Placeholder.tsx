import Layout from "@/components/site/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Placeholder({ title }: { title: string }) {
  return (
    <Layout>
      <section className="container py-20">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-4 text-muted-foreground">
            This page is ready to be customized with your real content. Ask to fill this page with your details (education, projects, skills, etc.) and it will be built to match your portfolio.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <Button asChild><Link to="/">Back to Home</Link></Button>
            <Button variant="outline" asChild><a href="#contact">Go to Contact</a></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
