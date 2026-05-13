import { motion } from "motion/react";
import { Users, TrendingUp, Globe, Award } from "lucide-react";

const statItems = [
  { icon: Users, value: "+150", label: "empresas atendidas" },
  { icon: TrendingUp, value: "+R$ 35M", label: "em receita impactada" },
  { icon: Globe, value: "+25", label: "segmentos atendidos" },
  { icon: Award, value: "98%", label: "satisfação dos clientes" },
];

export default function StatsBar() {
  return (
    <section className="py-12 bg-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center md:items-start text-center md:text-left gap-2 group p-4 rounded-2xl hover:bg-white/5 transition-colors duration-300"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                <item.icon size={24} />
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-white group-hover:text-primary transition-colors">{item.value}</span>
                <span className="text-sm text-text-muted">{item.label}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative lines */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </section>
  );
}
