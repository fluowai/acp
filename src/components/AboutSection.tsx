import { motion } from "motion/react";
import { CheckCircle2, Workflow, Database, LineChart, MessageSquare, Zap, Users } from "lucide-react";
import Card from "./ui/Card";

const diagramItems = [
  { icon: MessageSquare, label: "Marketing", x: 10, y: 10 },
  { icon: Users, label: "Vendas", x: 60, y: 10 },
  { icon: Database, label: "CRM", x: 35, y: 50 },
  { icon: Zap, label: "Automação", x: 10, y: 90 },
  { icon: LineChart, label: "Indicadores", x: 60, y: 90 },
];

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-primary font-semibold tracking-wider mb-4 uppercase text-sm">Sobre nós</div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
            Não somos apenas marketing. Somos <span className="text-primary">arquitetura de crescimento</span>.
          </h2>
          
          <div className="space-y-6 text-text-muted leading-relaxed">
            <p>
              A Consultio nasceu para resolver um problema comum em empresas que querem crescer: a falta de estrutura comercial, processos claros, tecnologia bem implementada e inteligência para tomar decisões.
            </p>
            <p>
              Unimos estratégia, marketing, vendas, automação, CRM e gestão operacional para construir uma máquina de crescimento previsível.
            </p>
            <p className="font-medium text-white italic">
              "Antes de atrair mais leads, organizamos a base. Antes de escalar campanhas, estruturamos o comercial. Antes de vender mais, criamos processos que sustentam o crescimento."
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {[
              "Estratégia comercial focada em dados",
              "Implementação e gestão de CRM",
              "Processos de vendas validados",
              "Inteligência e automação de processos"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-primary" />
                <span className="text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative">
          <div className="aspect-square max-w-[500px] mx-auto relative p-8">
            {/* Diagram Background Grid */}
            <div className="absolute inset-0 border border-primary/5 rounded-3xl bg-[radial-gradient(circle_at_center,rgba(255,196,0,0.05)_0%,transparent_100%)]" />
            
            {/* Central Node */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="glass p-6 rounded-2xl border-primary/40 flex flex-col items-center gap-2">
                <Workflow className="text-primary" size={32} />
                <span className="font-bold text-xs">OPERAÇÃO CRESCER</span>
              </div>
            </motion.div>

            {/* Connecting Lines (Simplified with SVGs) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20" viewBox="0 0 100 100">
               <motion.path 
                d="M 50 50 L 15 15 M 50 50 L 85 15 M 50 50 L 15 85 M 50 50 L 85 85" 
                stroke="var(--color-primary)" 
                strokeWidth="0.5" 
                fill="none" 
              />
            </svg>

            {/* Orbiting nodes */}
            {diagramItems.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + (i * 0.1) }}
                className="absolute z-10"
                style={{ top: `${item.y}%`, left: `${item.x}%` }}
              >
                <div className="glass border border-white/10 p-4 rounded-xl flex items-center gap-3 shadow-xl group hover:border-primary/40 transition-colors">
                  <item.icon className="text-primary group-hover:scale-110 transition-transform" size={20} />
                  <span className="text-sm font-semibold">{item.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
