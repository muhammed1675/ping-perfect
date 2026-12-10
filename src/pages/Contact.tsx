import React from 'react';
import { ContactSection } from '../components/ContactSection';

export function Contact() {
  return (
    <ContactSection
      headingAs="h1"
      heading="Contact Us"
      subheading="Get in Touch with Ping Perfect"
      formTitle="Get in Touch With Us"
      messagePlaceholder="Write your message to Ping Perfect"
      className="py-4 lg:py-8" />);


}