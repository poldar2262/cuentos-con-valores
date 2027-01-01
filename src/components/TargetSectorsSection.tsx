import {
  Activity,
  Briefcase,
  HeartPulse,
  Scissors,
  Smile,
  Store,
} from 'lucide-react';

const SECTORS = [
  {
    name: 'Clínicas dentales',
    summary: 'Atiende primeras visitas, dudas sobre mutuas y urgencias 24/7.',
    icon: Smile,
  },
  {
    name: 'Centros médicos',
    summary: 'Filtra especialidades, horarios de consulta y cambios de cita.',
    icon: HeartPulse,
  },
  {
    name: 'Fisioterapia',
    summary: 'Recoge reservas mientras estás en cabina sin interrumpir sesiones.',
    icon: Activity,
  },
  {
    name: 'Peluquerías',
    summary: 'Gestiona citas de corte, color y tratamientos directamente por WhatsApp.',
    icon: Scissors,
  },
  {
    name: 'Asesorías',
    summary: 'Clasifica consultas de autónomos y empresas para devolver llamada con orden.',
    icon: Briefcase,
  },
  {
    name: 'Comercios locales',
    summary: 'Informa sobre horarios, ubicación, pedidos y disponibilidad al instante.',
    icon: Store,
  },
] as const;

export function TargetSectorsSection() {
  return (
    <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">Para quién es</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Pensado para negocios que viven de atender bien a sus clientes
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            return (
              <div
                key={sector.name}
                className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-700">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {sector.name}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-slate-600">
                    {sector.summary}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
