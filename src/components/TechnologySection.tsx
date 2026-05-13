import { motion } from "motion/react";
import { MessageSquare, Settings, Share2, Cpu, BarChart, Database, Terminal, Instagram, Target, Layout } from "lucide-react";

const techStack = [
  { icon: MessageSquare, label: "WhatsApp" },
  { icon: Settings, label: "CRM" },
  { icon: Target, label: "Google Ads" },
  { icon: Instagram, label: "Meta Ads" },
  { icon: Cpu, label: "Agentes IA" },
  { icon: Terminal, label: "Automações" },
  { icon: Share2, label: "Integrações" },
  { icon: BarChart, label: "Dashboards" },
  { icon: Database, label: "Relatórios" },
  { icon: Layout, label: "Landing Pages" },
];

export default function TechnologySection() {
  return (
    <section className="py-24 bg-bg relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,196,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,196,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Diferencial Tecnológico</div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Tecnologia aplicada para reduzir esforço e <span className="text-primary">aumentar controle</span>.
            </h2>
            <p className="text-text-muted text-lg">
              Integramos ferramentas, CRMs, automações e inteligência artificial para que sua empresa tenha uma operação mais leve, organizada e 100% mensurável.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-5xl mx-auto">
          {techStack.map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 260, damping: 20 }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="flex flex-col items-center gap-3 p-6 rounded-2xl glass border-white/5 hover:border-primary/40 group transition-all"
            >
              <div className="p-4 rounded-xl bg-primary/5 text-primary group-hover:bg-primary group-hover:text-bg transition-all duration-300">
                <tech.icon size={28} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-text-muted group-hover:text-text transition-colors">{tech.label}</span>
            </motion.div>
          ))}
        </div>
        
        {/* Abstract connection lines decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-10 pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="20" stroke="var(--color-primary)" fill="none" strokeDasharray="1 4" />
              <circle cx="50" cy="50" r="35" stroke="var(--color-primary)" fill="none" strokeDasharray="2 6" />
           </svg>
        </div>
      </div>
    </section>
  );
}
