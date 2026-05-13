import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "A Consultio é uma agência de marketing?",
    a: "Não somos apenas uma agência. Somos uma consultoria de arquitetura de crescimento. Enquanto agências focam em entregar anúncios, nós focamos em estruturar toda a sua operação: de tecnologia ao processo de vendas."
  },
  {
    q: "Vocês fazem apenas tráfego pago?",
    a: "O tráfego é apenas uma das ferramentas. Atuamos na estratégia comercial, implementação de CRM, automações, scripts de vendas e gestão de indicadores para garantir que os leads atraídos sejam convertidos."
  },
  {
    q: "O que é o Método ACP?",
    a: "É o nosso método exclusivo de Arquitetura de Crescimento Previsível. Ele organiza sua empresa em etapas lógicas: diagnóstico, definição de público, estruturação da oferta, automação de funis e gestão de KPIs."
  },
  {
    q: "A Consultio implementa o CRM para o cliente?",
    a: "Sim. Escolhemos a ferramenta ideal para o seu negócio, configuramos todas as etapas do funil, criamos automações de tarefas e dashboards para que seu time comercial tenha foco total em vender."
  },
  {
    q: "Vocês também estruturam o processo comercial?",
    a: "Com certeza. Criamos scripts de atendimento, roteiros de qualificação, modelos de proposta e definimos toda a rotina do seu SDR e Close para aumentar a taxa de fechamento."
  },
  {
    q: "Quanto tempo leva para ver resultados?",
    a: "Os primeiros resultados em organização e controle são imediatos. A otimização do funil de vendas e aumento de receita costumam aparecer de forma sólida entre os primeiros 60 a 90 dias de implementação."
  },
  {
    q: "Para quais tipos de empresas a Consultio atende?",
    a: "Atendemos empresas B2B, prestadores de serviços premium, clínicas de saúde, negócios locais em expansão e empresas de tecnologia que já faturam e buscam escala com previsibilidade."
  },
  {
    q: "Como funciona o diagnóstico inicial?",
    a: "É uma reunião estratégica gratuita onde analisamos seus números atuais, processos e ferramentas. Ao final, entregamos uma visão clara de onde estão seus gargalos e como o Método ACP pode resolvê-los."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-primary font-bold uppercase text-xs tracking-widest mb-4">Dúvidas Frequentes</div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ficou com alguma dúvida?</h2>
          </motion.div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className={`border rounded-2xl transition-all duration-300 ${
                openIndex === index ? "border-primary/40 bg-surface" : "border-white/5 bg-surface/50"
              }`}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-bold md:text-lg transition-colors ${openIndex === index ? "text-primary" : "text-text"}`}>
                  {faq.q}
                </span>
                <div className={`shrink-0 ml-4 transition-transform duration-300 ${openIndex === index ? "rotate-180 text-primary" : "text-text-muted"}`}>
                  <ChevronDown size={24} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-text-muted leading-relaxed border-t border-white/5 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
