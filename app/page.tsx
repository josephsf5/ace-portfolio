import HelixRibbonHero from "@/components/ui/helix-ribbon-hero"
import { PortfolioSections } from "@/components/portfolio-sections"
import { HERO_PORTRAIT, HERO_PROJECTS } from "@/data/portfolio"

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#070911] text-[#f0f4ff]">
      <HelixRibbonHero
        brand="ACE // STUDIO"
        greeting="We build"
        name="Together."
        portrait={HERO_PORTRAIT}
        portraitAlt="ACE Studio — Joseph and Thanmai"
        projects={HERO_PROJECTS}
        count="( 7 shipped · ACE AI next )"
        bio="Two builders—full-stack, AI, blockchain, cybersecurity, and business—shipping products from idea to production."
        scrollHint="Scroll to explore"
        background="#1a73e8"
        foreground="#f8faff"
        links={[
          { label: "Duo", href: "#duo" },
          { label: "Delivered", href: "#delivered" },
          { label: "ACE AI", href: "#upcoming" },
          { label: "Contact", href: "#contact" },
        ]}
        cta={{ label: "Start a build", href: "#contact" }}
      />
      <PortfolioSections />
    </main>
  )
}
