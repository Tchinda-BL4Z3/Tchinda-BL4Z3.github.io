import React, { useState, useEffect, useRef } from "react";
import { Send, User, X } from "lucide-react";
import { ChatMessage } from "../types";
import { useLanguage } from "../LanguageContext";
import aiOrbGradientBot from "../assets/images/ai_orb_gradient_bot.png";
import chatBarIcon from "../assets/images/chat_bar_icon_transparent.png";

interface ChatAIProps {
  isOpen: boolean;
  onClose: () => void;
}

function renderStyledAssistantText(text: string) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className="font-extrabold text-[#14532d] dark:text-[#d9ff9e]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em key={idx} className="italic font-bold text-[#15803d] dark:text-[#b9ff66]">
          {token.slice(1, -1)}
        </em>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-[#b9ff66]/30 dark:bg-[#b9ff66]/15 font-mono text-[11px] font-bold text-[#14532d] dark:text-[#b9ff66]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export default function ChatAI({ isOpen, onClose }: ChatAIProps) {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMsg, setInputMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const isFr = t("language") === "FR";
  const isStaticSite = import.meta.env.VITE_STATIC_SITE === "true";

  useEffect(() => {
    if (messages.length === 0 || messages[0]?.id === "welcome") {
      setMessages([
        {
          id: "welcome",
          role: "model",
          content: isStaticSite
            ? isFr
              ? "Bonjour ! L'assistant IA n'est pas disponible sur cette version statique du site (hébergement GitHub Pages).\n\nVous pouvez néanmoins me contacter directement à pierre.tchinda@facsciences-uy1.cm ou via WhatsApp au +237 681 079 026."
              : "Hello! The AI assistant is not available on this static version of the site (GitHub Pages hosting).\n\nYou can still reach me directly at pierre.tchinda@facsciences-uy1.cm or on WhatsApp at +237 681 079 026."
            : isFr
              ? "Bonjour ! Je suis l'assistant IA de Pierre Tchinda.\n\nJe connais parfaitement son parcours, ses certifications, ses passions et ses projets phares. Comment puis-je vous renseigner aujourd'hui ?"
              : "Hello! I am Pierre Tchinda's AI engineering assistant.\n\nI know all about his academic background, professional certifications, creative passions, and portfolio projects. How can I guide you today?",
          timestamp: new Date()
        }
      ]);
    }
  }, [isOpen, isFr]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `m-user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMsg("");
    setLoading(true);

    try {
      const payloadMessages = [...messages, userMsg].map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages, isFr })
      });

      if (!res.ok) {
        throw new Error("Erreur de communication avec l'IA");
      }

      const data = await res.json();

      const responseMsg: ChatMessage = {
        id: `m-model-${Date.now()}`,
        role: "model",
        content: data.text || (isFr
          ? "Désolé, je n'ai pas pu générer de réponse intelligible."
          : "Sorry, I was unable to compile a clear response at this moment."),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, responseMsg]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [
        ...prev,
        {
          id: `m-err-${Date.now()}`,
          role: "model",
          content: isFr
            ? "Oops! Une erreur s'est produite lors de la connexion avec le serveur. Vous pouvez essayer de me reposer la question, ou contacter directement Pierre par mél !"
            : "Oops! An error occurred while communicating with the server. Please try rephrasing your topic, or contact Pierre directly via email!",
          timestamp: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputMsg);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 w-full sm:max-w-[460px] h-full sm:h-[640px] bg-white dark:bg-[#191a23] sm:rounded-[28px] border-2 border-[#191a23] dark:border-[#b9ff66] shadow-[8px_8px_0_#191a23] dark:shadow-[8px_8px_0_#b9ff66] flex flex-col overflow-hidden z-50">
      
      {/* Widget Header */}
      <div className="bg-[#191a23] text-white p-4 sm:p-5 flex items-center justify-between shrink-0 border-b border-white/15">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 flex items-center justify-center shrink-0">
            <img
              src={chatBarIcon}
              alt="Pierre Tchinda AI Bot"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm tracking-wide">
              {isFr ? "Assistant IA de Pierre T." : "Pierre T.'s AI Recruiter"}
            </h3>
            <p className="text-[11px] font-mono text-[#b9ff66]">
              {isFr ? "Recrutement & Parcours" : "Recruitment & Profile"}
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#b9ff66] text-white hover:text-[#191a23] flex items-center justify-center cursor-pointer transition-colors"
          title={isFr ? "Fermer la discussion" : "Close Chat"}
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Body */}
      <div
        ref={scrollRef}
        className="flex-1 p-5 overflow-y-auto no-scrollbar bg-[#f3f3f3] dark:bg-[#111218] space-y-4 font-sans text-xs sm:text-sm"
      >
        {messages.map((msg) => {
          if (msg.id === "welcome") {
            return (
              <div key={msg.id} className="flex items-end gap-1.5 w-full">
                <div className="relative flex-1 mr-2 drop-shadow-[0_3px_10px_rgba(25,26,35,0.10)] dark:drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
                  <div className="relative z-10 rounded-[28px] bg-white dark:bg-[#1c1e29] px-5 py-4 font-bot tracking-[0.01em] text-xs sm:text-[14px] leading-relaxed text-[#15803d] dark:text-[#b9ff66] font-semibold italic space-y-2">
                    {isFr ? (
                      <>
                        <p>
                          Bonjour ! Je suis{" "}
                          <strong className="font-extrabold text-[#14532d] dark:text-[#d9ff9e]">
                            l&apos;assistant IA de Pierre Tchinda
                          </strong>
                          .
                        </p>
                        <p>
                          Je connais parfaitement son parcours, ses certifications, ses passions et ses projets phares.{" "}
                          <strong className="font-extrabold text-[#14532d] dark:text-[#d9ff9e]">
                            Comment puis-je vous renseigner aujourd&apos;hui ?
                          </strong>
                        </p>
                      </>
                    ) : (
                      <>
                        <p>
                          Hello! I am{" "}
                          <strong className="font-extrabold text-[#14532d] dark:text-[#d9ff9e]">
                            Pierre Tchinda&apos;s AI engineering assistant
                          </strong>
                          .
                        </p>
                        <p>
                          I know all about his academic background, professional certifications, creative passions, and portfolio projects.{" "}
                          <strong className="font-extrabold text-[#14532d] dark:text-[#d9ff9e]">
                            How can I guide you today?
                          </strong>
                        </p>
                      </>
                    )}
                  </div>
                  <svg
                    viewBox="0 0 28 24"
                    aria-hidden="true"
                    className="absolute -right-[13px] -bottom-[4px] w-7 h-6 pointer-events-none fill-white dark:fill-[#1c1e29]"
                  >
                    <path d="M 0 20 L 4 8 C 8 11 16 17 26 23 C 15 22 7 21 0 20 Z" />
                  </svg>
                </div>
                <img
                  src={aiOrbGradientBot}
                  alt="Pierre Tchinda AI Bot"
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain shrink-0 drop-shadow-[0_4px_14px_rgba(59,130,246,0.38)]"
                />
              </div>
            );
          }

          if (msg.role === "user") {
            return (
              <div
                key={msg.id}
                className="flex gap-3 max-w-[88%] ml-auto flex-row-reverse"
              >
                <div className="rounded-xl shrink-0 h-9 w-9 flex items-center justify-center border border-[#191a23] bg-[#b9ff66] text-[#191a23] p-2">
                  <User className="w-4 h-4" />
                </div>

                <div className="rounded-2xl rounded-tr-none p-3.5 leading-relaxed text-xs sm:text-sm whitespace-pre-wrap border bg-[#191a23] text-white border-[#191a23]">
                  {msg.content}
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className="flex items-end gap-1.5 max-w-[92%] mr-auto"
            >
              <img
                src={aiOrbGradientBot}
                alt="AI Bot"
                referrerPolicy="no-referrer"
                className="w-11 h-11 object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(59,130,246,0.35)]"
              />

              <div className="relative flex-1 ml-2 drop-shadow-[0_3px_10px_rgba(25,26,35,0.10)] dark:drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
                <div className="relative z-10 rounded-[28px] bg-white dark:bg-[#1c1e29] px-5 py-3.5 font-bot tracking-[0.01em] text-xs sm:text-[14px] leading-relaxed whitespace-pre-wrap text-[#15803d] dark:text-[#b9ff66] font-semibold italic">
                  {renderStyledAssistantText(msg.content)}
                </div>
                <svg
                  viewBox="0 0 28 24"
                  aria-hidden="true"
                  className="absolute -left-[13px] -bottom-[4px] w-7 h-6 pointer-events-none fill-white dark:fill-[#1c1e29] -scale-x-100"
                >
                  <path d="M 0 20 L 4 8 C 8 11 16 17 26 23 C 15 22 7 21 0 20 Z" />
                </svg>
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-end gap-1.5 mr-auto max-w-[85%]">
            <img
              src={aiOrbGradientBot}
              alt="AI Bot"
              referrerPolicy="no-referrer"
              className="w-11 h-11 object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(59,130,246,0.35)]"
            />
            <div className="relative ml-2 drop-shadow-[0_3px_10px_rgba(25,26,35,0.10)] dark:drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
              <div className="relative z-10 rounded-[28px] bg-white dark:bg-[#1c1e29] px-5 py-4 flex gap-1.5 items-center">
                <div className="w-1.5 h-1.5 bg-[#15803d] dark:bg-[#b9ff66] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1.5 h-1.5 bg-[#15803d] dark:bg-[#b9ff66] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1.5 h-1.5 bg-[#15803d] dark:bg-[#b9ff66] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <svg
                viewBox="0 0 28 24"
                aria-hidden="true"
                className="absolute -left-[13px] -bottom-[4px] w-7 h-6 pointer-events-none fill-white dark:fill-[#1c1e29] -scale-x-100"
              >
                <path d="M 0 20 L 4 8 C 8 11 16 17 26 23 C 15 22 7 21 0 20 Z" />
              </svg>
            </div>
          </div>
        )}

      </div>

      {/* Input Footer */}
      {isStaticSite ? (
        <div className="p-4 bg-white dark:bg-[#191a23] border-t border-[#191a23] dark:border-white/20 text-center space-y-2">
          <p className="text-[11px] font-mono text-[#191a23]/70 dark:text-slate-400">
            {isFr
              ? "Assistant IA indisponible en version statique."
              : "AI assistant unavailable in the static version."}
          </p>
          <a
            href="mailto:pierre.tchinda@facsciences-uy1.cm"
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#191a23] dark:bg-[#b9ff66] text-[#b9ff66] dark:text-[#191a23] text-xs font-semibold hover:bg-[#b9ff66] hover:text-[#191a23] transition-colors"
          >
            {isFr ? "Écrire un email" : "Send an email"}
          </a>
        </div>
      ) : (
        <form onSubmit={handleFormSubmit} className="p-4 bg-white dark:bg-[#191a23] border-t border-[#191a23] dark:border-white/20 flex items-center gap-2">
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder={isFr ? "Posez votre question..." : "Ask a question..."}
            className="flex-1 bg-[#f3f3f3] dark:bg-[#111218] border border-[#191a23] dark:border-white/25 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#191a23] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#b9ff66]"
          />
          <button
            type="submit"
            disabled={loading || !inputMsg.trim()}
            className="p-2.5 bg-[#191a23] dark:bg-[#b9ff66] text-[#b9ff66] dark:text-[#191a23] hover:bg-[#b9ff66] hover:text-[#191a23] rounded-xl border border-[#191a23] cursor-pointer disabled:opacity-40 transition-colors shrink-0"
            aria-label="Send"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
