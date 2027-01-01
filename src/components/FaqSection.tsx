import {useState} from 'react';
import {ChevronDown} from 'lucide-react';

const FAQ_ITEMS = [
  {
    question: '¿Y si la IA no sabe responder?',
    answer:
      'El asistente nunca improvisa ni se inventa precios o respuestas médicas. Si recibe una consulta compleja o fuera de su guion, recoge el nombre, teléfono y motivo del cliente y pasa el aviso de inmediato a tu equipo para que lo atendáis personalmente.',
  },
  {
    question: '¿Se conecta con mi agenda?',
    answer:
      'Sí. Podemos conectarlo con calendarios como Google Calendar o sistemas de reservas mediante integración, o bien enviar cada solicitud estructurada con horario preferente directamente al correo o WhatsApp de recepción para que confirméis con un clic.',
  },
  {
    question: '¿Cómo gestiona las urgencias?',
    answer:
      'Detecta palabras clave como dolor agudo, rotura, sangrado o avería urgente, realiza unas preguntas breves para recoger el contexto sin emitir diagnósticos y prioriza la ficha como urgencia alta para buscar un hueco en el día o avisar al responsable.',
  },
  {
    question: '¿Cuánto se tarda en ponerlo en marcha?',
    answer:
      'El plazo habitual es de 5 a 7 días laborables desde la reunión inicial de análisis. Nos encargamos de configurar los textos, entrenar la voz o el chat, hacer pruebas reales contigo y dejarlo conectado sin interrumpir tu actividad.',
  },
  {
    question: '¿Mis datos y los de mis pacientes están protegidos?',
    answer:
      'Sí. Trabajamos conforme al RGPD europeo aplicando minimización de datos: solo se recogen los datos imprescindibles para gestionar la consulta o cita (nombre, teléfono, motivo y preferencia horaria), bajo control del negocio y sin reutilizar información para fines publicitarios.',
  },
] as const;

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">
            Preguntas frecuentes
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Resolvemos tus dudas antes de empezar
          </h2>
        </div>

        <div className="mt-8 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50 sm:px-6 cursor-pointer"
                >
                  <span className="font-display text-base font-semibold text-slate-900">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-blue-700' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600 sm:px-6">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
