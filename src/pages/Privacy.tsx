import Reveal from '../components/Reveal';
import { SectionHead } from '../components/ui';
import { brand } from '../data/site';
import { useSeo } from '../lib/seo';

export const PRIVACY_UPDATED = '4 December 2026';

/**
 * Written from what the site actually does: the enquiry form, the chatbot's
 * support tickets, first-party visit counting, Google Analytics behind the
 * cookie banner, Brevo for transactional email and Cloudflare for hosting.
 */
const SECTIONS: { id: string; title: string; body: (string | string[])[] }[] = [
  {
    id: 'who-we-are',
    title: '1. Who we are',
    body: [
      `${brand.name} is a technology company headquartered in ${brand.city}, building custom software, AI, cloud and IoT systems. This policy explains what personal information we collect through ${'kineticbay.in'}, why we collect it, and the choices you have.`,
      `For anything in this policy, you can reach us at ${brand.email}.`,
      'For the purposes of India’s Digital Personal Data Protection Act, 2023, Kinetic Bay is the Data Fiduciary for the information described here. For visitors in the European Economic Area or the United Kingdom, we act as the data controller.',
    ],
  },
  {
    id: 'what-we-collect',
    title: '2. What we collect, and why',
    body: [
      'We only ask for what we need to answer you and deliver work. We do not buy personal data, and we do not sell yours.',
      [
        '**Enquiries.** When you submit the contact form, we collect your name, email address, company name, the service you are interested in, any budget and timeline you choose to share, and your message. We use this to reply, prepare a quotation and keep track of our conversation.',
        '**Support requests.** If you raise a ticket through the chat assistant, we collect your name, email address, the category and priority you select, and the description of your issue, so we can resolve it and send you updates. A reference number lets you check progress.',
        '**Email you send us.** If you email us directly, we keep that correspondence so we have a record of what was agreed.',
        '**Website usage.** We count visits so we know which pages are useful. This records the page address, a randomly generated visitor identifier stored in your browser, your general device type (desktop, mobile or tablet) and the time of the visit. We do not use it to identify you personally.',
        '**Technical data.** Our hosting provider processes your IP address and browser details to serve the site securely and block abuse. We do not use IP addresses to build profiles.',
      ],
      'We do not knowingly collect special or sensitive categories of personal data through this website. Please do not include such information in the message box.',
    ],
  },
  {
    id: 'cookies',
    title: '3. Cookies and similar technologies',
    body: [
      'When you first visit, a banner asks what you allow. Nothing optional is stored until you choose.',
      [
        '**Strictly necessary.** A small record of your cookie choice, and a visitor identifier used to count unique visits. These are always active because the site cannot work properly or measure basic traffic without them.',
        '**Analytics.** If you accept, Google Analytics 4 sets cookies to measure how the site is used, which pages are read and how people arrive. Until you accept, Google Analytics is loaded in a consent-denied state and stores nothing on your device.',
        '**Marketing.** We do not currently run advertising or retargeting cookies. If that changes, we will ask for your consent first and update this policy.',
      ],
      'You can change or withdraw your choice at any time through the cookie settings on the site, or by clearing cookies and site data in your browser.',
    ],
  },
  {
    id: 'how-we-use',
    title: '4. How we use your information',
    body: [
      [
        'To reply to your enquiry, prepare proposals and provide the services you ask for.',
        'To provide support, resolve tickets and send you updates about them.',
        'To keep records of projects, quotations and payments received.',
        'To understand how the website is used and improve it.',
        'To keep the site and our systems secure, and to prevent abuse.',
        'To meet our legal, accounting and tax obligations.',
      ],
      'We rely on your consent for analytics cookies, on the steps needed to enter into or perform a contract with you for enquiries and project work, on our legitimate interests in running and securing the site, and on legal obligation where the law requires us to keep records.',
      'We do not use your information to make automated decisions that produce legal or similarly significant effects about you.',
    ],
  },
  {
    id: 'sharing',
    title: '5. Who we share it with',
    body: [
      'We never sell your personal data. We share it only with service providers who help us run the business, and only to the extent they need it:',
      [
        '**Cloudflare** — hosting, content delivery, security and our database.',
        '**Brevo** — sending transactional email, such as enquiry confirmations and ticket updates.',
        '**Google** — Google Analytics, where you have accepted analytics cookies, and Google Fonts, which serves the site’s typefaces.',
      ],
      'These providers act on our instructions under their own contractual and security obligations. We may also disclose information if required by law, a court or a regulator, or to establish or defend legal claims.',
    ],
  },
  {
    id: 'transfers',
    title: '6. Where your information is stored',
    body: [
      'Our website and database run on Cloudflare’s global network, and our email and analytics providers operate internationally. This means your information may be processed on servers outside India, including in the European Union and the United States.',
      'Where information is transferred outside your country, we rely on our providers’ safeguards, such as standard contractual clauses and equivalent protections, so your data stays protected to the standard described in this policy.',
    ],
  },
  {
    id: 'retention',
    title: '7. How long we keep it',
    body: [
      [
        '**Enquiries that do not become projects** — kept for up to 24 months, then deleted or anonymised.',
        '**Support tickets** — kept for up to 24 months after they are closed, so we can see the history if an issue returns.',
        '**Client and project records, including payments** — kept for as long as the relationship lasts and afterwards for the period required by Indian tax and company law, normally 8 years.',
        '**Website analytics** — aggregate counts are kept indefinitely; individual visit records are kept for a short period only.',
      ],
      'When information is no longer needed for the purpose it was collected for, we delete it or remove anything that identifies you.',
    ],
  },
  {
    id: 'your-rights',
    title: '8. Your rights',
    body: [
      'Depending on where you live, you have the following rights over your personal data:',
      [
        '**Access** — ask for a copy of the information we hold about you, and a summary of how it is processed.',
        '**Correction** — ask us to correct information that is inaccurate, incomplete or out of date.',
        '**Erasure** — ask us to delete your information where we no longer have a reason to keep it.',
        '**Withdraw consent** — change your cookie choices, or ask us to stop processing that relies on your consent, at any time.',
        '**Grievance redressal** — under the DPDP Act, raise a complaint with us about how your data is handled, and have it addressed.',
        '**Nominate** — under the DPDP Act, nominate someone to exercise your rights if you are unable to.',
        '**Object and restrict, and portability** — where the GDPR applies, object to or restrict certain processing, and receive your data in a portable format.',
      ],
      `To exercise any of these, email ${brand.email} with the words "Privacy request" in the subject line. We will confirm receipt and respond within 30 days. We may ask you to verify your identity before we act, so that we do not disclose your information to someone else.`,
      'If you are not satisfied with our response, you may complain to the Data Protection Board of India, or to your local supervisory authority if you are in the EEA or UK.',
    ],
  },
  {
    id: 'security',
    title: '9. How we protect your information',
    body: [
      'We take security seriously, because our clients trust us with their systems. Measures include encryption in transit using HTTPS across the whole site, access to internal systems restricted by role and protected by multi-factor authentication, passwords stored only as salted hashes, an audit trail of changes to records, and signed confidentiality agreements with our team.',
      'No method of transmission or storage is completely secure. If a personal data breach occurs that is likely to affect you, we will notify you and the relevant authority as required by law.',
    ],
  },
  {
    id: 'children',
    title: '10. Children',
    body: [
      'This website is intended for businesses and is not directed at children. We do not knowingly collect personal data from anyone under 18. If you believe a child has provided us with personal data, contact us and we will delete it.',
    ],
  },
  {
    id: 'changes',
    title: '11. Changes to this policy',
    body: [
      `We may update this policy as our services or the law change. The date at the top always shows when it was last revised. If a change materially affects how we use your information, we will make that clear on the site.`,
    ],
  },
  {
    id: 'contact',
    title: '12. Contact us',
    body: [
      `For any question about this policy, or to exercise your rights, write to us at ${brand.email}. We aim to reply within 24 hours on working days, and in all cases within 30 days for formal privacy requests.`,
      `Kinetic Bay, ${brand.city}.`,
    ],
  },
];

/** Renders **bold** segments without pulling in a markdown dependency. */
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**')
          ? <strong key={i} className="text-ink font-semibold">{part.slice(2, -2)}</strong>
          : <span key={i}>{part}</span>,
      )}
    </>
  );
}

export default function Privacy() {
  useSeo(
    'Privacy Policy | Kinetic Bay',
    'How Kinetic Bay collects, uses and protects your personal information, your rights under India’s DPDP Act 2023 and the GDPR, and how to contact us about them.',
  );

  return (
    <>
      <section className="pt-32 pb-10 md:pt-40 md:pb-14 border-b border-border">
        <div className="max-w-[860px] mx-auto px-6">
          <SectionHead eyebrow="Legal" title="Privacy Policy" className="mb-4" />
          <Reveal>
            <p className="text-text-secondary text-[15px] leading-relaxed max-w-2xl">
              We ask for as little as possible, use it only to do the work you asked for, and never sell it.
              This page explains exactly what that means.
            </p>
            <p className="text-[13px] text-text-secondary/70 mt-5 font-mono">Last updated: {PRIVACY_UPDATED}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-py">
        <div className="max-w-[860px] mx-auto px-6">
          {/* Jump links: a long legal page is easier to use with a map at the top */}
          <Reveal>
            <nav aria-label="On this page" className="mb-14 rounded-2xl border border-border bg-surface/40 p-5">
              <h2 className="font-mono text-[10px] tracking-[0.25em] uppercase text-text-secondary mb-3">On this page</h2>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-[14px] text-text-secondary hover:text-primary transition-colors">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>

          <div className="space-y-12">
            {SECTIONS.map((s) => (
              <Reveal key={s.id}>
                <article id={s.id} className="scroll-mt-28">
                  <h2 className="font-heading font-bold text-ink text-xl md:text-2xl tracking-[-0.01em] mb-4">{s.title}</h2>
                  <div className="space-y-4">
                    {s.body.map((block, i) =>
                      Array.isArray(block) ? (
                        <ul key={i} className="space-y-2.5 pl-1">
                          {block.map((item, j) => (
                            <li key={j} className="flex gap-3 text-text-secondary text-[15px] leading-relaxed">
                              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" aria-hidden />
                              <span><RichText text={item} /></span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p key={i} className="text-text-secondary text-[15px] leading-relaxed">
                          <RichText text={block} />
                        </p>
                      ),
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
