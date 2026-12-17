import ContactForm from "./ContactForm";
import { CONTACT } from "@/lib/contact";

interface ContactSectionProps {
  id?: string;
}

// Links on the blue surface are white and underlined: white on brand blue is
// 4.6:1, and the underline marks them as links without relying on colour.
const link =
  "underline decoration-2 underline-offset-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

// Server Component shell: only the form needs the browser.
const ContactSection = ({ id }: ContactSectionProps) => (
  <section id={id} aria-labelledby="contact-heading" className="surface-blue py-16 sm:py-24 lg:py-28">
    <div className="container mx-auto px-4 lg:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-14">
        <div>
          <h2
            id="contact-heading"
            className="font-heading text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] leading-[1.15] font-extrabold tracking-tight text-balance"
          >
            Questions? Ask us anything.
          </h2>
          <p className="mt-3 text-[1.0625rem] leading-relaxed sm:mt-4 sm:text-lg">
            Send a message and we&apos;ll reply by email, or drop by the centre.
          </p>

          <dl className="mt-7 grid gap-5 text-base leading-normal sm:mt-10 sm:text-[1.0625rem]">
            <div>
              <dt className="font-bold">Visit</dt>
              <dd className="mt-0.5">{CONTACT.address}</dd>
            </div>
            <div>
              <dt className="font-bold">Email</dt>
              <dd className="mt-0.5">
                <a href={`mailto:${CONTACT.email}`} className={link}>
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-bold">WhatsApp</dt>
              <dd className="mt-0.5">
                <a href={CONTACT.whatsapp.href} className={link}>
                  {CONTACT.whatsapp.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-bold">Hours</dt>
              <dd className="mt-0.5">{CONTACT.hours}</dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </div>
    </div>
  </section>
);

export default ContactSection;
