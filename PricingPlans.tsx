import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Calendar, BookOpen, Video, Users } from "lucide-react";

const plans = [
  {
    name: "Mensal",
    price: "R$ 29,90",
    period: "/mês",
    description: "Ideal para testar nossa plataforma",
    features: [
      "Acesso completo a todos os artigos",
      "Atualizações semanais por email",
      "Busca avançada por especialidade",
      "Acesso via web e mobile",
      "Suporte por email"
    ],
    bonus: [],
    popular: false,
    gradient: "from-secondary to-secondary/80"
  },
  {
    name: "Semestral",
    price: "R$ 159",
    period: "/6 meses",
    description: "Melhor custo-benefício",
    features: [
      "Tudo do plano mensal",
      "E-book exclusivo: 'Medicina Baseada em Evidências'",
      "Webinar mensal com especialistas",
      "Acesso ao arquivo histórico completo",
      "Suporte prioritário"
    ],
    bonus: [
      "Economia de R$ 20",
      "E-book exclusivo",
      "Webinars mensais"
    ],
    popular: true,
    gradient: "from-primary to-accent"
  },
  {
    name: "Anual",
    price: "R$ 299",
    period: "/ano",
    description: "Máximo valor para sua carreira",
    features: [
      "Tudo do plano semestral",
      "Kit com 3 e-books especializados",
      "Acesso a webinars gravados",
      "Certificados de participação",
      "Networking com outros médicos",
      "Consultoria mensal de 30min"
    ],
    bonus: [
      "Economia de R$ 60",
      "Kit 3 e-books",
      "Consultoria mensal",
      "Certificados"
    ],
    popular: false,
    gradient: "from-accent to-primary"
  }
];

const PricingPlans = () => {
  return (
    <section id="planos" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Planos de Assinatura
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Todos os planos dão acesso ao mesmo conteúdo de qualidade. 
            Escolha o que melhor se adapta ao seu orçamento e objetivos profissionais.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                plan.popular 
                  ? "border-primary scale-105 shadow-xl" 
                  : "border-border hover:border-primary/30"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary to-accent p-2">
                  <div className="flex items-center justify-center gap-1 text-primary-foreground">
                    <Star size={16} />
                    <span className="text-sm font-medium">Mais Popular</span>
                  </div>
                </div>
              )}

              <CardHeader className={plan.popular ? "pt-12" : "pt-6"}>
                <div className="text-center space-y-2">
                  <CardTitle className="text-2xl font-bold text-foreground">
                    {plan.name}
                  </CardTitle>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">
                      {plan.period}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </div>

                {plan.bonus.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium text-foreground">Bônus inclusos:</h4>
                    <div className="flex flex-wrap gap-1">
                      {plan.bonus.map((bonus, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {bonus}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} className="text-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full ${
                    plan.popular 
                      ? "bg-gradient-to-r from-primary to-accent hover:opacity-90" 
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                  size="lg"
                >
                  {plan.popular ? "Escolher Plano" : "Selecionar"}
                </Button>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    Cancele a qualquer momento
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center space-y-4">
          <div className="flex justify-center items-center gap-8 flex-wrap text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar size={16} />
              <span>Renovação automática</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={16} />
              <span>Acesso imediato</span>
            </div>
            <div className="flex items-center gap-2">
              <Video size={16} />
              <span>Conteúdo exclusivo</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} />
              <span>Comunidade médica</span>
            </div>
          </div>
          
          <p className="text-muted-foreground">
            Todos os preços em reais. Pagamento seguro via cartão ou PIX.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PricingPlans;