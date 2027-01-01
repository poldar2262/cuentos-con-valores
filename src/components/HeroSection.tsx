import {useState} from 'react';
import {ArrowDown, CheckCheck} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

interface HeroSectionProps {
  onScrollToWhatsAppDemo: () => void;
}

const PROOF_METRICS = [
  {
    value: '24/7',
    label: 'Atención telefónica continua, incluso fuera de horario y festivos',
  },
  {
    value: '< 3 seg.',
    label: 'Tiempo medio de respuesta automática en consultas por WhatsApp',
  },
  {
    value: '7 días',
    label: 'Plazo habitual de configuración y puesta en marcha integral',
  },
] as const;

const PREVIEW_MESSAGES = [
  {
    id: 'm1',
    from: 'patient' as const,
    text: 'Hola, quiero pedir una cita',
    time: '21:40',
  },
  {
    id: 'm2',
    from: 'assistant' as const,
    text: '¡Hola! ¿Para qué tratamiento o revisión la necesitas?',
    time: '21:40',
  },
  {
    id: 'm3',
    from: 'patient' as const,
    text: 'Una revisión, mejor por la tarde',
    time: '21:41',
  },
  {
    id: 'm4',
    from: 'assistant' as const,
    text: 'Perfecto. ¿Jueves 17:30 o viernes 16:00?',
    time: '21:41',
  },
] as const;

export function HeroSection({onScrollToWhatsAppDemo}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="border-b border-slate-200 bg-white">
      {/* Portada principal con foto de recepción existente y superposición azul oscuro / verde azulado */}
      <div className="relative overflow-hidden bg-[#0C2238]">
        {!imgError && (
          <img
            src="/src/assets/images/hero_dental_reception_1796400375590.jpg"
            alt="Recepción luminosa de una clínica dental moderna"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#0B2239]/92 via-[#0D2E45]/84 to-[#075E54]/82"
        />

        <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Bloque de texto: primero en móvil, izquierda en escritorio */}
            <div className="flex flex-col items-start lg:col-span-7">
              <h1 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                Tu clínica atiende aunque esté cerrada
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-100/95 sm:text-xl">
                El asistente responde por WhatsApp y agenda la cita.
              </p>

              <div className="mt-8 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onScrollToWhatsAppDemo}
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#22C55E] px-7 py-3.5 text-base font-bold text-[#052E16] whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-[#16A34A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto cursor-pointer"
                >
                  <span>Probar la demo</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Móvil con ejemplo de conversación de WhatsApp: debajo en móvil, derecha en escritorio */}
            <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
              <div className="w-full max-w-[310px]">
                <div
                  aria-label="Ejemplo de conversación por WhatsApp con el asistente de la clínica"
                  className="overflow-hidden rounded-[2rem] border-[6px] border-[#0A1929] bg-[#EFEAE2] shadow-2xl ring-1 ring-white/15"
                >
                  {/* Barra superior del móvil */}
                  <div className="flex items-center justify-between bg-[#075E54] px-4 pt-2 pb-1 text-[10px] font-semibold text-emerald-100 tabular-nums">
                    <span>21:41</span>
                    <div
                      aria-hidden="true"
                      className="h-3.5 w-16 rounded-full bg-[#0A1929]/85"
                    />
                    <span>5G</span>
                  </div>

                  {/* Cabecera estilo WhatsApp */}
                  <div className="flex items-center gap-2.5 bg-[#075E54] px-3.5 pt-1.5 pb-2.5 text-white">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white ring-1 ring-white/25">
                      CS
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13px] font-semibold leading-tight text-white">
                        {BRAND_CONFIG.demoClinic.name}
                      </p>
                      <p className="text-[11px] text-emerald-100">En línea</p>
                    </div>
                  </div>

                  {/* Mensajes */}
                  <div className="whatsapp-wallpaper flex flex-col gap-2 px-3 py-3.5">
                    {PREVIEW_MESSAGES.map((msg) => {
                      const isPatient = msg.from === 'patient';
                      return (
                        <div
                          key={msg.id}
                          className={`max-w-[88%] rounded-lg px-2.5 py-1.5 text-[12.5px] leading-snug shadow-xs ${
                            isPatient
                              ? 'self-end rounded-tr-none bg-[#D9FDD3] text-[#111B21]'
                              : 'self-start rounded-tl-none bg-white text-[#111B21]'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#667781] tabular-nums">
                            <span>{msg.time}</span>
                            {isPatient && (
                              <CheckCheck
                                className="h-3 w-3 text-[#53BDEB]"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-3.5 text-center text-xs font-medium leading-relaxed text-slate-100/90 sm:text-[13px]">
                  Así atiende el asistente, también fuera de horario.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Franja de indicadores existente debajo de la portada */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.value} className="flex flex-col gap-1">
              <span className="font-display text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {metric.value}
              </span>
              <p className="text-sm leading-snug text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
