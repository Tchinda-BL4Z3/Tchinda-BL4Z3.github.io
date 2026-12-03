import React, { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const contactEmail = "pierre.tchinda@facsciences-uy1.cm";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // GitHub Pages est un hébergement statique : il n'y a pas de serveur pour
    // traiter le formulaire. On prépare donc le message dans le client email.
    const mailSubject = encodeURIComponent(
      subject.trim() || `Contact portfolio — ${name}`
    );
    const mailBody = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\n\n${message}`
    );
    window.location.href = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;

    setIsSent(true);
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  const isFr = t("language") === "FR";

  return (
    <section id="contact" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Positivus Section Header */}
        <div className="flex flex-col md:flex-row md:items-center gap-5 md:gap-10 mb-12">
          <h2 className="pv-lime-highlight text-2xl sm:text-3xl lg:text-4xl tracking-tight self-start max-w-full">
            {t("contact.title")}
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#191a23]/80 dark:text-slate-300 max-w-xl leading-relaxed">
            {t("contact.subtitle")}
          </p>
        </div>

        {/* Main Positivus Contact Container */}
        <div className="pv-card bg-[#f3f3f3] dark:bg-[#1c1e29] p-6 sm:p-8 lg:p-11 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch relative z-10">
            
            {/* Left Side: Refined Message Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#191a23] p-5 sm:p-7 rounded-[24px] border border-[#191a23] dark:border-white/20 flex flex-col justify-center">
              {isSent ? (
                <div className="bg-[#b9ff66] text-[#191a23] border border-[#191a23] p-8 rounded-[20px] text-center flex flex-col items-center justify-center space-y-4">
                  <div className="p-3 bg-[#191a23] text-[#b9ff66] rounded-full">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-display font-bold text-xl">
                    {isFr ? "Votre message est prêt" : "Your message is ready"}
                  </h4>
                  <p className="font-sans text-sm max-w-md leading-relaxed">
                    {isFr
                      ? "Votre application de messagerie devrait s'ouvrir avec le message prérempli. Si elle ne s'ouvre pas, écrivez-moi directement à pierre.tchinda@facsciences-uy1.cm."
                      : "Your email app should open with the message pre-filled. If it doesn't, email me directly at pierre.tchinda@facsciences-uy1.cm."}
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-5 py-2.5 bg-[#191a23] text-white hover:bg-white hover:text-[#191a23] border border-[#191a23] font-semibold text-xs rounded-xl transition-colors cursor-pointer"
                  >
                    {isFr ? "Envoyer un nouveau message" : "Send another message"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide font-mono text-[#191a23]/80 dark:text-slate-300 mb-1.5">
                        {t("contact.field_name")} *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={isFr ? "Ex: Stéphane Dembélé" : "e.g. John Doe"}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#f8f8f9] dark:bg-[#111218] border border-[#191a23]/30 dark:border-white/20 rounded-xl px-4 py-3 text-sm text-[#191a23] dark:text-white placeholder-[#191a23]/40 dark:placeholder-slate-500 focus:outline-none focus:border-[#191a23] dark:focus:border-[#b9ff66] focus:ring-2 focus:ring-[#b9ff66]/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide font-mono text-[#191a23]/80 dark:text-slate-300 mb-1.5">
                        {t("contact.field_email")} *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder={isFr ? "Ex: rh@entreprise.com" : "e.g. hr@company.com"}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#f8f8f9] dark:bg-[#111218] border border-[#191a23]/30 dark:border-white/20 rounded-xl px-4 py-3 text-sm text-[#191a23] dark:text-white placeholder-[#191a23]/40 dark:placeholder-slate-500 focus:outline-none focus:border-[#191a23] dark:focus:border-[#b9ff66] focus:ring-2 focus:ring-[#b9ff66]/50 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide font-mono text-[#191a23]/80 dark:text-slate-300 mb-1.5">
                      {t("contact.field_subject")}
                    </label>
                    <input
                      type="text"
                      placeholder={isFr ? "Ex: Proposition de stage ou projet Freelance" : "e.g. Internship offer or Freelance Project"}
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#f8f8f9] dark:bg-[#111218] border border-[#191a23]/30 dark:border-white/20 rounded-xl px-4 py-3 text-sm text-[#191a23] dark:text-white placeholder-[#191a23]/40 dark:placeholder-slate-500 focus:outline-none focus:border-[#191a23] dark:focus:border-[#b9ff66] focus:ring-2 focus:ring-[#b9ff66]/50 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide font-mono text-[#191a23]/80 dark:text-slate-300 mb-1.5">
                      {t("contact.field_msg")} *
                    </label>
                    <textarea
                      required
                      placeholder={isFr ? "Détaillez ici l'objet de votre prise de contact..." : "Write down the details of your request here..."}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full bg-[#f8f8f9] dark:bg-[#111218] border border-[#191a23]/30 dark:border-white/20 rounded-xl px-4 py-3 text-sm text-[#191a23] dark:text-white placeholder-[#191a23]/40 dark:placeholder-slate-500 focus:outline-none focus:border-[#191a23] dark:focus:border-[#b9ff66] focus:ring-2 focus:ring-[#b9ff66]/50 transition-all resize-none leading-relaxed"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2.5 bg-[#191a23] dark:bg-[#b9ff66] text-white dark:text-[#191a23] hover:bg-[#b9ff66] hover:text-[#191a23] dark:hover:bg-white font-semibold py-3.5 rounded-xl border border-[#191a23] pv-btn-shadow transition-all cursor-pointer text-sm sm:text-base"
                    >
                      <Send className="w-4 h-4" />
                      <span>{t("contact.btn_submit")}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Side: 6 Compact Square Official Contact Icon Tiles (3x2 on sm+, 2x3 on mobile) */}
            <div className="lg:col-span-5 flex flex-col justify-center items-center">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-[250px] sm:max-w-[360px] w-full mx-auto">
                {/* 1. Gmail Full-Icon Square */}
                <a
                  href="mailto:pierre.tchinda@facsciences-uy1.cm"
                  title="Email — pierre.tchinda@facsciences-uy1.cm"
                  aria-label="Email: pierre.tchinda@facsciences-uy1.cm"
                  className="group relative aspect-square bg-white rounded-[18px] border-2 border-[#191a23] dark:border-white/25 p-4 flex items-center justify-center overflow-hidden shadow-[0_3px_0_#191a23] dark:shadow-[0_3px_0_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" className="w-full h-full transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                    <path fill="#4285F4" d="M2 8.5V18.5C2 19.33 2.67 20 3.5 20H6.5V11.8L2 8.5Z" />
                    <path fill="#34A853" d="M17.5 11.8V20H20.5C21.33 20 22 19.33 22 18.5V8.5L17.5 11.8Z" />
                    <path fill="#EA4335" d="M6.5 11.8V6.2L12 10.3L17.5 6.2V11.8L12 15.9L6.5 11.8Z" />
                    <path fill="#C5221F" d="M2 6.5V8.5L6.5 11.8V6.2L5.05 5.11C3.85 4.21 2 5.07 2 6.5Z" />
                    <path fill="#FBBC04" d="M17.5 6.2V11.8L22 8.5V6.5C22 5.07 20.15 4.21 18.95 5.11L17.5 6.2Z" />
                  </svg>
                  <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute inset-x-1.5 bottom-1.5 bg-[#191a23]/92 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-md text-center truncate pointer-events-none">
                    pierre.tchinda@facsciences-uy1.cm
                  </span>
                </a>

                {/* 2. WhatsApp Full-Icon Square */}
                <a
                  href="https://wa.me/237681079026"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="WhatsApp — +237 681 079 026"
                  aria-label="WhatsApp: +237 681 079 026"
                  className="group relative aspect-square bg-[#25D366] rounded-[18px] border-2 border-[#191a23] dark:border-white/25 p-4 flex items-center justify-center overflow-hidden shadow-[0_3px_0_#191a23] dark:shadow-[0_3px_0_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" className="w-full h-full fill-white transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.922-.125-.453-.141-1.031-.344-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.313.625-.391.828-.391.203 0 .422.016.609.016.188 0 .453-.078.703.531.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.141-.313.297-.141.609.172.313.781 1.297 1.688 2.109 1.156 1.031 2.141 1.359 2.453 1.516.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1s.516.234.594.359c.078.125.078.734-.172 1.438z" />
                  </svg>
                  <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute inset-x-1.5 bottom-1.5 bg-[#191a23]/92 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-md text-center tabular-nums truncate pointer-events-none">
                    +237 681 079 026
                  </span>
                </a>

                {/* 3. GitHub Full-Icon Square */}
                <a
                  href="https://github.com/Tchinda-BL4Z3"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub — @Tchinda-BL4Z3"
                  aria-label="GitHub: @Tchinda-BL4Z3"
                  className="group relative aspect-square bg-[#191a23] dark:bg-[#24292f] rounded-[18px] border-2 border-[#191a23] dark:border-white/25 p-4 flex items-center justify-center overflow-hidden shadow-[0_3px_0_#191a23] dark:shadow-[0_3px_0_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" className="w-full h-full fill-white transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute inset-x-1.5 bottom-1.5 bg-[#b9ff66] text-[#191a23] text-[9px] font-bold px-1.5 py-0.5 rounded-md text-center truncate pointer-events-none">
                    @Tchinda-BL4Z3
                  </span>
                </a>

                {/* 4. LinkedIn Full-Icon Square */}
                <a
                  href="https://www.linkedin.com/in/tchinda-fogang-pierre-legrand-869330350/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="LinkedIn — Pierre Tchinda"
                  aria-label="LinkedIn: Pierre Tchinda"
                  className="group relative aspect-square bg-[#0A66C2] rounded-[18px] border-2 border-[#191a23] dark:border-white/25 p-4 flex items-center justify-center overflow-hidden shadow-[0_3px_0_#191a23] dark:shadow-[0_3px_0_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" className="w-full h-full fill-white transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute inset-x-1.5 bottom-1.5 bg-[#191a23]/92 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-md text-center truncate pointer-events-none">
                    Pierre Tchinda
                  </span>
                </a>

                {/* 5. Facebook Full-Icon Square */}
                <a
                  href="https://web.facebook.com/profile.php?id=61585979130909&locale=fr_FR"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Facebook — Pierre Tchinda"
                  aria-label="Facebook: Pierre Tchinda"
                  className="group relative aspect-square bg-[#1877F2] rounded-[18px] border-2 border-[#191a23] dark:border-white/25 p-4 flex items-center justify-center overflow-hidden shadow-[0_3px_0_#191a23] dark:shadow-[0_3px_0_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" className="w-full h-full fill-white transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                    <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                  </svg>
                  <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute inset-x-1.5 bottom-1.5 bg-[#191a23]/92 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded-md text-center truncate pointer-events-none">
                    Pierre Tchinda
                  </span>
                </a>

                {/* 6. Localisation Full-Icon Square */}
                <a
                  href="https://maps.google.com/?q=Yaounde,Cameroon"
                  target="_blank"
                  rel="noopener noreferrer"
                  title={isFr ? "Localisation — Yaoundé, Cameroun" : "Location — Yaoundé, Cameroon"}
                  aria-label={isFr ? "Localisation: Yaoundé, Cameroun" : "Location: Yaoundé, Cameroon"}
                  className="group relative aspect-square bg-[#b9ff66] rounded-[18px] border-2 border-[#191a23] dark:border-white/25 p-4 flex items-center justify-center overflow-hidden shadow-[0_3px_0_#191a23] dark:shadow-[0_3px_0_rgba(255,255,255,0.2)] hover:-translate-y-1 transition-all duration-200"
                >
                  <svg viewBox="0 0 24 24" className="w-full h-full fill-[#191a23] transition-transform duration-200 group-hover:scale-105" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute inset-x-1.5 bottom-1.5 bg-[#191a23]/92 text-[#b9ff66] text-[9px] font-semibold px-1.5 py-0.5 rounded-md text-center truncate pointer-events-none">
                    {isFr ? "Yaoundé, Cameroun" : "Yaoundé, Cameroon"}
                  </span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
