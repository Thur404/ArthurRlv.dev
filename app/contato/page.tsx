"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  EnvelopeIcon, 
  PaperAirplaneIcon, 
  ChatBubbleLeftRightIcon,
  CheckIcon
} from "@heroicons/react/24/outline";

export default function ContatoPage() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);

    // Guardamos o formulário em uma variável antes de qualquer 'await'
    // Isso evita o erro de "Cannot read properties of null (reading 'reset')"
    const form = e.currentTarget; 
    const formData = new FormData(form);
    
    // Substitua pelo seu Access Key do Web3Forms
    formData.append("access_key", "fddb0a06-4d12-42a2-8efe-ea4c06d52c12");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      const result = await response.json();

      if (result.success) {
        setIsSent(true);
        form.reset(); // Agora usamos a variável 'form' que salvamos no início
      } else {
        alert("Erro ao enviar: " + result.message);
      }
    } catch (error) {
      console.error("Erro na submissão:", error);
    } finally {
      setIsSending(false);
      setTimeout(() => setIsSent(false), 5000);
    }
  };

  return (
    <main className="min-h-screen pt-28 pb-12 px-6 flex items-center justify-center bg-gray-950 text-white selection:bg-blue-500/30">
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full grid lg:grid-cols-2 gap-12 items-start"
      >
        
        {/* Lado Esquerdo: Textos e Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-blue-500 font-mono text-sm tracking-widest uppercase"
            >
              Disponível para novos projetos
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl font-black tracking-tighter leading-tight"
            >
              Mande uma <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                mensagem.
              </span>
            </motion.h1>
            <p className="text-gray-400 text-lg max-w-md leading-relaxed">
              Tem uma ideia incrível ou quer apenas dizer um oi? Meu formulário está sempre aberto para você.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <ContactInfo 
              icon={<EnvelopeIcon className="w-5 h-5" />} 
              label="E-mail" 
              value="arthurfelipelima390@gmail.com" 
              color="blue"
            />
            <ContactInfo 
              icon={<ChatBubbleLeftRightIcon className="w-5 h-5" />} 
              label="WhatsApp/Social" 
              value="+55 87 98877-9288" 
              color="cyan"
            />
          </div>
        </div>

        {/* Lado Direito: Formulário */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="relative group lg:mt-10"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-3xl blur-xl opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          
          <form 
            onSubmit={handleSubmit}
            className="relative bg-gray-900/40 backdrop-blur-2xl border border-white/10 p-8 sm:p-10 rounded-3xl space-y-6 shadow-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <CustomInput name="name" label="Nome" placeholder="Seu nome" type="text" required />
              <CustomInput name="email" label="E-mail" placeholder="seu@email.com" type="email" required />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-gray-500 ml-1">Mensagem</label>
              <textarea
                name="message"
                required
                placeholder="Como posso te ajudar?"
                rows={4}
                className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white/10 transition-all resize-none"
              ></textarea>
            </div>

            <motion.button
              disabled={isSending || isSent}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className={`w-full flex items-center justify-center gap-3 font-bold py-4 rounded-2xl transition-all duration-500 shadow-xl ${
                isSent 
                ? "bg-green-500 text-white" 
                : "bg-gradient-to-r from-blue-600 to-blue-500 hover:shadow-blue-500/20 text-white"
              } disabled:opacity-70`}
            >
              {isSending ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : isSent ? (
                <>Enviado com sucesso! <CheckIcon className="w-5 h-5" /></>
              ) : (
                <>Enviar Proposta <PaperAirplaneIcon className="w-5 h-5 -rotate-45" /></>
              )}
            </motion.button>
          </form>
        </motion.div>
      </motion.section>
    </main>
  );
}

function CustomInput({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-xs uppercase tracking-widest font-bold text-gray-500 ml-1">{label}</label>
      <input
        {...props}
        className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:bg-white/10 transition-all"
      />
    </div>
  );
}

function ContactInfo({ icon, label, value, color }: any) {
  const colors: any = {
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-400"
  };

  return (
    <div className="flex flex-col items-start gap-4 p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all group">
      <div className={`p-3 rounded-xl ${colors[color]} group-hover:scale-110 transition-transform w-fit`}>
        {icon}
      </div>
      <div className="w-full">
        <p className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] leading-none mb-2">{label}</p>
        <p className="text-sm font-medium text-gray-200 break-all leading-relaxed">
          {value}
        </p>
      </div>
    </div>
  );
}