import { useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight, Award } from 'lucide-react';
import { backgroundContent } from '../../data/background';
import { certificates } from '../../data/certificates';
import type { Certificate } from '../../types/background';
import BackgroundDialog from './BackgroundDialog';

function CertificatePaper() {
  return <span className="certificate-paper"><Award size={32} strokeWidth={1.3} aria-hidden="true" /><span>{backgroundContent.sample ? 'Sample certificate' : 'Certificate preview'}</span></span>;
}

function CertificatePreview({ certificate, opener, onDismiss }: { certificate: Certificate; opener: HTMLButtonElement; onDismiss: () => void }) {
  const { title, issuer, date, category, credentialId, verificationUrl, document } = certificate;
  const verification = verificationUrl && URL.canParse(verificationUrl) ? new URL(verificationUrl) : null;
  return (
    <BackgroundDialog title={title} opener={opener} onDismiss={onDismiss} wide>
      <p className="certificate-meta">{issuer} · <time dateTime={date}>{date}</time> · {category}</p>
      {credentialId && <p>Credential ID {credentialId}</p>}
      {document?.kind === 'pdf' ? (
        <iframe className="certificate-pdf" src={document.src} title={`${title} PDF preview`} tabIndex={-1} />
      ) : document?.kind === 'image' ? (
        <img className="certificate-full-image" src={document.src} alt={document.alt} />
      ) : (
        <div className="certificate-frame"><CertificatePaper /></div>
      )}
      <div className="certificate-preview-actions">
        {document && <a href={document.src} target="_blank" rel="noopener noreferrer" aria-label="Open full document in a new tab">Open full document <ArrowUpRight size={14} aria-hidden="true" /></a>}
        {verification && ['https:', 'http:'].includes(verification.protocol) && (
          <a href={verification.href} target="_blank" rel="noopener noreferrer" aria-label="Verify credential in a new tab">Verify credential <ArrowUpRight size={14} aria-hidden="true" /></a>
        )}
      </div>
    </BackgroundDialog>
  );
}

const categories = [...new Set(certificates.map((certificate) => certificate.category))];

export default function CertificatesSection() {
  const [expanded, setExpanded] = useState(false);
  const [category, setCategory] = useState('');
  const [selection, setSelection] = useState<{ certificate: Certificate; opener: HTMLButtonElement }>();
  const featured = certificates.filter((certificate) => certificate.featured).slice(0, 4);
  const visible = expanded ? certificates.filter((certificate) => !category || certificate.category === category) : featured;
  return (
    <section className="background-section" aria-labelledby="credentials-title">
      <h3 id="credentials-title">Professional <em>credentials.</em></h3>
      {expanded && <div className="certificate-filter">
        <label htmlFor="certificate-category">Certificate category</label>
        <select id="certificate-category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
        <span className="mono" role="status">{visible.length}{backgroundContent.sample && ' sample'} {visible.length === 1 ? 'certificate' : 'certificates'}</span>
      </div>}
      <div className="certificate-grid" id="background-certificates">
        {visible.map((certificate) => {
          const preview = certificate.thumbnail ?? (certificate.document?.kind === 'image' ? certificate.document : undefined);
          return (
            <article className="certificate-entry" key={certificate.id}>
              <div className="certificate-frame">
                {preview ? <img src={preview.src} alt={preview.alt} loading="lazy" /> : <CertificatePaper />}
              </div>
              <h4>{certificate.title}</h4>
              <p className="certificate-meta">{certificate.issuer} · <time dateTime={certificate.date}>{certificate.date}</time> · {certificate.category}</p>
              <button type="button" className="certificate-trigger" aria-haspopup="dialog" aria-label={`Preview ${certificate.title}`}
                onClick={(event) => setSelection({ certificate, opener: event.currentTarget })}>
                View credential <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
      {certificates.length > featured.length && <div className="certificate-expand">
        <button type="button" aria-expanded={expanded} aria-controls="background-certificates" onClick={() => { setCategory(''); setExpanded(!expanded); }}>
          {expanded ? <>Show featured certificates <ArrowUp size={14} aria-hidden="true" /></> : <>View all certificates <ArrowDown size={14} aria-hidden="true" /></>}
        </button>
      </div>}
      {selection && <CertificatePreview {...selection} onDismiss={() => setSelection(undefined)} />}
    </section>
  );
}
