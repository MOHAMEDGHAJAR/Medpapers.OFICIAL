import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Play, TrendingUp, Users, Star } from "lucide-react";

const weeklyHighlights = [
  {
    title: "Novas diretrizes COVID-19 para 2024",
    category: "Infectologia",
    insight: "Protocolo atualizado reduz internações em 25% com nova terapia combinada",
    readTime: "2 min",
    importance: "high"
  },
  {
    title: "Breakthrough em tratamento de Alzheimer",
    category: "Neurologia", 
    insight: "Novo biomarcador permite diagnóstico 5 anos antes dos sintomas",
    readTime: "3 min",
    importance: "high"
  },
  {
    title: "Cirurgia robótica pediátrica",
    category: "Cirurgia",
    insight: "Técnica minimamente invasiva mostra 90% de sucesso em cardiopatias congênitas",
    readTime: "2 min",
    importance: "medium"
  }
];

const QuickUpdate = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Clock className="text-primary" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Atualize-se em 7 minutos
            </h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A essência da semana médica em pontos-chave. Informação concentrada para quem não tem tempo a perder.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="mb-8 border-primary/20 bg-background/50 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="text-primary" size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-xl">Resumo da Semana</CardTitle>
                    <p className="text-sm text-muted-foreground">22-28 Janeiro 2024</p>
                  </div>
                </div>
                <Badge className="bg-gradient-to-r from-primary to-accent">
                  <Star size={12} className="mr-1" />
                  Destacados
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {weeklyHighlights.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg border bg-background/60">
                  <div className="flex-shrink-0">
                    <div className={`w-3 h-3 rounded-full mt-2 ${
                      item.importance === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                    }`} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.category}
                      </Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={12} />
                        {item.readTime}
                      </span>
                    </div>
                    <h4 className="font-medium text-foreground">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.insight}
                    </p>
                  </div>
                </div>
              ))}
              
              <div className="flex items-center justify-between pt-6 border-t">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users size={16} />
                  <span>+2.4k médicos já se atualizaram esta semana</span>
                </div>
                <Button className="bg-gradient-to-r from-primary to-accent">
                  <Play size={16} className="mr-2" />
                  Ver Resumo Completo
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default QuickUpdate;