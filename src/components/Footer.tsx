import {MessageCircle} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

interface FooterProps {
  onOpenPrivacy: () => void;
  onOpenLegal: () => void;
  onNavigateAnchor: (id: string) => void;
}

export function Footer({
  onOpenPrivacy,
  onOpenLegal,
  onNavigateAnchor,
}: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-slate-200 pb-8 md:flex-row md:items-start">
          <div className="max-w-md">
            <p className="font-display text-base font-bold text-slate-900">
              {BRAND_CONFIG.brandName}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-500">
              Aviso de demostración: «{BRAND_CONFIG.demoClinic.name}» es una
              clínica ficticia diseñada para mostrar en tiempo real nuestras
              soluciones de recepcionista telefónica y asistente de WhatsApp.
            </p>
            <div className="mt-4">
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp directo: {BRAND_CONFIG.contactPhone}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 text-sm text-slate-600 sm:flex-row sm:gap-10">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-slate-900">
                Navegación
              </span>
              <button
                type="button"
                onClick={() => onNavigateAnchor('servicios')}
                className="text-left hover:text-slate-900 cursor-pointer"
              >
                Servicios
              </button>
              <button
                type="button"
                onClick={() => onNavigateAnchor('demos')}
                className="text-left hover:text-slate-900 cursor-pointer"
              >
                Demos en vivo
              </button>
              <button
                type="button"
                onClick={() => onNavigateAnchor('planes')}
                className="text-left hover:text-slate-900 cursor-pointer"
              >
                Planes y precios
              </button>
              <button
                type="button"
                onClick={() => onNavigateAnchor('faq')}
                className="text-left hover:text-slate-900 cursor-pointer"
              >
                Preguntas frecuentes
              </button>
              <button
                type="button"
                onClick={() => onNavigateAnchor('contacto')}
                className="text-left hover:text-slate-900 cursor-pointer"
              >
                Contacto
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-slate-900">
                Contacto directo
              </span>
              <a
                href={`tel:${BRAND_CONFIG.contactPhone.replace(/\s+/g, '')}`}
                className="tabular-nums hover:text-slate-900"
              >
                {BRAND_CONFIG.contactPhone}
              </a>
              <a
                href={`mailto:${BRAND_CONFIG.contactEmail}`}
                className="hover:text-slate-900"
              >
                {BRAND_CONFIG.contactEmail}
              </a>
              <span>{BRAND_CONFIG.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.brandName}. Todos los
            derechos reservados.
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-slate-900 hover:underline underline-offset-2 cursor-pointer"
            >
              Política de privacidad
            </button>
            <button
              type="button"
              onClick={onOpenLegal}
              className="hover:text-slate-900 hover:underline underline-offset-2 cursor-pointer"
            >
              Aviso legal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
