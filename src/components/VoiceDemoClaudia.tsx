import {useState} from 'react';
import {Phone} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

type WidgetStatus = 'ready' | 'sdk_pending';

export function VoiceDemoClaudia() {
  const [status, setStatus] = useState<WidgetStatus>('ready');

  const agentId = BRAND_CONFIG.retellAgentId;

  const handleStartCall = () => {
    // Punto de conexión para el SDK web oficial de Retell AI (retell-client-js-sdk):
    // 1. Solicitar un access_token al backend para el agente `agentId`
    // 2. Instanciar `new RetellWebClient()` y llamar a `retellWebClient.startCall({ accessToken })`
    setStatus('sdk_pending');
  };

  return (
    <div
      id="demo-voz-claudia"
      className="scroll-mt-24 flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold tracking-wide text-blue-700">
            Recepción telefónica IA · {BRAND_CONFIG.demoClinic.name}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <Phone className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>
              {status === 'ready'
                ? 'Demo en directo'
                : 'Esperando conexión SDK Retell AI'}
            </span>
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900">
          Habla con Claudia, nuestra recepcionista dental
        </h3>

        <p className="mt-2.5 text-[15px] leading-relaxed text-slate-600">
          Prueba cómo atiende una llamada real: resuelve dudas sobre horarios,
          precios de limpieza dental, urgencias médicas o recoge los datos para
          pedir cita.
        </p>

        {/* Contenedor limpio preparado para el SDK web oficial / widget de Retell AI */}
        <div
          id="retell-voice-widget"
          data-retell-agent-id={agentId}
          className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6"
        >
          <div className="flex flex-col items-center py-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-blue-700">
              <Phone className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-4 font-display text-base font-semibold text-slate-900">
              Asistente de voz · Claudia
            </p>
            <p className="mt-1 max-w-sm text-sm text-slate-600">
              Pulsa el botón para iniciar una llamada directa con nuestra
              recepcionista dental.
            </p>

            <button
              id="retell-start-call-btn"
              type="button"
              data-agent-id={agentId}
              onClick={handleStartCall}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 sm:w-auto cursor-pointer"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Iniciar llamada de prueba con Claudia</span>
            </button>

            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-500">
              Es una demostración con una clínica ficticia. Puedes probar a
              pedir cita o preguntar por una urgencia.
            </p>

            {status === 'sdk_pending' && (
              <p
                role="status"
                className="mt-4 max-w-md rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs leading-relaxed text-blue-900"
              >
                Botón preparado con el SDK web oficial de Retell AI. Conecta tu
                endpoint de token de acceso para activar el audio en directo.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
        Incluye detección de urgencias, consulta de horarios (
        {BRAND_CONFIG.demoClinic.schedule}) y toma de datos para agenda.
      </div>
    </div>
  );
}
