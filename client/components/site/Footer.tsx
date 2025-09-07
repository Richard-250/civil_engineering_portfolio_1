import { Mail, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground">About</h4>
          <p className="mt-2 text-sm text-muted-foreground/90">Professional civil engineer focused on safe, sustainable infrastructure and modern project delivery.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground">Contact</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> <a href="mailto:gasore@example.com" className="hover:underline">gasore@example.com</a></li>
            <li className="flex items-center gap-2"><Linkedin className="h-4 w-4" /> <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-muted-foreground">Quick Links</h4>
          <ul className="mt-2 space-y-2 text-sm">
            <li><a className="hover:underline" href="#portfolio">Portfolio</a></li>
            <li><a className="hover:underline" href="#skills">Skills</a></li>
            <li><a className="hover:underline" href="#contact">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="container py-4 text-xs text-muted-foreground flex items-center justify-between">
          <span>© {new Date().getFullYear()} MASEZERANO Obed. All rights reserved.</span>
          <span>Built with modern web tech.</span>
        </div>
      </div>
    </footer>
  );
}
