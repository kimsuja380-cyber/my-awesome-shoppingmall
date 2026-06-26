import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { BrandStory } from "@/components/brand-story"
import { CollectionPreview } from "@/components/collection-preview"
import { StoreLocations } from "@/components/store-locations"
import { CareersSection } from "@/components/careers-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="bg-background">
      <SiteHeader />
      <HeroSection />
      <BrandStory />
      <CollectionPreview />
      <StoreLocations />
      <CareersSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}
