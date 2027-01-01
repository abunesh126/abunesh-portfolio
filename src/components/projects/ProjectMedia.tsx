import { Image } from 'lucide-react';

type ProjectMediaProps = {
  src?: string;
  alt: string;
  placeholder: string;
};

export default function ProjectMedia({ src, alt, placeholder }: ProjectMediaProps) {
  return (
    <div className="project-media">
      {src ? (
        <img src={src} alt={alt} width={1600} height={1000} loading="lazy" decoding="async" />
      ) : (
        <div className="project-media-placeholder">
          <Image size={23} strokeWidth={1.3} aria-hidden="true" />
          <span className="mono">{placeholder}</span>
        </div>
      )}
    </div>
  );
}
