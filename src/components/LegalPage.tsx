import {ArrowLeft} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

export type LegalDocType = 'privacy' | 'legal';

interface LegalPageProps {
  docType: LegalDocType;
  onBack: () => void;
}

export function LegalPage({docType, onBack}: LegalPageProps) {
  const isPrivacy = docType === 'privacy';

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver a {BRAND_CONFIG.brandName}</span>
        </button>

        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-slate-900">
          {isPrivacy ? 'Política de privacidad' : 'Aviso legal'}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Documento informativo de ejemplo · {BRAND_CONFIG.brandName}
        </p>

        {isPrivacy ? (
          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                1. Responsable del tratamiento
              </h2>
              <p className="mt-2">
                Titular: {BRAND_CONFIG.brandName} · Correo electrónico de
                contacto: {BRAND_CONFIG.contactEmail} · Teléfono:{' '}
                {BRAND_CONFIG.contactPhone} · Ubicación: {BRAND_CONFIG.location}.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                2. Finalidad y base legitimadora
              </h2>
              <p className="mt-2">
                Los datos introducidos en el formulario de contacto (nombre,
                negocio o sector, teléfono o WhatsApp y mensaje) se tratan
                únicamente para responder a tu solicitud de información o
                presupuesto, sobre la base de tu consentimiento expreso al marcar
                la casilla correspondiente.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                3. Uso de las demostraciones interactivas
              </h2>
              <p className="mt-2">
                Las demos de voz y chat de «{BRAND_CONFIG.demoClinic.name}» son
                entornos de prueba con una clínica ficticia. Te recomendamos no
                introducir datos personales sensibles ni historiales médicos
                reales durante las pruebas.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                4. Conservación y derechos
              </h2>
              <p className="mt-2">
                Conservaremos tus datos de contacto únicamente durante el tiempo
                necesario para atender tu petición. Puedes ejercer tus derechos de
                acceso, rectificación, supresión, oposición y limitación
                escribiendo a {BRAND_CONFIG.contactEmail}.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-slate-700">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                1. Datos identificativos
              </h2>
              <p className="mt-2">
                En cumplimiento de la Ley 34/2002 (LSSI-CE), se informa que el
                presente sitio web corresponde a {BRAND_CONFIG.brandName}, con
                domicilio de actividad en Bizkaia, correo electrónico{' '}
                {BRAND_CONFIG.contactEmail} y teléfono de contacto{' '}
                {BRAND_CONFIG.contactPhone}.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                2. Objeto y carácter demostrativo
              </h2>
              <p className="mt-2">
                Esta página muestra servicios de automatización digital,
                recepcionista virtual con inteligencia artificial, asistentes de
                WhatsApp y diseño web profesional para negocios locales. Los
                ejemplos bajo el nombre «{BRAND_CONFIG.demoClinic.name}» tienen
                carácter meramente ilustrativo y no prestan atención sanitaria
                real ni emiten diagnósticos médicos.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                3. Propiedad intelectual y responsabilidad
              </h2>
              <p className="mt-2">
                Los textos, diseños y código fuente de este sitio pertenecen a{' '}
                {BRAND_CONFIG.brandName}. Queda prohibida su reproducción total o
                parcial sin autorización previa. Para cualquier consulta legal,
                escríbenos a {BRAND_CONFIG.contactEmail}.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
