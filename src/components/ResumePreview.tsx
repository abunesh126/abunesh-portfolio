import { Download, ExternalLink, Minus, Plus, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import '../styles/resume.css';

export default function ResumePreview({ url, onClose }: { url: string; onClose: () => void }) {
  const preview = useRef<HTMLDialogElement>(null);
  const confirmation = useRef<HTMLDialogElement>(null);
  const pages = useRef<HTMLDivElement>(null);
  const downloaded = useRef(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [prompt, setPrompt] = useState<'waiting' | 'open' | 'dismissed'>('waiting');
  const [zoom, setZoom] = useState(100);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  useEffect(() => {
    const dialog = preview.current!;
    const trigger = document.activeElement as HTMLElement | null;
    dialog.showModal();
    return () => { dialog.close(); trigger?.focus({ preventScroll: true }); };
  }, []);

  useEffect(() => {
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const container = pages.current!;
    async function render() {
      try {
        const { getDocument, GlobalWorkerOptions } = await import('pdfjs-dist');
        if (cancelled) return;
        GlobalWorkerOptions.workerSrc = workerUrl;
        const task = getDocument({ url });
        dispose = () => { void task.destroy().catch(() => {}); };
        const pdf = await task.promise;
        for (let index = 1; index <= pdf.numPages; index++) {
          const page = await pdf.getPage(index);
          if (cancelled) return;
          const viewport = page.getViewport({ scale: 3 });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(viewport.width);
          canvas.height = Math.ceil(viewport.height);
          canvas.setAttribute('role', 'img');
          canvas.setAttribute('aria-label', `Resume page ${index} of ${pdf.numPages}`);
          await page.render({ canvas, viewport }).promise;
          if (cancelled) return;
          container.append(canvas);
        }
        if (!cancelled) setStatus('ready');
      } catch {
        if (!cancelled) { container.replaceChildren(); setStatus('error'); }
      }
    }
    void render();
    return () => { cancelled = true; dispose?.(); container.replaceChildren(); };
  }, [url]);

  useEffect(() => {
    if (status !== 'ready' || prompt !== 'waiting') return;
    const timer = window.setTimeout(() => setPrompt('open'), 5000);
    return () => window.clearTimeout(timer);
  }, [status, prompt]);

  useEffect(() => {
    if (prompt !== 'open') return;
    const dialog = confirmation.current!;
    dialog.showModal();
    return () => dialog.close();
  }, [prompt]);

  const dismiss = () => setPrompt('dismissed');
  const download = () => {
    if (downloaded.current) return;
    downloaded.current = true;
    dismiss();
    setHasDownloaded(true);
    const link = document.createElement('a');
    link.href = url;
    link.download = url.split('/').at(-1) ?? 'resume.pdf';
    link.click();
  };

  return (
    <dialog ref={preview} className="resume-preview" aria-labelledby="resume-preview-title" data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); onClose(); }}>
      <div className="resume-toolbar">
        <h2 id="resume-preview-title">Resume preview</h2>
        <div className="resume-controls">
          <button type="button" aria-label="Zoom out" disabled={status !== 'ready' || zoom <= 75} onClick={() => setZoom(zoom - 25)}><Minus size={17} /></button>
          <span aria-live="polite">{zoom}%</span>
          <button type="button" aria-label="Zoom in" disabled={status !== 'ready' || zoom >= 200} onClick={() => setZoom(zoom + 25)}><Plus size={17} /></button>
          <a href={url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Open PDF</a>
          <button type="button" disabled={hasDownloaded} onClick={download}><Download size={16} /> Download PDF</button>
          <button type="button" autoFocus onClick={onClose}><X size={18} /> Close</button>
        </div>
      </div>
      <div className="resume-document" tabIndex={0} aria-label="Scrollable resume document">
        {status === 'loading' && <p role="status">Loading the resume…</p>}
        {status === 'error' && <p role="alert">The preview could not load. Use Open PDF to try viewing it in your browser.</p>}
        <div ref={pages} className="resume-pages" style={{ width: `min(${zoom}%, ${820 * zoom / 100}px)` }} />
      </div>
      <dialog ref={confirmation} className="resume-confirmation" aria-labelledby="resume-confirm-title" aria-describedby="resume-confirm-description"
        onCancel={(event) => { event.preventDefault(); event.stopPropagation(); dismiss(); }}>
        <button type="button" className="resume-confirm-close" aria-label="Close download confirmation" onClick={dismiss}><X size={18} /></button>
        <h3 id="resume-confirm-title">Download my resume?</h3>
        <p id="resume-confirm-description">Would you like to save a PDF copy for future reference?</p>
        <div className="resume-confirm-actions">
          <button type="button" autoFocus onClick={dismiss}>Continue reading</button>
          <button type="button" className="resume-confirm-download" onClick={download}>Download PDF</button>
        </div>
      </dialog>
    </dialog>
  );
}
