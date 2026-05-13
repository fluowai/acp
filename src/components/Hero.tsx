import { motion } from "motion/react";
import { ArrowRight, TrendingUp, Users, Target } from "lucide-react";
import { WHATSAPP_URL } from "../constants";
import Button from "./ui/Button";

const FloatingIndicator = ({ children, className = "", delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    className={`absolute z-10 ${className}`}
  >
    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="glass p-4 rounded-xl border border-primary/20 shadow-2xl"
    >
      {children}
    </motion.div>
  </motion.div>
);

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-bg">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-glow-radial opacity-50 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
            CONSULTORIA PREMIUM EM CRESCIMENTO
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6">
            <span className="text-primary">Estratégia</span>, processos e <span className="text-primary">tecnologia</span> para escalar sua operação com <span className="text-primary">previsibilidade</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-text-muted mb-8 max-w-xl">
            A Consultio organiza marketing, vendas, operação e inteligência comercial para empresas crescerem com controle, eficiência e resultados sustentáveis.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href={WHATSAPP_URL} variant="primary" className="px-8 py-4 text-lg">
              Quero estruturar minha operação
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Button>
            <Button href="#solucoes" variant="outline" className="px-8 py-4 text-lg">
              Conhecer soluções
            </Button>
          </div>
        </motion.div>

        <div className="relative h-[500px] md:h-[600px] flex items-center justify-center">
          {/* Main Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Using image mockup as reference visual */}
            <div className="relative w-full max-w-[450px] aspect-[4/5] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                alt="Empresário Premium" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
            </div>

            {/* Glowing circle behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[100px] rounded-full -z-10 animate-pulse" />
          </motion.div>

          {/* Floating Indicators */}
          <FloatingIndicator className="top-10 -right-4 md:right-0" delay={0.4}>
            <div className="flex flex-col">
              <span className="text-[10px] text-text-muted uppercase tracking-wider mb-1">Receita Prevista</span>
              <div className="flex items-end gap-2">
                <span className="text-xl font-bold">R$ 7.431.942</span>
                <span className="text-success text-xs font-medium mb-1">+32,8%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "70%" }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="h-full bg-primary" 
                />
              </div>
            </div>
          </FloatingIndicator>

          <FloatingIndicator className="bottom-20 -left-6 md:-left-12" delay={0.6}>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg text-primary">
                <Users size={20} />
              </div>
              <div>
                <span className="text-[10px] text-text-muted uppercase block">Novos Negócios</span>
                <span className="text-lg font-bold">2.847</span>
              </div>
              <span className="text-success text-xs font-medium ml-2">+28,4%</span>
            </div>
          </FloatingIndicator>

          <FloatingIndicator className="bottom-4 right-10" delay={0.8}>
            <div className="flex flex-col min-w-[150px]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] text-text-muted uppercase">Conversão</span>
                <span className="text-primary font-bold">32.8%</span>
              </div>
              <div className="flex gap-1">
                {[40, 60, 30, 80, 50, 90].map((val, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ duration: 0.5, delay: 1.2 + (i * 0.1) }}
                    className="flex-1 bg-primary/40 rounded-t-sm"
                    style={{ minHeight: '4px' }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[8px] text-white/40 mt-1">
                <span>MKT</span>
                <span>VND</span>
                <span>FCH</span>
              </div>
            </div>
          </FloatingIndicator>
        </div>
      </div>
    </section>
  );
}
