import { motion } from "motion/react";
import { 
  Compass, 
  Target, 
  Layers, 
  Cpu, 
  ShoppingBag, 
  BarChart3 
} from "lucide-react";
import Card from "./ui/Card";

const solutions = [
  {
    icon: Compass,
    title: "Estratégia Comercial",
    desc: "Desenhamos o posicionamento, a oferta, o público ideal, a jornada de compra e o plano de crescimento da empresa."
  },
  {
    icon: Target,
    title: "Marketing de Performance",
    desc: "Criamos campanhas, funis, criativos e páginas para atrair leads qualificados com total clareza de ROI."
  },
  {
    icon: Layers,
    title: "Implementação de CRM",
    desc: "Organizamos pipelines, etapas, automações, tarefas e indicadores dentro do CRM para máxima produtividade."
  },
  {
    icon: Cpu,
    title: "Automação e IA",
    desc: "Implementamos automações e agentes de IA para reduzir trabalho manual e aumentar a eficiência operacional."
  },
  {
    icon: ShoppingBag,
    title: "Estruturação de Vendas",
    desc: "Criamos scripts, processos de atendimento, qualificação, proposta, negociação e fechamento."
  },
  {
    icon: BarChart3,
    title: "Gestão e Indicadores",
    desc: "Acompanhamos métricas, gargalos, produtividade, conversão, CAC, LTV e garantimos previsibilidade de receita."
  }
];

export default function SolutionsSection() {
  return (
    <section id="solucoes" className="py-24 bg-bg-secondary relative overflow-hidden">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 w-96 h-96 bg-primary/2 rounded-full blur-3xl pointer-events-none" />
       
      <div className="container mx-auto px-6 mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
             initial={{ opacity: 0, x: -20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="max-w-2xl"
          >
            <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Portfólio de Soluções</div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Soluções para transformar crescimento em <span className="text-primary">processo</span>.
            </h2>
          </motion.div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-text-muted text-lg max-w-sm mb-2"
          >
            Da aquisição ao fechamento, a Consultio estrutura cada etapa da operação para gerar previsibilidade.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {solutions.map((solution, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full group hover:shadow-[0_0_30px_rgba(255,196,0,0.05)] border-white/5">
              <div className="p-4 rounded-2xl bg-white/5 text-primary w-fit mb-6 group-hover:bg-primary group-hover:text-bg transition-all duration-500">
                <solution.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">{solution.title}</h3>
              <p className="text-text-muted leading-relaxed">
                {solution.desc}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
