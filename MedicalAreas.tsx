import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Heart, 
  Scissors, 
  Baby, 
  Users, 
  Brain, 
  HeartHandshake, 
  Home, 
  Zap, 
  FileText 
} from "lucide-react";

const medicalAreas = [
  {
    title: "Clínica Médica",
    icon: Heart,
    articleCount: 15,
    description: "Diagnóstico, tratamento e acompanhamento de doenças internas",
    color: "text-red-600"
  },
  {
    title: "Cirurgia",
    icon: Scissors,
    articleCount: 12,
    description: "Técnicas cirúrgicas, inovações e protocolos pré/pós-operatórios",
    color: "text-blue-600"
  },
  {
    title: "Ginecologia e Obstetrícia",
    icon: Baby,
    articleCount: 18,
    description: "Saúde da mulher, gravidez e cuidados obstétricos",
    color: "text-pink-600"
  },
  {
    title: "Pediatria",
    icon: Users,
    articleCount: 14,
    description: "Medicina infantil, desenvolvimento e crescimento",
    color: "text-green-600"
  },
  {
    title: "Neurologia",
    icon: Brain,
    articleCount: 10,
    description: "Sistema nervoso, doenças neurológicas e neurociências",
    color: "text-purple-600"
  },
  {
    title: "Psiquiatria",
    icon: HeartHandshake,
    articleCount: 8,
    description: "Saúde mental, transtornos psiquiátricos e terapêuticas",
    color: "text-indigo-600"
  },
  {
    title: "Saúde da Família",
    icon: Home,
    articleCount: 16,
    description: "Atenção primária, medicina preventiva e comunitária",
    color: "text-orange-600"
  },
  {
    title: "Emergência",
    icon: Zap,
    articleCount: 11,
    description: "Urgência e emergência, protocolos de atendimento crítico",
    color: "text-red-500"
  },
  {
    title: "Medicina Baseada em Evidências",
    icon: FileText,
    articleCount: 13,
    description: "Metodologia científica, revisões sistemáticas e meta-análises",
    color: "text-primary"
  }
];

const MedicalAreas = () => {
  return (
    <section id="areas" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Áreas de Especialização
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conteúdo organizado por especialidade médica, facilitando o acesso 
            às informações mais relevantes para sua área de atuação.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {medicalAreas.map((area, index) => {
            const IconComponent = area.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-border hover:border-primary/30"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg bg-muted ${area.color}`}>
                      <IconComponent size={24} />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {area.articleCount} artigos
                    </Badge>
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Todas as áreas são atualizadas semanalmente com os últimos avanços científicos
          </p>
          <div className="flex justify-center space-x-4">
            <Badge variant="outline">Atualização semanal</Badge>
            <Badge variant="outline">Curadoria especializada</Badge>
            <Badge variant="outline">Conteúdo validado</Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MedicalAreas;