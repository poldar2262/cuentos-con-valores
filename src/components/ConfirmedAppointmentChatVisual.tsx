import {CheckCheck} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

export function ConfirmedAppointmentChatVisual() {
  return (
    <div
      aria-label="Ejemplo de conversación en WhatsApp que termina en cita confirmada"
      className="flex h-full flex-col justify-between bg-[#EFEAE2] p-4 sm:p-5"
    >
      <div className="overflow-hidden rounded-xl border border-slate-200/90 bg-white shadow-xs">
        <div className="flex items-center justify-between bg-[#075E54] px-3.5 py-2.5 text-white">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold">
              CS
            </div>
            <div>
              <p className="text-xs font-semibold leading-tight">
                {BRAND_CONFIG.demoClinic.name}
              </p>
              <p className="text-[11px] text-emerald-100">En línea</p>
            </div>
          </div>
          <span className="text-[11px] text-emerald-100 tabular-nums">
            Hoy
          </span>
        </div>

        <div className="whatsapp-wallpaper space-y-2.5 p-3.5 text-xs leading-relaxed">
          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-3 py-2 text-[#111B21] shadow-xs">
            <p>Hola, ¿tenéis hueco esta semana para una limpieza dental?</p>
            <div className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#667781] tabular-nums">
              <span>11:14</span>
              <CheckCheck className="h-3 w-3 text-[#53BDEB]" aria-hidden="true" />
            </div>
          </div>

          <div className="max-w-[88%] rounded-lg rounded-tl-none bg-white px-3 py-2 text-[#111B21] shadow-xs">
            <p>
              ¡Hola! Sí, la limpieza son 50 €. Tenemos hueco este jueves a las
              17:30 h. ¿Me confirmas tu nombre completo para reservártela?
            </p>
            <span className="mt-0.5 block text-right text-[10px] text-[#667781] tabular-nums">
              11:14
            </span>
          </div>

          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-3 py-2 text-[#111B21] shadow-xs">
            <p>Perfecto, soy Ander Zubizarreta. Resérvame a las 17:30.</p>
            <div className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#667781] tabular-nums">
              <span>11:15</span>
              <CheckCheck className="h-3 w-3 text-[#53BDEB]" aria-hidden="true" />
            </div>
          </div>

          <div className="max-w-[90%] rounded-lg rounded-tl-none border border-emerald-200 bg-white px-3 py-2.5 text-[#111B21] shadow-xs">
            <p className="font-semibold text-emerald-800">
              Cita confirmada · Jueves 17:30 h
            </p>
            <p className="mt-0.5 text-slate-700">
              Ander Zubizarreta · Limpieza dental (50 €). Te esperamos en{' '}
              {BRAND_CONFIG.demoClinic.address}.
            </p>
            <span className="mt-1 block text-right text-[10px] text-[#667781] tabular-nums">
              11:15
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
