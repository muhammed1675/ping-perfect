import React from 'react';
import { ArrowRightIcon } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { Button } from '../components/ui/Button';
import { AboutFeatures } from '../components/about/AboutFeatures';
import { AboutStory } from '../components/about/AboutStory';
import { StatsBar } from '../components/about/StatsBar';
import { ExpertiseSection } from '../components/about/ExpertiseSection';
import { PlatformFeatures } from '../components/about/PlatformFeatures';
import { FaqSection } from '../components/FaqSection';
import { ContactSection } from '../components/ContactSection';

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Ping Perfect"
        title="Table Tennis Coaching at Your Home"
        description="Ping Perfect brings table tennis coaching to homes across Dubai, with expert coaches and personalized plans that help every player improve."
        actions={
        <>
            <Button href="#about-story">
              About Us
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Button>
          </>
        }
        checklist={['Expert Coaching', 'Sessions at Your Home', 'Personalized Plans']} />
      
      <AboutFeatures />
      <div id="about-story">
        <AboutStory />
      </div>
      <StatsBar />
      <ExpertiseSection />
      <PlatformFeatures />
      <FaqSection background="cream" />
      <ContactSection
        formTitle="Get in Touch With Us"
        messagePlaceholder="Tell us what you'd like to know about our coaching" />
    </>);

}