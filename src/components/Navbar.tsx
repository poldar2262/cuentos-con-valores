import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

interface NavbarProps {
  onNavigateContact: () => void;
  onNavigateHome: () => void;
  onNavigateAnchor: (id: string) => void;
}

const NAV_LINKS = [
  {label: 'Servicios', id: 'servicios'},
  {label: 'Demos en vivo', id: 'demos'},
  {label: 'Planes', id: 'planes'},
  {label: 'Contacto', id: 'contacto'},
] as const;

export function Navbar({
  onNavigateContact,
  onNavigateHome,
  onNavigateAnchor,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleAnchorClick = (id: string) => {
    setMobileOpen(false);
    onNavigateAnchor(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand anagram */}
        <button
          type="button"
          aria-label={`${BRAND_CONFIG.brandName} · Volver al inicio`}
          onClick={() => {
            setMobileOpen(false);
            onNavigateHome();
          }}
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 cursor-pointer"
        >
          {!logoError ? (
            <div className="h-14 w-24 overflow-hidden rounded-lg border border-slate-200 bg-[#1B262C] sm:h-16 sm:w-28">
              <img
                src="/assets/aistudio/Gemini_Generated_Image_v193tev193tev193_cdcf58f5.jpeg"
                alt={BRAND_CONFIG.brandName}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-full w-full scale-[1.22] object-cover object-center"
              />
            </div>
          ) : (
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
              {BRAND_CONFIG.brandName}
            </span>
          )}
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleAnchorClick(item.id)}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-slate-900 hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateContact();
            }}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 cursor-pointer"
          >
            Solicitar información
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAnchorClick(item.id)}
                className="flex min-h-[44px] w-full items-center rounded-lg px-3 text-left text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigateContact();
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 cursor-pointer"
            >
              Solicitar información
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
