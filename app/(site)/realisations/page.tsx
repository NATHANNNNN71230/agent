import { cases } from "@/lib/data/cases";
import CaseCard from "../_components/CaseCard";
import CTAButton from "../_components/CTAButton";
import RollingGallery from "@/components/gallery/RollingGallery";
import FullParticles from "@/components/backgrounds/FullParticles";
export default function RealisationsPage() {
  return (
    <main className="relative overflow-hidden">
      {/* Full screen particle background for an ambient effect */}
      <FullParticles density={0.5} />
      <div className="container relative z-10 py-20">
        {/* Hero section introducing the case studies */}
        <h1 className="text-center text-3xl md:text-4xl font-playfair font-bold text-white">
          <span className="italic text-brand-400 text-4xl md:text-5xl">Nos</span>
          &nbsp;<span className="italic">réalisations</span>
        </h1>
        <p className="mt-3 mx-auto max-w-2xl text-center text-zinc-300 italic">
          Découvrez quelques projets récents. Des études de cas détaillées sont disponibles sur demande.
        </p>
        {/* Rolling gallery of case covers for a dynamic preview */}
        <div className="mt-10">
          <RollingGallery />
        </div>
        {/* Grid of case cards. Hover animations are handled inside CaseCard via framer-motion */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cases.map((c) => (
            <CaseCard
              key={c.slug}
              title={c.title}
              tag={c.tag}
              img={c.cover}
              href={`/realisations/${c.slug}`}
            />
          ))}
        </div>
        {/* Call to action encouraging visitors to discuss their own project */}
        <div className="mt-12 text-center">
          <CTAButton
            href="/contact"
            className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20"
          >
            Discuter de votre projet
          </CTAButton>
        </div>
      </div>
    </main>
  );
}
