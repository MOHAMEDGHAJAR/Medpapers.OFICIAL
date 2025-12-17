import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Heart,
  BookOpen,
  Users,
  Shield
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="py-16">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Brand and description */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-sm">MP</span>
                </div>
                <span className="text-xl font-bold">medpapers</span>
              </div>
              
              <p className="text-background/80 leading-relaxed max-w-md">
                Atualizações médicas semanais, direto ao ponto. Por área. Por quem vive a medicina.
                Mantendo profissionais da saúde sempre atualizados com a literatura científica mais relevante.
              </p>
              
              {/* bloco de newsletter removido */}
            </div>

            {/* Quick links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-background">Links Rápidos</h4>
              <ul className="space-y-2 text-background/80">
                <li><a href="#inicio" className="hover:text-background transition-colors">Início</a></li>
                <li><a href="#areas" className="hover:text-background transition-colors">Áreas Médicas</a></li>
                <li><a href="#planos" className="hover:text-background transition-colors">Planos</a></li>
                <li><a href="#quem-somos" className="hover:text-background transition-colors">Quem Somos</a></li>
                <li><a href="#login" className="hover:text-background transition-colors">Login</a></li>
                <li><a href="#colaborador" className="hover:text-background transition-colors">Torne-se Colaborador</a></li>
              </ul>
            </div>

            {/* Support */}
            <div className="space-y-4">
              <h4 className="font-semibold text-background">Suporte</h4>
              <ul className="space-y-2 text-background/80">
                <li><a href="#faq" className="hover:text-background transition-colors">FAQ</a></li>
                <li><a href="#contato" className="hover:text-background transition-colors">Contato</a></li>
                <li><a href="#privacidade" className="hover:text-background transition-colors">Política de Privacidade</a></li>
                <li><a href="#termos" className="hover:text-background transition-colors">Termos de Uso</a></li>
                <li><a href="#cancelamento" className="hover:text-background transition-colors">Cancelamento</a></li>
              </ul>
              
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-2 text-sm text-background/80">
                  <Mail size={16} />
                  <span>contato@medpapers.com.br</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="bg-background/20" />

        {/* App Download Section */}
        <div className="py-12 bg-background/5">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-background mb-4">
              Baixe nosso aplicativo
            </h3>
            <p className="text-background/80 mb-8 max-w-2xl mx-auto">
              Tenha acesso à curadoria médica personalizada diretamente no seu smartphone. 
              Receba notificações de novos artigos e acesse o conteúdo offline.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {/* Apple App Store */}
              <a 
                href="#" 
                className="inline-flex items-center gap-3 bg-background text-foreground px-6 py-3 rounded-lg hover:bg-background/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <div className="w-10 h-10 bg-foreground rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-background" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-xs text-background/60">Baixar na</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </a>

              {/* Google Play Store */}
              <a 
                href="#" 
                className="inline-flex items-center gap-3 bg-background text-foreground px-6 py-3 rounded-lg hover:bg-background/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <div className="w-10 h-10 bg-foreground rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-background" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.61 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                  </svg>
                </div>
                <div className="text-left">
                  <div className="text-xs text-background/60">Disponível no</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </a>
            </div>

            <div className="mt-6 text-sm text-background/60">
              ✨ Versão em breve para iOS e Android
            </div>
          </div>
        </div>

        <Separator className="bg-background/20" />

        {/* Statistics */}
        <div className="py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Users className="text-primary" size={20} />
                <span className="text-2xl font-bold text-background">2.1k+</span>
              </div>
              <p className="text-sm text-background/80">Médicos cadastrados</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <BookOpen className="text-accent" size={20} />
                <span className="text-2xl font-bold text-background">8.7k+</span>
              </div>
              <p className="text-sm text-background/80">Artigos curados</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Heart className="text-red-400" size={20} />
                <span className="text-2xl font-bold text-background">156</span>
              </div>
              <p className="text-sm text-background/80">Semanas ativas</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <Shield className="text-green-400" size={20} />
                <span className="text-2xl font-bold text-background">98%</span>
              </div>
              <p className="text-sm text-background/80">Satisfação</p>
            </div>
          </div>
        </div>

        <Separator className="bg-background/20" />

        {/* Bottom footer */}
        <div className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-background/80">
              © 2024 medpapers. Todos os direitos reservados.
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-background/80">Siga-nos:</span>
              <div className="flex space-x-3">
                <a 
                  href="https://instagram.com/medpapers.update" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-background/10 rounded-full flex items-center justify-center hover:bg-background/20 transition-colors"
                >
                  <Instagram size={16} className="text-background" />
                </a>
                <div 
                  className="w-8 h-8 bg-background/10 rounded-full flex items-center justify-center opacity-70"
                  aria-label="LinkedIn (em breve)"
                >
                  <Linkedin size={16} className="text-background" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;