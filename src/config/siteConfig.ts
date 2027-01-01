export const BRAND_CONFIG = {
  brandName: 'IA Bizkaia',
  contactEmail: 'iabizkaia.ia@gmail.com',
  contactPhone: '+34 695 033 579',
  whatsappUrl: 'https://wa.me/34695033579',
  location: 'Bilbao · Bizkaia · Atención a negocios locales',
  demoClinic: {
    name: 'Clínica Dental Sonrisa',
    address: 'Calle Gran Vía 42, Bilbao',
    schedule: 'Lunes a viernes de 9:30 a 14:00 y de 16:00 a 20:30',
    insurers: 'Adeslas, Sanitas, Asisa y Mapfre',
  },
  // ID de agente de Retell AI preparado para conectar con el SDK web oficial (retell-client-js-sdk)
  retellAgentId: 'agent_18399d2a609e09323183171dbe',
} as const;

export type ServiceInterest =
  | 'Recepcionista de voz'
  | 'Bot de WhatsApp'
  | 'Página web'
  | 'Pack completo';
