import React from 'react';
import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { SectionTitle } from './ui/SectionTitle';
import { Button } from './ui/Button';
import { SITE } from '../data/site';
import { ASSETS } from '../data/assets';

interface ContactSectionProps {
  heading?: string;
  subheading?: string;
  className?: string;
  headingAs?: 'h1' | 'h2';
}

export function ContactSection({
  heading = 'Contact',
  subheading = 'Get in Touch with Ping Perfect',
  className = '',
  headingAs = 'h2'
}: ContactSectionProps) {
  const details = [
  { label: 'Address', value: SITE.address, Icon: MapPinIcon, href: undefined as string | undefined },
  { label: 'Call Us', value: SITE.phone, Icon: PhoneIcon, href: SITE.phoneHref },
  { label: 'Email Us', value: SITE.email, Icon: MailIcon, href: SITE.emailHref }];


  return (
    <section id="contact" className={`relative w-full overflow-hidden bg-night ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: `url(${ASSETS.worldMap})` }} />

      <div className="relative mx-auto max-w-shell px-5 py-16 lg:px-8 lg:py-20">
        <SectionTitle as={headingAs} title={heading} subtitle={subheading} tone="dark" />

        <ul className="mt-12 flex flex-col items-center gap-8 md:flex-row md:justify-center md:gap-12">
          {details.map(({ label, value, Icon, href }) =>
          <li key={label} className="flex flex-col items-center gap-3 text-center">
              <span
              aria-hidden="true"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white">

                <Icon className="h-[18px] w-[18px]" />
              </span>
              <div>
                <p className="text-[15px] font-bold text-white">{label}</p>
                {href ?
              <a
                href={href}
                className="mt-0.5 block text-[13px] text-white/80 transition-colors hover:text-brand">

                    {value}
                  </a> :

              <p className="mt-0.5 text-[13px] text-white/80">{value}</p>
              }
              </div>
            </li>
          )}
        </ul>

        <div className="mt-12 flex justify-center">
          <Button href={SITE.bookingUrl} pill size="lg" className="px-8">
            <i className="bi bi-whatsapp" aria-hidden="true" />
            Book on WhatsApp
          </Button>
        </div>
      </div>
    </section>);

}
