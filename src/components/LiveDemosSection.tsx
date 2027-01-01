import {BRAND_CONFIG} from '../config/siteConfig';
import {VoiceDemoClaudia} from './VoiceDemoClaudia';
import {WhatsAppDemo} from './WhatsAppDemo';

export function LiveDemosSection() {
  return (
    <section
      id="demos"
      className="scroll-mt-20 border-y border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700">
            Pruébalo en directo · Caso real de demostración
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
            Interactúa con los asistentes de {BRAND_CONFIG.demoClinic.name}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Hemos configurado una clínica dental de ejemplo en Bilbao (
            {BRAND_CONFIG.demoClinic.address}) para que compruebes la naturalidad
            de la atención por teléfono y por WhatsApp antes de implantarlo en tu
            negocio.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          <VoiceDemoClaudia />
          <WhatsAppDemo />
        </div>

        <p className="mt-6 text-center text-xs font-medium text-slate-500">
          El asistente no da diagnósticos; cada caso lo valora el dentista.
        </p>
      </div>
    </section>
  );
}
