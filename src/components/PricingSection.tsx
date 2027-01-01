import {Check} from 'lucide-react';
import type {ServiceInterest} from '../config/siteConfig';

interface PricingSectionProps {
  onSelectPlan: (service: ServiceInterest) => void;
}

const PLANS = [
  {
    name: 'Recepcionista de voz',
    serviceValue: 'Recepcionista de voz' as ServiceInterest,
    priceLabel: 'Desde 149 €/mes · Presupuesto sin compromiso',
    recommended: false,
    description:
      'Cobertura telefónica 24/7 con voz natural entrenada para tu clínica o negocio.',
    features: [
      'Atención de llamadas entrantes 24 horas',
      'Detección de urgencias y toma de datos de cita',
      'Resumen inmediato enviado a recepción',
      'Personalización de horarios, tarifas y mutuas',
    ],
  },
  {
    name: 'Asistente de WhatsApp',
    serviceValue: 'Bot de WhatsApp' as ServiceInterest,
    priceLabel: 'Desde 99 €/mes · Presupuesto sin compromiso',
    recommended: false,
    description:
      'Respuestas inmediatas por escrito para no dejar mensajes sin contestar.',
    features: [
      'Respuesta automática en segundos en tu número',
      'Información clara sobre servicios, precios y dirección',
      'Recogida guiada de solicitudes de cita',
      'Derivación al equipo cuando hace falta atención humana',
    ],
  },
  {
    name: 'Pack completo',
    serviceValue: 'Pack completo' as ServiceInterest,
    priceLabel: 'Desde 229 €/mes · Presupuesto sin compromiso',
    recommended: true,
    description:
      'La solución integral para captar y atender clientes por teléfono, WhatsApp y web.',
    features: [
      'Recepcionista telefónica IA 24/7 + Asistente WhatsApp',
      'Diseño u optimización de página web profesional',
      'Unificación de mensajes, avisos y agenda de citas',
      'Soporte técnico prioritario y ajustes mensuales incluidos',
    ],
  },
] as const;

export function PricingSection({onSelectPlan}: PricingSectionProps) {
  return (
    <section
      id="planes"
      className="scroll-mt-20 border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">Planes y precios</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Tarifas claras adaptadas al tamaño de tu negocio
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Empieza por el canal que más te urge o combina voz, WhatsApp y web en
            un único pack con condiciones transparentes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col justify-between rounded-xl border bg-white p-6 sm:p-7 ${
                plan.recommended
                  ? 'border-blue-700 ring-1 ring-blue-700'
                  : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {plan.name}
                  </h3>
                  {plan.recommended && (
                    <span className="text-xs font-bold text-blue-700">
                      Más recomendado
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {plan.description}
                </p>

                <p className="mt-5 border-y border-slate-100 py-3.5 font-display text-sm font-bold text-slate-900 tabular-nums">
                  {plan.priceLabel}
                </p>

                <ul className="mt-5 space-y-3">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.serviceValue)}
                  className={`inline-flex min-h-[44px] w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 cursor-pointer ${
                    plan.recommended
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  Solicitar presupuesto
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
