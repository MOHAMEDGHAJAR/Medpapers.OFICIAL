import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, Clock, Gift, CheckCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section id="login" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden border-border shadow-xl">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Left side - Content */}
                <div className="p-8 md:p-12 space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                        <Mail className="text-primary-foreground" size={20} />
                      </div>
                      <span className="text-primary font-semibold">Fale com a Medpapers</span>
                    </div>
                    
                    <h3 className="text-2xl md:text-3xl font-bold text-foreground leading-tight">
                      Receba toda sexta os 5 artigos mais relevantes da semana
                    </h3>
                    
                    <p className="text-muted-foreground text-lg">Entre em contato para conhecer os planos.</p>
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock size={16} className="text-primary" />
                        <span>5 min de leitura</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Gift size={16} className="text-primary" />
                        <span>Planos pagos</span>
                      </div>
                    </div>
                    
                    <div className="text-sm text-muted-foreground">
                      <p>✓ Conteúdo curado por médicos</p>
                      <p>✓ Resumos práticos e aplicáveis</p>
                      <p>✓ Assinatura sem período gratuito</p>
                    </div>
                  </div>

                  {!isSubscribed ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="flex gap-2">
                        <Input
                          type="email"
                          placeholder="seu@email.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="flex-1"
                          required
                        />
                        <Button 
                          type="submit"
                          className="bg-gradient-to-r from-primary to-accent hover:opacity-90 whitespace-nowrap"
                        >
                          Inscrever-se
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Ao se inscrever, você concorda com nossa política de privacidade.
                      </p>
                    </form>
                  ) : (
                    <div className="flex items-center gap-3 p-4 bg-primary/10 rounded-lg">
                      <CheckCircle className="text-primary" size={20} />
                      <div>
                        <p className="font-medium text-foreground">Inscrição realizada!</p>
                        <p className="text-sm text-muted-foreground">
                          Verifique seu e-mail para confirmar a inscrição.
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Right side - Stats */}
                <div className="bg-gradient-to-br from-primary to-accent p-8 md:p-12 text-primary-foreground flex flex-col justify-center">
                  <div className="space-y-8">
                    <div className="space-y-6">
                      <div className="text-center">
                        <div className="text-4xl font-bold">12.5k+</div>
                        <div className="text-primary-foreground/80">Médicos inscritos</div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl font-bold">156</div>
                          <div className="text-xs text-primary-foreground/80">Edições enviadas</div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold">98%</div>
                          <div className="text-xs text-primary-foreground/80">Taxa de abertura</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Próxima edição inclui:</h4>
                      <ul className="space-y-2 text-sm text-primary-foreground/90">
                        <li>• Novas diretrizes para hipertensão</li>
                        <li>• Avanços em cirurgia robótica</li>
                        <li>• Medicina de precisão em oncologia</li>
                        <li>• Protocolos COVID-19 atualizados</li>
                        <li>• Saúde mental pós-pandemia</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;