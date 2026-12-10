import { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { useSeo } from '../hooks/useSeo';
import { SITE } from '../config/site';
import { GENERAL_MESSAGE, buildWhatsAppUrl } from '../lib/whatsapp';
import SectionHeading from '../components/SectionHeading';
import WhatsAppButton from '../components/WhatsAppButton';
import { InstagramIcon, WhatsAppIcon } from '../components/icons';

function Row({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald text-gold">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </span>
      <div>
        <p className="text-xs uppercase tracking-wider text-charcoal-soft">{label}</p>
        <div className="mt-0.5 font-medium text-emerald">{children}</div>
      </div>
    </li>
  );
}

export default function Contact() {
  useSeo({
    title: 'Contact Us',
    description: 'Contact AL SABEEL on WhatsApp for fragrance recommendations, availability and orders.',
    path: '/contact',
  });

  const [form, setForm] = useState({ name: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // No backend: the form composes a WhatsApp message and opens it in a new tab.
  const onSubmit = (e) => {
    e.preventDefault();
    const text = `Hello AL SABEEL, my name is ${form.name.trim()}.\n\n${form.message.trim()}`;
    const url = buildWhatsAppUrl(text);
    if (!url) {
      toast.error('WhatsApp is not set up yet. Please try again later.');
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp…');
  };

  const hasWhatsApp = Boolean(buildWhatsAppUrl(GENERAL_MESSAGE));

  return (
    <div className="container-page py-12 sm:py-16">
      <SectionHeading eyebrow="Contact" title="We would love to hear from you">
        Ask about a fragrance, check availability or place an order. WhatsApp is the fastest way to reach us.
      </SectionHeading>

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <div className="card p-7 sm:p-9">
          <h2 className="text-3xl font-semibold">Get in touch</h2>
          <ul className="mt-7 space-y-6">
            {hasWhatsApp && (
              <Row icon={WhatsAppIcon} label="WhatsApp">
                <a href={buildWhatsAppUrl(GENERAL_MESSAGE)} target="_blank" rel="noopener noreferrer" className="hover:text-gold-dark">
                  Chat with us now
                </a>
              </Row>
            )}
            {SITE.phone && (
              <Row icon={Phone} label="Phone">
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="hover:text-gold-dark">{SITE.phone}</a>
              </Row>
            )}
            {SITE.email && (
              <Row icon={Mail} label="Email">
                <a href={`mailto:${SITE.email}`} className="break-all hover:text-gold-dark">{SITE.email}</a>
              </Row>
            )}
            {SITE.address && <Row icon={MapPin} label="Address">{SITE.address}</Row>}
            {SITE.instagramUrl && (
              <Row icon={InstagramIcon} label="Instagram">
                <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-dark">
                  Follow our latest arrivals
                </a>
              </Row>
            )}
          </ul>
          <WhatsAppButton message={GENERAL_MESSAGE} className="btn-whatsapp mt-9 w-full">
            Start a WhatsApp Chat
          </WhatsAppButton>
        </div>

        <form onSubmit={onSubmit} className="card p-7 sm:p-9" noValidate={false}>
          <h2 className="text-3xl font-semibold">Send us a message</h2>
          <p className="mt-2 text-sm text-charcoal-soft">Write your message here and we will continue the conversation on WhatsApp.</p>
          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="name" className="label">Your name</label>
              <input id="name" required maxLength={80} value={form.name} onChange={set('name')} className="input" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="message" className="label">Message</label>
              <textarea
                id="message"
                required
                rows={5}
                maxLength={1000}
                value={form.message}
                onChange={set('message')}
                className="input resize-y"
                placeholder="I am looking for a long-lasting oud attar…"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              <Send className="h-4 w-4" /> Send via WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
