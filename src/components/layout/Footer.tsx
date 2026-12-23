import { Link } from 'react-router-dom';

const footerLinks = [
  { label: 'Atelier', to: '/atelier' },
  { label: 'Client Care', to: '/client-care' },
  { label: 'Privacy', to: '/privacy' },
];

export default function Footer() {
  return (
    <footer className="bg-[#090909] border-t border-white/[0.06]">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[9px] tracking-[0.2em] uppercase text-[#6e6a64]">
          © 2026 VELORIS · Paris &amp; Grasse
        </p>

        <nav className="flex items-center gap-7">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-[9px] tracking-[0.2em] uppercase text-[#7a766f] hover:text-[#f4f1ea] transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
