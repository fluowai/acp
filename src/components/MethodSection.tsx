import { motion } from "motion/react";

const steps = [
  { title: "Diagnóstico", desc: "Análise profunda da operação atual e gargalos." },
  { title: "Definição de ICP", desc: "Identificação exata do cliente ideal e jornada." },
  { title: "Estruturação", desc: "Desenho da oferta irresistível e funis." },
  { title: "Aquisição", desc: "Construção dos canais e atração qualificada." },
  { title: "Processos", desc: "Organização do CRM e fluxos comerciais." },
  { title: "Automação", desc: "Implementação de tecnologia e follow-up." },
  { title: "Formação", desc: "Scripts e treinamento de rotinas vencedoras." },
  { title: "Escala", desc: "Gestão de KPIs e otimização para crescimento." },
];

export default function MethodSection() {
  return (
    <section id="metodo" className="py-24 bg-bg relative overflow-hidden">
      <div className="container mx-auto px-6 mb-20 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
        >
          <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Metodologia Exclusiva</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Método ACP — <span className="text-accent">Arquitetura de Crescimento Previsível</span>
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Um método criado para estruturar empresas que querem crescer com previsibilidade, processo e controle total sobre cada venda.
          </p>
        </motion.div>
      </div>

      <div className="container mx-auto px-6 max-w-5xl">
        <div className="relative">
          {/* Vertical line for mobile, Horizontal for desktop? Let's go with a grid for better readability */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl bg-surface border border-white/5 hover:border-primary/20 relative"
              >
                <div className="absolute -top-4 -left-2 text-6xl font-black text-white/5 group-hover:text-primary/10 transition-colors pointer-events-none">
                  {index + 1}
                </div>
                
                <div className="relative z-10">
                  <div className="text-primary font-bold text-sm mb-2 uppercase tracking-tighter">Etapa {String(index + 1).padStart(2, '0')}</div>
                  <h3 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                
                {/* Connecting Arrow for logic (visible on wide) */}
                {index < steps.length - 1 && (
                   <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 text-white/10 z-0">
                     <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
                   </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
