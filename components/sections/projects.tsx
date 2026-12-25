import Link from "next/link";
import { ChartColumn, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const linkIcons: Record<string, React.ReactNode> = {
  Site: <ExternalLink className="size-3" />,
  Install: <ExternalLink className="size-3" />,
  GitHub: <FaGithub className="size-3" />,
  Frontend: <FaGithub className="size-3" />,
  Pipeline: <FaGithub className="size-3" />,
  Dashboard: <ChartColumn className="size-3" />,
};

const projects = [
  {
    title: "FyteCenter",
    description:
      "UFC stats and win predictions, powered by a nightly data pipeline. Every UFC fight is scraped into BigQuery and shaped by 17 dbt models with 60+ data tests. A prediction model picks winners 63.5% of the time in backtesting (vs. a 54.8% baseline). The same data feeds a Tableau Public dashboard that refreshes daily.",
    stack: ["Python", "BigQuery", "dbt", "scikit-learn", "GitHub Actions", "React", "Supabase", "Tableau"],
    links: [
      { label: "Site", href: "https://fyte-center.vercel.app" },
      { label: "Frontend", href: "https://github.com/peter-chung/fyte-center" },
      { label: "Pipeline", href: "https://github.com/peter-chung/ufc-data-pipeline" },
      { label: "Dashboard", href: "https://public.tableau.com/app/profile/peter.chung3936/viz/UFCExplorer/UFCExplorer" },
    ],
  },
  {
    title: "SwoleMate",
    description:
      "Workout tracker with a public feed where users share their workouts. Installs on mobile as a Progressive Web App, with Supabase handling auth and real-time data. Try the demo, no sign-up needed.",
    stack: ["TypeScript", "Next.js", "React", "PostgreSQL", "Supabase"],
    links: [
      { label: "Site", href: "https://swole-mate-mu.vercel.app" },
      { label: "GitHub", href: "https://github.com/peter-chung/swole-mate" },
    ],
  },
  {
    title: "Watchdog",
    description:
      "Monitors specific parts of any web page, picked with CSS selectors, and emails you when they change. A scheduled Python FastAPI backend runs the checks and sends alerts through Resend. Try the demo, no sign-up needed.",
    stack: ["Python", "FastAPI", "TypeScript", "Next.js", "Supabase", "Resend"],
    links: [
      { label: "Site", href: "https://watch-dog-seven.vercel.app" },
      { label: "GitHub", href: "https://github.com/peter-chung/watch-dog" },
    ],
  },
  {
    title: "FollowFilter",
    description:
      "Chrome extension for Twitch that filters and hides followed streamers by category, on the Following page and in the sidebar. Published on the Chrome Web Store, with settings synced across devices.",
    stack: ["JavaScript", "Manifest V3", "Chrome Extension API"],
    links: [
      { label: "Install", href: "https://chromewebstore.google.com/detail/followfilter/fjlpadhpicjbnomofhhjdokfebnbbllo" },
      { label: "GitHub", href: "https://github.com/peter-chung/FollowFilter" },
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-bold tracking-tight mb-8">
        <span className="text-muted-foreground font-mono text-lg mr-2">
          01.
        </span>
        <span className="text-primary">Projects</span>
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title} className="flex flex-col">
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription className="flex-1">{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 mt-auto">
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="secondary"
                    className="font-mono text-xs"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.links.map((link) => (
                  <Button
                    key={link.label}
                    variant={link.label === "Site" || link.label === "Install" ? "default" : "outline"}
                    size="sm"
                    className="px-3"
                    asChild
                  >
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {linkIcons[link.label]}
                      {link.label}
                    </Link>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
