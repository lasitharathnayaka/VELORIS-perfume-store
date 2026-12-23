import { Link } from 'react-router-dom';

interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  description: string;
}

export default function PlaceholderPage({
  eyebrow,
  title,
  description,
}: PlaceholderPageProps) {
  return (
    <section className="min-h-[calc(100vh-5rem)] bg-[#090909] flex items-center justify-center pt-28 pb-20 px-6">
      <div className="max-w-lg text-center">
        <p className="text-[10px] tracking-[0.24em] uppercase text-[#c8a464]">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#f4f1ea]">
          {title}
        </h1>
        <p className="mt-4 text-[13px] leading-relaxed text-[#8a857e]">
          {description}
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/collections"
            className="rounded-full bg-[#e2be7d] hover:bg-[#edd19b] px-7 py-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#090909] transition-colors"
          >
            Explore Collection
          </Link>
          <Link
            to="/"
            className="rounded-full border border-white/[0.12] hover:border-[#e2be7d]/60 px-7 py-3 text-[10px] tracking-[0.2em] uppercase text-[#f4f1ea] transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
