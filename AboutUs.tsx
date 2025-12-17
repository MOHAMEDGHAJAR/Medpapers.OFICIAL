import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Target, 
  Users, 
  Award, 
  BookOpen, 
  Stethoscope, 
  GraduationCap,
  FileCheck
} from "lucide-react";

const AboutUs = () => {
  const team = [
    {
      role: "Médicos Especialistas",
      count: "15+",
      description: "Profissionais ativos em suas especialidades"
    },
    {
      role: "Residentes",
      count: "8+", 
      description: "Médicos residentes de hospitais de referência"
    },
    {
      role: "Revisores Científicos",
      count: "5+",
      description: "Doutores e mestres em suas áreas"
    }
  ];

  const values = [
    {
      icon: Target,
      title: "Missão",
      description: "Levar ciência aplicada e prática médica baseada em evidência até o dia a dia do médico e do acadêmico.",
      color: "text-primary"
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Curadoria rigorosa feita por profissionais ativos, garantindo relevância e aplicabilidade clínica.",
      color: "text-accent"
    },
    {
      icon: BookOpen,
      title: "Acessibilidade",
      description: "Informação científica de qualidade apresentada de forma clara, objetiva e facilmente aplicável.",
      color: "text-medical-green"
    }
  ];

  return (
    <section id="quem-somos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Quem Somos
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma equipe dedicada de profissionais da saúde comprometidos com a 
            excelência na divulgação científica médica.
          </p>
        </div>

        {/* Mission and Values */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => {
            const IconComponent = value.icon;
            return (
              <Card key={index} className="text-center group hover:shadow-lg transition-all duration-300">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center ${value.color}`}>
                    <IconComponent size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Team Composition */}
        <div className="bg-muted/30 rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Nossa Equipe de Curadoria
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Profissionais qualificados que vivem a medicina no dia a dia, 
              garantindo a relevância prática de cada conteúdo selecionado.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {member.count}
                  </span>
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {member.role}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Nosso Processo de Curadoria
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Um rigoroso processo de seleção e revisão garante que apenas 
              o conteúdo mais relevante chegue até você.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: FileCheck,
                title: "Seleção",
                description: "Triagem de centenas de artigos semanalmente",
                step: "1"
              },
              {
                icon: Stethoscope,
                title: "Avaliação Clínica",
                description: "Análise da relevância para a prática médica",
                step: "2"
              },
              {
                icon: GraduationCap,
                title: "Revisão Acadêmica",
                description: "Validação científica e metodológica",
                step: "3"
              },
              {
                icon: Users,
                title: "Curadoria Final",
                description: "Aprovação por especialistas da área",
                step: "4"
              }
            ].map((process, index) => {
              const IconComponent = process.icon;
              return (
                <div key={index} className="relative">
                  <Card className="text-center group hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6">
                      <div className="relative mb-4">
                        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-primary/10 to-accent/10 rounded-full flex items-center justify-center">
                          <IconComponent size={24} className="text-primary" />
                        </div>
                        <Badge 
                          className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0 flex items-center justify-center bg-primary text-primary-foreground text-xs"
                        >
                          {process.step}
                        </Badge>
                      </div>
                      <h4 className="font-semibold text-foreground mb-2">
                        {process.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {process.description}
                      </p>
                    </CardContent>
                  </Card>
                  
                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-primary to-accent transform -translate-y-1/2 z-10">
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 rounded-2xl p-8">
            <h4 className="text-xl font-bold text-foreground mb-2">
              Comprometidos com a Excelência Médica
            </h4>
            <p className="text-muted-foreground mb-4">
              Nossa equipe se dedica diariamente para trazer o que há de mais atual 
              e relevante na literatura médica internacional.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Badge variant="outline">Publicações revisadas por pares</Badge>
              <Badge variant="outline">Evidência científica sólida</Badge>
              <Badge variant="outline">Aplicabilidade clínica</Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;