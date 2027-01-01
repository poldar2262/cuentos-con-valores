import {AlertTriangle, CalendarClock, FileText, Phone, User} from 'lucide-react';

export function CallSummaryCardSection() {
  return (
    <section className="border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700">
              Aviso automático a recepción
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Así recibe la clínica cada llamada
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cuando Claudia termina una llamada, tu equipo recibe al instante
              una ficha ordenada por correo electrónico o WhatsApp con todos los
              datos clave para confirmar la cita sin escuchar audios largos.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Ejemplo de ficha generada automáticamente con datos ficticios de
              demostración.
            </p>
          </div>

          <div className="lg:col-span-7">
            <article className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Nuevo aviso de recepción · Llamada atendida
                  </p>
                  <h3 className="mt-0.5 font-display text-base font-bold text-slate-900">
                    Ficha de solicitud de cita #204
                  </h3>
                </div>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  Recibido hoy · 12:18 h
                </span>
              </div>

              <div className="divide-y divide-slate-100 px-5 py-2 sm:px-6">
                <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <User
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Nombre</p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        Marta Etxebarria
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Teléfono
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 tabular-nums">
                        +34 612 345 678
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <FileText
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">Motivo</p>
                      <p className="mt-0.5 text-sm text-slate-800">
                        Dolor agudo en muela inferior derecha desde anoche
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Nivel de urgencia
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-amber-800">
                        Alta{' '}
                        <span className="font-normal text-slate-400">
                          (escala: baja / media / alta)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-4">
                  <div className="flex items-start gap-3">
                    <CalendarClock
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Cita propuesta
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-blue-800 tabular-nums">
                        Hoy a las 16:30 h · Hueco prioritario de valoración
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-4">
                  <p className="text-xs font-medium text-slate-500">
                    Resumen de la conversación
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    La paciente indica dolor al masticar desde ayer por la noche,
                    sin fiebre ni inflamación visible. Tiene seguro Adeslas y
                    solicita revisión urgente hoy por la tarde. Se le propone
                    hueco a las 16:30 h en Calle Gran Vía 42 pendiente de
                    confirmación por recepción.
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
