import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ExternalLink, BookOpen } from "lucide-react";

const latestArticles = [
  {
    title: "Novas diretrizes para tratamento de diabetes tipo 2 em 2024",
    summary: [
      "Algoritmo atualizado para escolha de antidiabéticos",
      "Ênfase em terapia individualizada baseada em comorbidades",
      "Novos alvos glicêmicos para diferentes populações",
      "Integração de tecnologia no monitoramento glicêmico"
    ],
    area: "Clínica Médica",
    readTime: "8 min",
    date: "22 Jan 2024",
    isPremium: false
  },
  {
    title: "Técnicas minimamente invasivas em cirurgia cardíaca pediátrica",
    summary: [
      "Redução de 40% no tempo de internação hospitalar",
      "Menor morbidade e mortalidade pós-operatória",
      "Critérios de seleção para pacientes pediátricos",
      "Resultados de follow-up de 5 anos"
    ],
    area: "Cirurgia",
    readTime: "12 min",
    date: "20 Jan 2024",
    isPremium: true
  },
  {
    title: "Rastreamento de câncer cervical: HPV vs citologia",
    summary: [
      "Eficácia comparativa entre métodos de rastreamento",
      "Novas recomendações para intervalos de screening",
      "Custo-efetividade em diferentes cenários",
      "Implementação em sistemas de saúde pública"
    ],
    area: "Ginecologia",
    readTime: "10 min",
    date: "18 Jan 2024",
    isPremium: true
  },
  {
    title: "Manejo da bronquiolite em lactentes: evidências atuais",
    summary: [
      "Revisão de tratamentos suportivos eficazes",
      "Quando considerar hospitalização",
      "Uso racional de broncodilatadores e corticoides",
      "Prevenção e educação familiar"
    ],
    area: "Pediatria",
    readTime: "6 min",
    date: "15 Jan 2024",
    isPremium: false
  },
  {
    title: "Biomarcadores no diagnóstico precoce de Alzheimer",
    summary: [
      "Novos biomarcadores líquidos cerebrospinais",
      "Correlação entre PET-scan e biomarcadores sanguíneos",
      "Aplicabilidade clínica em atenção primária",
      "Custos e disponibilidade dos testes"
    ],
    area: "Neurologia",
    readTime: "15 min",
    date: "12 Jan 2024",
    isPremium: true
  },
  {
    title: "Protocolos de sedação em emergência: update 2024",
    summary: [
      "Novos agentes sedativos de ação rápida",
      "Protocolos de segurança em procedimentos",
      "Monitorização e reversão de sedação",
      "Treinamento de equipes multidisciplinares"
    ],
    area: "Emergência",
    readTime: "9 min",
    date: "10 Jan 2024",
    isPremium: false
  }
];

const LatestUpdates = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Últimas Atualizações
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Destaques da semana selecionados pela nossa equipe de especialistas. 
            Informação relevante, prática e baseada em evidências.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {latestArticles.map((article, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 border-border hover:border-primary/30"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {article.area}
                      </Badge>
                      {article.isPremium && (
                        <Badge className="text-xs bg-gradient-to-r from-primary to-accent">
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                      {article.title}
                    </CardTitle>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {article.readTime}
                  </div>
                  <span>{article.date}</span>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-foreground mb-3">Principais pontos:</h4>
                  <ul className="space-y-2">
                    {article.summary.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen size={16} />
                    <span>Artigo completo disponível</span>
                  </div>
                  
                  <Button 
                    variant="default"
                    size="sm"
                    className="bg-gradient-to-r from-primary to-accent"
                  >
                    <ExternalLink size={14} className="mr-2" />
                    Ler
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline">
            Ver Todos os Artigos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default LatestUpdates;