import {useEffect, useRef} from 'react';
import {ExternalLink} from 'lucide-react';

const CALENDLY_SCRIPT_SRC =
  'https://assets.calendly.com/assets/external/widget.js';
const CALENDLY_URL = 'https://calendly.com/iabizkaia-ia/30min';

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string;
        parentElement: HTMLElement;
      }) => void;
    };
  }
}

export function CalendlyWidget() {
  const widgetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = widgetRef.current;
    if (!container) return;

    const initWidget = () => {
      if (!container || !window.Calendly?.initInlineWidget) return;
      if (container.querySelector('iframe')) return;
      container.replaceChildren();
      window.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: container,
      });
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${CALENDLY_SCRIPT_SRC}"]`,
    );

    if (existingScript) {
      if (window.Calendly?.initInlineWidget) {
        initWidget();
      } else {
        existingScript.addEventListener('load', initWidget);
        return () => {
          existingScript.removeEventListener('load', initWidget);
        };
      }
      return;
    }

    const script = document.createElement('script');
    script.src = CALENDLY_SCRIPT_SRC;
    script.async = true;
    script.type = 'text/javascript';
    script.addEventListener('load', initWidget);
    document.body.appendChild(script);

    return () => {
      script.removeEventListener('load', initWidget);
    };
  }, []);

  return (
    <section
      id="reservar-cita"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-blue-700">
            Reserva tu demostración
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Elige fecha y hora para tu cita de 30 minutos
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Selecciona el día y la hora que mejor te venga y te enseñaremos en
            directo cómo funcionaría el asistente en tu clínica o negocio.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <div
            ref={widgetRef}
            className="calendly-inline-widget h-[700px] w-full min-w-[320px]"
            data-url={CALENDLY_URL}
          />
        </div>

        <p className="mt-4 text-center text-xs text-slate-500">
          ¿No se muestra el calendario?{' '}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-800"
          >
            <span>Abrir directamente en Calendly</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}
