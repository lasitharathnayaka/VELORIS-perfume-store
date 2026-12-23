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
    <section className="min-h-[calc(100vh-5rem)] bg-transparent text-[#FAF7F2] flex items-center justify-center pt-32 pb-20 px-6">
      <div className="max-w-lg text-center">
        <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E8C57B]">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#FAF7F2]">
          {title}
        </h1>
        <p className="mt-4 text-[14px] leading-relaxed text-[#C9C3B9]">
          {description}
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            to="/collections"
            className="rounded-full bg-[#E8C57B] hover:bg-[#F3D797] px-7 py-3 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0D0C0B] transition-colors"
          >
            Explore Collection
          </Link>
          <Link
            to="/"
            className="rounded-full border border-white/[0.22] hover:border-[#E8C57B] px-7 py-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#FAF7F2] transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
