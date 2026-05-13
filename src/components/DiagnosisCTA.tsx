import { motion } from "motion/react";
import { MessageSquare, Instagram, Zap } from "lucide-react";
import { WHATSAPP_URL, INSTAGRAM_URL } from "../constants";
import Button from "./ui/Button";

export default function DiagnosisCTA() {
  return (
    <section id="contato" className="py-24 bg-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="relative glass p-12 md:p-20 rounded-[2rem] border-primary/20 overflow-hidden text-center max-w-5xl mx-auto"
        >
          {/* Internal Glows */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex py-1 px-3 bg-primary/10 border border-primary/20 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-8">
               Diagnóstico Gratuito
            </div>
            
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
              Sua empresa está pronta para crescer ou apenas tentando vender mais <span className="text-primary italic">no improviso?</span>
            </h2>
            
            <p className="text-xl text-text-muted mb-12">
              Solicite um diagnóstico da sua operação e descubra onde estão os gargalos que impedem sua empresa de crescer com previsibilidade.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button href={WHATSAPP_URL} variant="primary" className="px-10 py-5 text-xl min-w-[280px]">
                Solicitar diagnóstico pelo WhatsApp
                <Zap size={20} className="ml-2 fill-current" />
              </Button>
              <Button href={INSTAGRAM_URL} variant="outline" className="px-10 py-5 text-xl min-w-[280px]">
                Falar no Instagram
                <Instagram size={20} className="ml-2" />
              </Button>
            </div>

            <div className="mt-10 flex items-center justify-center gap-8 text-white/40 text-xs font-semibold uppercase tracking-widest">
               <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" /> RESPOSTA RÁPIDA
               </span>
               <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" /> ATENDIMENTO CONSULTIVO
               </span>
               <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" /> SEM COMPROMISSO
               </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
