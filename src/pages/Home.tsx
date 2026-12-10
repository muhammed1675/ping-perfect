import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Button } from '../components/ui/Button';
import { WhatWeDo } from '../components/home/WhatWeDo';
import { WhyPingPerfect } from '../components/home/WhyPingPerfect';
import { GalleryPreview } from '../components/home/GalleryPreview';
import { FaqSection } from '../components/FaqSection';
import { TeamSection } from '../components/home/TeamSection';
import { ContactSection } from '../components/ContactSection';

export function Home() {
  return (
    <>
      <PageHero
        eyebrow="Ping Perfect"
        title="Home Table Tennis Coaching in Dubai"
        description="Private coaching for children and adults, in your own space. Every program builds sound technique through disciplined training, consistency and a clear long-term pathway."
        actions={
        <>
            <Button to="/contact">
              Book a Home Session
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
          </>
        } />
      
      <WhatWeDo />
      <WhyPingPerfect />
      <GalleryPreview />
      <FaqSection />
      <TeamSection />
      <ContactSection
        subheading="Ready to start your table tennis journey the right way?"
        formTitle="Book a Home Session"
        messagePlaceholder="Tell us about the player, level and preferred training days" />
      
    </>);

}