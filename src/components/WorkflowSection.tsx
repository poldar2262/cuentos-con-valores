const WORKFLOW_STEPS = [
  {
    step: '01.',
    title: 'Analizamos las necesidades de tu negocio.',
    detail:
      'Revisamos tus horarios, preguntas frecuentes, servicios y forma de dar citas para detectar dónde se están perdiendo llamadas o mensajes.',
  },
  {
    step: '02.',
    title: 'Configuramos y entrenamos tu asistente o web a medida.',
    detail:
      'Redactamos las respuestas, precios y protocolos con el tono cercano de tu equipo, haciendo pruebas reales antes de abrirlo al público.',
  },
  {
    step: '03.',
    title: 'Lo ponemos en marcha sin que tengas que preocuparte de la parte técnica.',
    detail:
      'Conectamos el asistente a tu teléfono, WhatsApp Business o página web y nos encargamos de los ajustes y el mantenimiento.',
  },
] as const;

export function WorkflowSection() {
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">Cómo trabajamos</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Un proceso sencillo en tres pasos, sin frenar tu actividad diaria
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <span className="font-display text-xl font-bold text-blue-700 tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
