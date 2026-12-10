import { useSeo } from '../hooks/useSeo';
import { SITE } from '../config/site';

const SECTIONS = [
  {
    title: 'Information we collect',
    body: [
      'AL SABEEL does not require customers to create an account and does not process online payments. We do not collect personal information through this website itself.',
      'If you contact us through WhatsApp, we receive the details you choose to share, such as your name, phone number and the content of your message.',
    ],
  },
  {
    title: 'How we use your information',
    body: [
      'Details you share on WhatsApp are used only to answer your enquiry, confirm availability and arrange your order. We do not sell your information.',
    ],
  },
  {
    title: 'WhatsApp and third-party services',
    body: [
      'Buttons on this site open WhatsApp, which is operated by Meta and governed by its own terms and privacy policy.',
      'Our product catalogue is stored with Google Firebase and product images are delivered by Cloudinary. Like most websites, these providers may process technical data such as your IP address when your browser loads content from them. Fonts are loaded from Google Fonts.',
    ],
  },
  {
    title: 'Cookies and local storage',
    body: [
      'This website does not use advertising or analytics cookies. Administrators who sign in to manage the catalogue use browser storage to keep their session active.',
    ],
  },
  {
    title: 'Your choices',
    body: [
      'You can ask us at any time to delete a WhatsApp conversation or the details you shared with us by contacting us using the details below.',
    ],
  },
  {
    title: 'Changes to this policy',
    body: ['We may update this policy from time to time. The latest version will always be available on this page.'],
  },
];

export default function Privacy() {
  useSeo({
    title: 'Privacy Policy',
    description: 'How AL SABEEL handles your information when you browse our catalogue or contact us on WhatsApp.',
    path: '/privacy-policy',
  });

  return (
    <div className="container-page max-w-3xl py-12 sm:py-16">
      <p className="eyebrow">Legal</p>
      <h1 className="mt-3 text-5xl font-semibold">Privacy Policy</h1>
      <p className="mt-3 text-sm text-charcoal-soft">Last updated: December 2026</p>

      <div className="mt-10 space-y-9">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="text-3xl font-semibold">{s.title}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-charcoal-soft">
              {s.body.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}
        <section>
          <h2 className="text-3xl font-semibold">Contact</h2>
          <p className="mt-3 leading-relaxed text-charcoal-soft">
            Questions about this policy? Reach {SITE.name}
            {SITE.email ? <> at <a className="text-emerald underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></> : ' through the contact page'}.
          </p>
        </section>
      </div>
    </div>
  );
}
