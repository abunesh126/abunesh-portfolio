import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import brandLogo from '../assets/profile/logo.svg';
import { contactSocialLinks, profile } from '../data/site';

type SubmissionState =
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }
  | null;

function readSetting(value: string | undefined) {
  const setting = value?.trim();
  return setting && !setting.startsWith('your_emailjs_') ? setting : '';
}

const serviceId = readSetting(import.meta.env.VITE_EMAILJS_SERVICE_ID);
const templateId = readSetting(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
const publicKey = readSetting(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
const isEmailConfigured = Boolean(serviceId && templateId && publicKey);

export default function ContactSection() {
  const [isSending, setIsSending] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>(null);
  const sending = useRef(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current || !isEmailConfigured) return;

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const formData = new FormData(form);
    if (formData.get('website')) return;
    const name = String(formData.get('name') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    if (!name || !subject || !message) {
      setSubmission({ type: 'error', message: 'Enter a name, subject and message before sending.' });
      return;
    }

    sending.current = true;
    setIsSending(true);
    setSubmission(null);

    try {
      const { send } = await import('@emailjs/browser');
      await send(
        serviceId,
        templateId,
        {
          from_name: name,
          reply_to: formData.get('email'),
          subject,
          message,
        },
        { publicKey, limitRate: { id: 'portfolio-contact', throttle: 10000 } },
      );
      form.reset();
      setSubmission({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' });
    } catch (error) {
      const rateLimited = typeof error === 'object' && error !== null && 'status' in error && error.status === 429;
      setSubmission({
        type: 'error',
        message: rateLimited
          ? 'Message sending is temporarily limited. Please wait and try again.'
          : 'Your message could not be sent. Please try again or use the GitHub link instead.',
      });
    } finally {
      sending.current = false;
      setIsSending(false);
    }
  };

  return (
    <section
      className="contact-section contact-page section-shell"
      id="contact"
      tabIndex={-1}
    >
      <header className="contact-heading">
        <div>
          <span className="eyebrow">HAVE AN IDEA?</span>
          <h2>Let's connect<span>.</span></h2>
        </div>
        <p>Open to opportunities in software development, AI engineering, meaningful collaborations and innovative projects.</p>
      </header>

      <div className="contact-cards">
        <article className="contact-card social-card">
          <div className="contact-card-heading">
            <span className="eyebrow">ELSEWHERE ON THE WEB</span>
            <h3>Find me online</h3>
          </div>
          <div className="social-pills" aria-label="Social profiles">
            {contactSocialLinks.map(({ label, href, icon }) => (
              <a
                className="social-pill"
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile (opens in a new tab)`}
                title={label}
              >
                <span className="contact-social-icon" aria-hidden="true" style={{ maskImage: `url(/social/${icon}.svg)` }} />
              </a>
            ))}
          </div>
          <div className="social-card-foot">
            <img className="social-card-mark" src={brandLogo} alt="" aria-hidden="true" />
            <span className="mono">DESIGN · CODE · CURIOSITY</span>
          </div>
        </article>

        <div className="contact-card form-card">
          <div className="contact-card-heading form-card-heading">
            <span className="eyebrow">START A CONVERSATION</span>
            <h3>Send a message</h3>
          </div>
          <form className="contact-form" onSubmit={handleSubmit} aria-describedby={isEmailConfigured ? undefined : 'contact-fallback'}>
            <div className="contact-honeypot" aria-hidden="true">
              <label>Leave this field empty <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="contact-form-row">
              <label className="contact-field">
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" autoComplete="name" maxLength={120} readOnly={isSending} required />
              </label>
              <label className="contact-field">
                <span>Email</span>
                <input name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} readOnly={isSending} required />
              </label>
            </div>
            <label className="contact-field">
              <span>Subject</span>
              <input name="subject" type="text" placeholder="What would you like to discuss?" maxLength={160} readOnly={isSending} required />
            </label>
            <label className="contact-field">
              <span>Message</span>
              <textarea name="message" placeholder="Tell me about your idea..." rows={4} maxLength={5000} readOnly={isSending} required />
            </label>
            <div className="contact-form-bottom">
              <button className="contact-submit" type="submit" disabled={isSending || !isEmailConfigured} aria-busy={isSending}>
                Send message
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <p className="contact-feedback success" role="status">
                {submission?.type === 'success' && <CheckCircle2 size={15} aria-hidden="true" />}
                {isSending ? 'Sending…' : submission?.type === 'success' && submission.message}
              </p>
              <p className="contact-feedback error" role="alert">
                {submission?.type === 'error' && submission.message}
              </p>
            </div>
            {!isEmailConfigured && (
              <p className="contact-fallback" id="contact-fallback">
                Message delivery is temporarily unavailable. You can find my work on{' '}
                <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>.
              </p>
            )}
          </form>
        </div>
      </div>
      <div className="contact-bottomline">
        <span className="mono">GOOD THINGS START WITH A HELLO.</span>
        <span className="contact-bottomline-mark"><ExternalLink size={13} aria-hidden="true" /> OPEN TO MEANINGFUL WORK</span>
      </div>
    </section>
  );
}
