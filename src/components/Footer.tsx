import { LOGO_PATH, WHATSAPP_URL, INSTAGRAM_URL, FACEBOOK_URL } from "../constants";
import { MessageSquare, Instagram, Facebook, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-bg pt-20 pb-10 relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <img src={LOGO_PATH} alt="Consultio" className="h-12 w-auto mb-6" />
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              A Consultio é uma consultoria de arquitetura de crescimento, tecnologia e inteligência comercial para empresas que buscam escala com controle.
            </p>
            <div className="flex gap-4">
              <a href={WHATSAPP_URL} className="p-3 rounded-full bg-white/5 text-text-muted hover:bg-primary/20 hover:text-primary transition-all">
                <MessageSquare size={18} />
              </a>
              <a href={INSTAGRAM_URL} className="p-3 rounded-full bg-white/5 text-text-muted hover:bg-primary/20 hover:text-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href={FACEBOOK_URL} className="p-3 rounded-full bg-white/5 text-text-muted hover:bg-primary/20 hover:text-primary transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Links Rápidos</h4>
            <ul className="space-y-4">
              {["Home", "Soluções", "Método", "Cases", "Sobre", "Contato"].map((item) => (
                <li key={item}>
                   <a href={`#${item.toLowerCase()}`} className="text-text-muted text-sm hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Soluções</h4>
            <ul className="space-y-4">
              {[
                "Estratégia Comercial",
                "Marketing de Performance",
                "Implementação CRM",
                "Automação e IA",
                "Estrutura de Vendas",
                "Gestão de Dados"
              ].map((item) => (
                <li key={item}>
                   <a href="#solucoes" className="text-text-muted text-sm hover:text-primary transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Inicie sua jornada</h4>
            <p className="text-text-muted text-sm mb-6 leading-relaxed">
              Solicite nosso diagnóstico estratégico e mude o patamar da sua empresa hoje.
            </p>
            <a 
              href="mailto:contato@consultio.com.br" 
              className="flex items-center gap-3 text-text-muted hover:text-primary transition-colors mb-4"
            >
              <Mail size={16} className="text-primary" />
              <span className="text-sm font-medium">contato@consultio.com.br</span>
            </a>
            <div className="flex items-center gap-3 text-text-muted">
               <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
               <span className="text-xs uppercase tracking-widest font-bold">Diagnostico Online Disponivel</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-white/5 gap-6">
          <p className="text-text-muted text-xs">
            © 2026 Consultio. Todos os direitos reservados.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-text-muted hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest group"
          >
            VOLTAR AO TOPO 
            <div className="p-2 rounded-full border border-white/10 group-hover:border-primary transition-all">
              <ArrowUp size={14} />
            </div>
          </button>

          <div className="flex gap-8">
            <a href="#" className="text-text-muted text-[10px] hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="text-text-muted text-[10px] hover:text-white transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
