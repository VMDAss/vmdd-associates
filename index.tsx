import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Clock, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand, meta } from "@/components/site/Blocks";
import { POSTS, SERVICES, whatsappLink } from "@/lib/site";

const HERO = "/__l5e/assets-v1/17ff05ba-eb2e-43ec-a45c-5622d65aa557/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => meta("VMD Associates | Chartered Accountants in Coimbatore", "GST, income tax, ROC compliance, company & LLP registration, audit, FSSAI, trademark and startup advisory in Coimbatore."),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-hero-gradient text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest">Chartered Accountants · Coimbatore</p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">Tax, compliance & growth — handled by experts.</h1>
            <p className="mt-5 max-w-xl text-lg opacity-85">VMD Associates helps entrepreneurs, startups and established businesses stay compliant, save tax and make confident financial decisions.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary"><Link to="/book">Book a Consultation</Link></Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"><a href={whatsappLink()} target="_blank" rel="noreferrer">Talk to an Expert</a></Button>
            </div>
          </div>
          <img src={HERO} alt="VMD Associates chartered accountants reviewing documents" width={1472} height={1104} fetchPriority="high" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl" />
        </div>
      </section>

      <section className="border-b">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4">
          {[[ShieldCheck, "Qualified CAs", "ICAI-registered professionals"], [Users, "All business sizes", "Individuals to companies"], [Clock, "On-time filings", "Due-date reminders"], [BadgeCheck, "Transparent fees", "Quoted upfront"]].map(([Icon, t, d]) => {
            const I = Icon as typeof ShieldCheck;
            return <div key={t as string} className="flex gap-3"><I className="size-8 shrink-0 text-primary" /><div><p className="font-semibold">{t as string}</p><p className="text-sm text-muted-foreground">{d as string}</p></div></div>;
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-sm font-semibold uppercase tracking-widest text-primary">Our services</p><h2 className="mt-2 text-3xl font-bold md:text-4xl">Everything your business needs to stay compliant</h2></div>
          <Link to="/services" className="flex items-center gap-1 font-semibold text-primary">All services <ArrowRight className="size-4" /></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Link key={s.slug} to="/services" hash={s.slug} className="group rounded-xl border bg-card p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
              <span className="text-sm font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-bold group-hover:text-primary">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">From our blog</p>
          <h2 className="mt-2 text-3xl font-bold">Insights on tax & compliance</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {POSTS.map((p) => (
              <Link key={p.slug} to="/blog/$slug" params={{ slug: p.slug }} className="rounded-xl bg-card p-6 shadow-sm transition hover:shadow-md">
                <p className="text-xs font-semibold text-primary">{p.category}</p>
                <h3 className="mt-2 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
