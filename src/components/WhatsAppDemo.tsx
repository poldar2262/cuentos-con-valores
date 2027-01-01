import {useEffect, useRef, useState, type ReactNode} from 'react';
import {CheckCheck, RotateCcw, Send} from 'lucide-react';
import {BRAND_CONFIG} from '../config/siteConfig';

function renderFormattedMessage(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[\s\S]+?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-black">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  'Quiero pedir cita para una limpieza',
  '¿Aceptáis mutuas?',
  '¿Cuánto cuesta un blanqueamiento?',
  'Tengo dolor de muelas, es urgente',
] as const;

function getCurrentTimeLabel(): string {
  const now = new Date();
  return now.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function createInitialMessages(): ChatMessage[] {
  return [
    {
      id: 'welcome_1',
      sender: 'assistant',
      text: `¡Hola! Soy el asistente de WhatsApp de **${BRAND_CONFIG.demoClinic.name}** en Bilbao. ¿En qué podemos ayudarte hoy?`,
      timestamp: getCurrentTimeLabel(),
    },
  ];
}

export function WhatsAppDemo() {
  const [messages, setMessages] = useState<ChatMessage[]>(createInitialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    setErrorText(null);
    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: getCurrentTimeLabel(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      const historyPayload = updatedMessages
        .slice(1, -1)
        .map((msg) => ({
          role: msg.sender === 'user' ? ('user' as const) : ('model' as const),
          text: msg.text,
        }));

      const response = await fetch('/api/whatsapp-chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await response.json()) as {reply?: string; error?: string};

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || 'No se pudo obtener respuesta del asistente de WhatsApp.',
        );
      }

      const assistantMessage: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'assistant',
        text: data.reply,
        timestamp: getCurrentTimeLabel(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Error al conectar con el asistente. Inténtalo de nuevo.';
      setErrorText(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages(createInitialMessages());
    setInputValue('');
    setErrorText(null);
  };

  return (
    <div
      id="demo-whatsapp"
      className="scroll-mt-24 flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold tracking-wide text-emerald-700">
            Atención escrita automática · WhatsApp
          </span>
          <span className="text-xs text-slate-500">
            Conectado a IA en tiempo real
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900">
          Prueba el Asistente de WhatsApp
        </h3>

        <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
          Pulsa una pregunta rápida o escribe cualquier consulta sobre precios,
          mutuas o citas para comprobar cómo responde al instante.
        </p>

        {/* Interfaz realista tipo WhatsApp */}
        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 shadow-xs">
          {/* Cabecera WhatsApp */}
          <div className="flex items-center justify-between gap-3 bg-[#075E54] px-4 py-3 text-white">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-200/20 text-sm font-bold text-white ring-1 ring-white/25">
                CS
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">
                  {BRAND_CONFIG.demoClinic.name}
                </p>
                <p className="text-xs text-emerald-100">
                  {isLoading ? 'Escribiendo...' : 'En línea'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleReset}
              title="Reiniciar conversación"
              aria-label="Reiniciar conversación"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-emerald-100 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Historial de mensajes + botones de preguntas rápidas dentro del chat debajo del saludo */}
          <div
            ref={messagesContainerRef}
            className="whatsapp-wallpaper flex h-80 flex-col gap-2.5 overflow-y-auto p-4"
          >
            {messages.map((msg, index) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={msg.id} className="flex flex-col gap-2.5">
                  <div
                    className={`max-w-[85%] rounded-lg px-3.5 py-2 text-sm leading-relaxed shadow-xs ${
                      isUser
                        ? 'self-end rounded-tr-none bg-[#D9FDD3] text-[#111B21]'
                        : 'self-start rounded-tl-none bg-white text-[#111B21]'
                    }`}
                  >
                    <p className="whitespace-pre-line">
                      {isUser ? msg.text : renderFormattedMessage(msg.text)}
                    </p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#667781] tabular-nums">
                      <span>{msg.timestamp}</span>
                      {isUser && (
                        <CheckCheck
                          className="h-3.5 w-3.5 text-[#53BDEB]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>

                  {/* Botones de preguntas rápidas pulsables debajo del saludo inicial */}
                  {index === 0 && (
                    <div className="flex flex-wrap gap-1.5 self-start pt-0.5">
                      {QUICK_QUESTIONS.map((question) => (
                        <button
                          key={question}
                          type="button"
                          disabled={isLoading}
                          onClick={() => void handleSendMessage(question)}
                          className="min-h-[38px] rounded-lg border border-emerald-700/20 bg-white/95 px-3 py-1.5 text-left text-xs font-semibold text-[#075E54] shadow-xs transition-colors hover:border-emerald-700/40 hover:bg-emerald-50 disabled:opacity-50 cursor-pointer"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="self-start rounded-lg rounded-tl-none bg-white px-3.5 py-2 text-xs text-[#667781] shadow-xs">
                Escribiendo respuesta...
              </div>
            )}
          </div>

          {errorText && (
            <div className="border-t border-red-200 bg-red-50 px-4 py-2 text-xs text-red-700">
              {errorText}
            </div>
          )}

          {/* Campo de entrada */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSendMessage(inputValue);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-[#F0F2F5] px-3 py-2.5"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Escribe un mensaje..."
              aria-label="Mensaje para el asistente de WhatsApp"
              className="h-11 min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#075E54] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              aria-label="Enviar mensaje"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#075E54] text-white transition-colors hover:bg-[#064e46] disabled:opacity-50 cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
        Responde sobre tarifas ({BRAND_CONFIG.demoClinic.insurers}), horarios y
        solicitudes de cita sin intervención manual.
      </div>
    </div>
  );
}
