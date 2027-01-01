import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import brandLogo from '../assets/profile/logo.svg';
import { contactSocialLinks } from '../data/site';

type SubmissionState =
  | { type: 'success'; message: string }
  | { type: 'error'; message: string }
  | null;

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const isEmailConfigured = Boolean(serviceId && templateId && publicKey);

export default function ContactSection() {
  const [isSending, setIsSending] = useState(false);
  const [submission, setSubmission] = useState<SubmissionState>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    if (!serviceId || !templateId || !publicKey) {
      setSubmission({
        type: 'error',
        message: 'Message delivery is temporarily unavailable. Please use the GitHub link instead.',
      });
      return;
    }

    const formData = new FormData(form);
    setIsSending(true);
    setSubmission(null);

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.get('name'),
          reply_to: formData.get('email'),
          subject: formData.get('subject'),
          message: formData.get('message'),
        },
        { publicKey },
      );
      form.reset();
      setSubmission({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' });
    } catch (error) {
      console.error('Contact form delivery failed.', error);
      setSubmission({
        type: 'error',
        message: 'Your message could not be sent. Please try again or use the GitHub link instead.',
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <motion.section
      className="contact-section contact-page section-shell"
      id="contact"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <header className="contact-heading">
        <div>
          <span className="eyebrow">HAVE AN IDEA?</span>
          <h2>Let's connect<span>.</span></h2>
        </div>
        <p>Open to opportunities in software development, AI engineering, meaningful collaborations and innovative projects.</p>
      </header>

      <div className="contact-cards">
        <motion.article
          className="contact-card social-card"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <div className="contact-card-heading">
            <span className="eyebrow">ELSEWHERE ON THE WEB</span>
            <h3>Find me online</h3>
          </div>
          <div className="social-pills" aria-label="Social profiles">
            {contactSocialLinks.map(({ label, href }) => (
              <a
                className="social-pill"
                href={href}
                key={label}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} profile (opens in a new tab)`}
              >
                {label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="social-card-foot">
            <img className="social-card-mark" src={brandLogo} alt="" aria-hidden="true" />
            <span className="mono">DESIGN · CODE · CURIOSITY</span>
          </div>
        </motion.article>

        <motion.div
          className="contact-card form-card"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <div className="contact-card-heading form-card-heading">
            <span className="eyebrow">START A CONVERSATION</span>
            <h3>Send a message</h3>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label className="contact-field">
                <span>Name</span>
                <input name="name" type="text" placeholder="Your name" autoComplete="name" maxLength={120} required />
              </label>
              <label className="contact-field">
                <span>Email</span>
                <input name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
              </label>
            </div>
            <label className="contact-field">
              <span>Subject</span>
              <input name="subject" type="text" placeholder="What would you like to discuss?" maxLength={160} required />
            </label>
            <label className="contact-field">
              <span>Message</span>
              <textarea name="message" placeholder="Tell me about your idea..." rows={4} maxLength={5000} required />
            </label>
            <div className="contact-form-bottom">
              <button className="contact-submit" type="submit" disabled={isSending} aria-busy={isSending}>
                {isSending ? 'Sending...' : 'Send message'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <AnimatePresence mode="wait">
                {submission && (
                  <motion.p
                    className={`contact-feedback ${submission.type}`}
                    role={submission.type === 'error' ? 'alert' : 'status'}
                    aria-live={submission.type === 'error' ? 'assertive' : 'polite'}
                    key={submission.type + submission.message}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {submission.type === 'success' && <CheckCircle2 size={15} aria-hidden="true" />}
                    {submission.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            {!isEmailConfigured && (
              <p className="contact-fallback">
                Message delivery is temporarily unavailable. Please contact me through{' '}
                <a href={contactSocialLinks[0].href} target="_blank" rel="noopener noreferrer">GitHub</a>.
              </p>
            )}
          </form>
        </motion.div>
      </div>
      <div className="contact-bottomline">
        <span className="mono">GOOD THINGS START WITH A HELLO.</span>
        <span className="contact-bottomline-mark"><ExternalLink size={13} aria-hidden="true" /> OPEN TO MEANINGFUL WORK</span>
      </div>
    </motion.section>
  );
}
