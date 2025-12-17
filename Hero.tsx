import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Users, TrendingUp, Calendar, Filter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

const Hero = () => {
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const { toast } = useToast();

  const stages = ["Ciclo Básico", "Clínico", "Internato", "Residência"];
  const specialties = ["Anestesiologia", "Cardiologia", "Cirurgia Geral", "Medicina de Família e Comunidade", "Medicina do Trabalho", "Oftalmologia", "Ortopedia e Traumatologia", "Otorrinolaringologia", "Radiologia e Diagnóstico por Imagem", "Urologia"];



  const handleStageClick = (stage: string) => {
    setSelectedStage(selectedStage === stage ? null : stage);
    toast({
      title: "Filtro aplicado",
      description: `Exibindo conteúdo para: ${stage}`,
    });
  };

  const handleSpecialtyClick = (specialty: string) => {
    setSelectedSpecialty(selectedSpecialty === specialty ? null : specialty);
    toast({
      title: "Especialidade selecionada",
      description: `Conteúdo personalizado para: ${specialty}`,
    });
  };

  return (
    <section id="inicio" className="pt-0 min-h-screen flex items-start relative overflow-hidden">
      {/* Background with gradient and pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-muted/50 to-primary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,hsl(var(--primary)/0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,hsl(var(--accent)/0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 pt-16 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {/* New Badge */}
            <Badge variant="outline" className="w-fit bg-primary/10 text-primary border-primary/20">
              <Calendar className="w-3 h-3 mr-1" />
              Julho 2025 - Nova versão disponível
            </Badge>

            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Curadoria médica{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  personalizada
                </span>{" "}
                para sua especialidade e fase de graduação
              </h1>
              
              <p className="text-xl text-primary/80 leading-relaxed font-medium">
                Um site por assinatura onde médicos e estudantes de medicina recebem, mensalmente, 
                uma curadoria personalizada de artigos científicos relevantes para sua área de 
                atuação ou fase da faculdade.
              </p>
            </div>

            {/* Interactive Medical Stage Filters */}
            <TooltipProvider>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Filtros por fase da graduação:
                  </p>
                  {selectedStage && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setSelectedStage(null)}
                      className="h-6 px-2 text-xs"
                    >
                      Limpar
                    </Button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {stages.map((stage) => (
                    <Tooltip key={stage}>
                      <TooltipTrigger asChild>
                        <Badge 
                          variant={selectedStage === stage ? "default" : "secondary"}
                          className={`px-3 py-1 cursor-pointer transition-all hover:scale-105 ${
                            selectedStage === stage 
                              ? "bg-primary text-primary-foreground shadow-lg" 
                              : "hover:bg-secondary/80"
                          }`}
                          onClick={() => handleStageClick(stage)}
                        >
                          {stage}
                          {selectedStage === stage && " ✓"}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Conteúdo especializado para {stage}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
            </TooltipProvider>

            {/* Interactive Medical Specialization Filters */}
            <TooltipProvider>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-muted-foreground" />
                  <p className="text-sm font-medium text-muted-foreground">
                    Filtros por especialização médica:
                  </p>
                  {selectedSpecialty && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setSelectedSpecialty(null)}
                      className="h-6 px-2 text-xs"
                    >
                      Limpar
                    </Button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {specialties.map((specialty) => (
                    <Tooltip key={specialty}>
                      <TooltipTrigger asChild>
                        <Badge 
                          variant={selectedSpecialty === specialty ? "default" : "secondary"}
                          className={`px-3 py-1 cursor-pointer transition-all hover:scale-105 ${
                            selectedSpecialty === specialty 
                              ? "bg-primary text-primary-foreground shadow-lg" 
                              : "hover:bg-secondary/80"
                          }`}
                          onClick={() => handleSpecialtyClick(specialty)}
                        >
                          {specialty}
                          {selectedSpecialty === specialty && " ✓"}
                        </Badge>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Artigos curados para {specialty}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </div>
            </TooltipProvider>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-lg transform hover:scale-105 transition-all duration-200"
                onClick={() => {
                  const plansSection = document.getElementById('planos');
                  if (plansSection) {
                    plansSection.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }}
              >
                <Users className="w-4 h-4 mr-2" />
                Começar Agora
              </Button>
            </div>

            <div className="flex items-center space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                <span>Curadoria médica especializada</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                <span>Atualizações mensais</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;