import {ArrowRight, Globe, MessageCircle, PhoneCall} from 'lucide-react';
import type {ServiceInterest} from '../config/siteConfig';
import {ConfirmedAppointmentChatVisual} from './ConfirmedAppointmentChatVisual';

interface ServicesSectionProps {
  onSelectDemo: () => void;
  onRequestService: (service: ServiceInterest) => void;
}

const SERVICES = [
  {
    number: '01.',
    title: 'Recepcionista Virtual con IA (Voz 24/7)',
    description:
      'Atiende llamadas entrantes con voz natural, resuelve dudas frecuentes, filtra urgencias y recoge datos de citas incluso fuera de horario.',
    actionLabel: 'Probar llamada con Claudia',
    icon: PhoneCall,
    accentClass: 'text-blue-700',
    surfaceClass: 'bg-blue-50',
    type: 'demo' as const,
    serviceValue: 'Recepcionista de voz' as ServiceInterest,
  },
  {
    number: '02.',
    title: 'Asistente Inteligente para WhatsApp',
    description:
      'Responde al instante por escrito, informa sobre precios o servicios y gestiona solicitudes de cita de forma automática.',
    actionLabel: 'Probar chat de WhatsApp',
    icon: MessageCircle,
    accentClass: 'text-emerald-700',
    surfaceClass: 'bg-emerald-50',
    type: 'demo' as const,
    serviceValue: 'Bot de WhatsApp' as ServiceInterest,
  },
  {
    number: '03.',
    title: 'Diseño de Páginas Web Profesionales',
    description:
      'Webs rápidas, modernas y optimizadas para negocios que aún no tienen presencia online o necesitan renovar la suya.',
    actionLabel: 'Solicitar propuesta web',
    icon: Globe,
    accentClass: 'text-slate-800',
    surfaceClass: 'bg-slate-100',
    type: 'contact' as const,
    serviceValue: 'Página web' as ServiceInterest,
  },
];

export function ServicesSection({
  onSelectDemo,
  onRequestService,
}: ServicesSectionProps) {
  return (
    <section id="servicios" className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">Servicios principales</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Tres soluciones pensadas para captar y atender mejor a cada cliente
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Implementamos sistemas prácticos que funcionan desde el primer día en
            clínicas dentales, centros médicos, peluquerías, asesorías o comercios
            locales.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.number}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-sm font-semibold text-slate-400 tabular-nums">
                      {service.number}
                    </span>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-lg ${service.surfaceClass} ${service.accentClass}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      service.type === 'demo'
                        ? onSelectDemo()
                        : onRequestService(service.serviceValue)
                    }
                    className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800 cursor-pointer"
                  >
                    <span>{service.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ConfirmedAppointmentChatVisual />
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-900">
              De la primera consulta a la cita confirmada en segundos
            </h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
              Tanto si necesitas cubrir llamadas fuera de horario como si buscas
              renovar tu web y automatizar el WhatsApp de tu clínica, adaptamos
              cada flujo a tus horarios, tarifas y forma real de trabajar.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500">
              <span>Sin permanencias obligatorias</span>
              <span aria-hidden="true">·</span>
              <span>Textos y voz en español de España</span>
              <span aria-hidden="true">·</span>
              <span>Soporte directo en Bizkaia y online</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
