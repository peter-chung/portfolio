"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useActiveSection } from "@/components/active-section-context";

export default function Hero() {
  const { setActive } = useActiveSection();

  function navigateTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", `#${id}`);
    setActive(id);
  }

  return (
    <section className="mx-auto max-w-4xl px-6 py-24 sm:py-32">
      <p className="text-2xl text-muted-foreground font-mono mb-4">
        👋 Hello, I&apos;m
      </p>
      <h1 className="text-6xl sm:text-8xl tracking-tight mb-4 font-(family-name:--font-brand)">
        Peter <span className="text-primary">Chung</span>
      </h1>
      <p className="text-2xl sm:text-4xl tracking-widest uppercase mb-6 font-(family-name:--font-brand)">
        Software &amp; Data <span className="text-primary">Engineer</span>
      </p>
      <p className="text-sm text-muted-foreground max-w-xl leading-relaxed mb-8">
        Developer with a background in IT audit at KPMG and hands-on full-stack
        and data projects. I build web apps and data pipelines in JavaScript and
        Python, and bring an auditor&apos;s attention to detail, from validating
        that data is complete and accurate to testing how code changes are
        approved and deployed.
        Currently open to new opportunities.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={() => navigateTo("projects")}>
          View Projects
        </Button>
<Button size="lg" variant="outline" asChild>
          <Link href="https://docs.google.com/document/d/1HY51Qdgz7-rgDAALICUOrRtB_g_zzihByN_faE8zSqU/preview" target="_blank" rel="noopener noreferrer">
            Resume
          </Link>
        </Button>
      </div>
    </section>
  );
}
