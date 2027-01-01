import {useEffect, useState, type FormEvent} from 'react';
import {CheckCircle2, Mail, MapPin, MessageCircle, Phone} from 'lucide-react';
import {BRAND_CONFIG, type ServiceInterest} from '../config/siteConfig';

interface ContactSectionProps {
  selectedService: ServiceInterest;
  onOpenPrivacy: () => void;
}

const SERVICE_OPTIONS: ServiceInterest[] = [
  'Recepcionista de voz',
  'Bot de WhatsApp',
  'Página web',
  'Pack completo',
];

export function ContactSection({
  selectedService,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [nombre, setNombre] = useState('');
  const [negocio, setNegocio] = useState('');
  const [telefono, setTelefono] = useState('');
  const [servicio, setServicio] = useState<ServiceInterest>(selectedService);
  const [mensaje, setMensaje] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationMsg, setConfirmationMsg] = useState<string | null>(null);

  useEffect(() => {
    setServicio(selectedService);
  }, [selectedService]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const digits = telefono.replace(/\D/g, '');
    if (!nombre.trim() || !negocio.trim() || digits.length < 9) {
      setErrorMsg(
        'Revisa que hayas indicado tu nombre, el nombre o sector de tu negocio y un teléfono de al menos 9 dígitos.',
      );
      return;
    }

    if (!privacyAccepted) {
      setErrorMsg(
        'Debes aceptar la Política de privacidad antes de enviar tu solicitud.',
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          nombre: nombre.trim(),
          negocio: negocio.trim(),
          telefono: telefono.trim(),
          servicio,
          mensaje: mensaje.trim(),
          privacyAccepted,
        }),
      });

      const data = (await response.json()) as {message?: string; error?: string};
      if (!response.ok || !data.message) {
        throw new Error(
          data.error || 'No se pudo enviar la solicitud. Inténtalo de nuevo.',
        );
      }

      setConfirmationMsg(data.message);
      setNombre('');
      setNegocio('');
      setTelefono('');
      setMensaje('');
      setPrivacyAccepted(false);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Se produjo un error al enviar el formulario.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contacto"
      className="scroll-mt-20 border-t border-slate-200 bg-[#F8FAFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-700">Contacto</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl [text-wrap:balance]">
              Solicita una demostración adaptada a tu negocio
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cuéntanos brevemente a qué te dedicas y qué necesitas automatizar.
              Te responderemos con una propuesta clara, tiempos y presupuesto sin
              compromiso.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm text-slate-700">
              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${BRAND_CONFIG.contactPhone.replace(/\s+/g, '')}`}
                  className="tabular-nums hover:text-slate-950 hover:underline"
                >
                  {BRAND_CONFIG.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${BRAND_CONFIG.contactEmail}`}
                  className="hover:text-slate-950 hover:underline"
                >
                  {BRAND_CONFIG.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin
                  className="h-4 w-4 shrink-0 text-blue-700"
                  aria-hidden="true"
                />
                <span>{BRAND_CONFIG.location}</span>
              </div>

              <div className="pt-2">
                <a
                  href={BRAND_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#075E54] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064e46]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Escribir por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {confirmationMsg ? (
                <div className="flex flex-col items-start py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-slate-900">
                    Solicitud recibida correctamente
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
                    {confirmationMsg}
                  </p>
                  <button
                    type="button"
                    onClick={() => setConfirmationMsg(null)}
                    className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-nombre"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Nombre
                      </label>
                      <input
                        id="contact-nombre"
                        type="text"
                        required
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. Laura Martínez"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-negocio"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Nombre del negocio / sector
                      </label>
                      <input
                        id="contact-negocio"
                        type="text"
                        required
                        value={negocio}
                        onChange={(e) => setNegocio(e.target.value)}
                        placeholder="Ej. Clínica Fisioterapia Norte"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-telefono"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Teléfono o WhatsApp
                      </label>
                      <input
                        id="contact-telefono"
                        type="tel"
                        required
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        placeholder="Ej. 695 033 579"
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-servicio"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Servicio de interés
                      </label>
                      <select
                        id="contact-servicio"
                        value={servicio}
                        onChange={(e) =>
                          setServicio(e.target.value as ServiceInterest)
                        }
                        className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-700 focus:outline-none"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-mensaje"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Mensaje opcional
                    </label>
                    <textarea
                      id="contact-mensaje"
                      rows={3}
                      value={mensaje}
                      onChange={(e) => setMensaje(e.target.value)}
                      placeholder="Cuéntanos tu horario habitual o qué te gustaría automatizar primero..."
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-start gap-2.5 pt-1">
                    <input
                      id="contact-privacy"
                      type="checkbox"
                      required
                      checked={privacyAccepted}
                      onChange={(e) => setPrivacyAccepted(e.target.checked)}
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700 cursor-pointer"
                    />
                    <label
                      htmlFor="contact-privacy"
                      className="text-xs leading-relaxed text-slate-600"
                    >
                      He leído y acepto la{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-800 cursor-pointer"
                      >
                        Política de privacidad
                      </button>{' '}
                      para que {BRAND_CONFIG.brandName} responda a mi solicitud.
                    </label>
                  </div>

                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 disabled:opacity-60 sm:w-auto cursor-pointer"
                    >
                      {submitting ? 'Enviando solicitud...' : 'Solicitar información'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
