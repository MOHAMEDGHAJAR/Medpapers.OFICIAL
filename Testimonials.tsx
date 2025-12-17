import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const feedbacks = [
    {
      id: 1,
      name: "Mohamed Hajar",
      specialty: "Acadêmico de Medicina",
      institution: "PUCPR",
      rating: 5,
      text: "O MedPapers tem sido essencial para complementar meus estudos. A curadoria é excelente e os artigos são sempre atuais e relevantes, vale a pena!"
    },
    {
      id: 2,
      name: "Dr. Carlos Mendes",
      specialty: "Cardiologista",
      institution: "Hospital Albert Einstein",
      rating: 5,
      text: "Os artigos curados pelo MedPapers são excepcionais. Recebo mensalmente conteúdo relevante que me mantém atualizado sem perder tempo filtrando a literatura médica."
    },
    {
      id: 3,
      name: "Dra. Ana Paula Silva",
      specialty: "Neurologista",
      institution: "USP",
      rating: 5,
      text: "Como residente, o MedPapers tem sido fundamental para minha formação. A curadoria é precisa e os artigos são sempre de alta qualidade científica."
    },
    {
      id: 4,
      name: "Dr. Roberto Santos",
      specialty: "Pediatra",
      institution: "Hospital das Clínicas",
      rating: 5,
      text: "Excelente iniciativa! Recebo artigos relevantes para minha especialidade que realmente fazem diferença na prática clínica diária."
    },
    {
      id: 5,
      name: "Dra. Mariana Costa",
      specialty: "Ginecologista",
      institution: "UNIFESP",
      rating: 5,
      text: "O MedPapers revolucionou minha forma de me manter atualizada. A curadoria é inteligente e economiza muito tempo de pesquisa."
    },
    {
      id: 6,
      name: "Dr. Fernando Oliveira",
      specialty: "Psiquiatra",
      institution: "Hospital Sírio-Libanês",
      rating: 5,
      text: "Conteúdo de primeira linha sempre. A seleção de artigos é criteriosa e me permite focar no que realmente importa para minha prática."
    },
    {
      id: 7,
      name: "Dr. Lucas Pereira",
      specialty: "Cirurgião",
      institution: "Hospital Beneficência Portuguesa",
      rating: 5,
      text: "Como cirurgião, preciso estar sempre atualizado. O MedPapers me fornece artigos relevantes de forma eficiente e organizada."
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
        }`}
      />
    ));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % feedbacks.length);
    }, 6000); // Muda a cada 6 segundos (mais devagar)

    return () => clearInterval(interval);
  }, [feedbacks.length]);

  return (
    <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            O que médicos e acadêmicos dizem
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Depoimentos de profissionais que utilizam o MedPapers para se manterem atualizados
          </p>
        </div>

        {/* Overall Rating */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            {renderStars(5)}
            <span className="text-2xl font-bold text-foreground ml-2">4.9/5</span>
          </div>
          <p className="text-muted-foreground">Avaliação geral dos usuários</p>
        </div>

        {/* Feedback Carousel */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {feedbacks.map((feedback) => (
                <div key={feedback.id} className="w-full flex-shrink-0 px-4">
                  <Card className="h-full bg-gradient-to-br from-card to-muted/30 border-primary/20 shadow-lg">
                    <CardContent className="p-8">
                      <div className="text-center">
                        <Quote className="w-12 h-12 text-primary/30 mx-auto mb-4" />
                        <p className="text-lg text-foreground leading-relaxed mb-6 italic">
                          "{feedback.text}"
                        </p>
                        <div className="flex items-center justify-center gap-1 mb-3">
                          {renderStars(feedback.rating)}
                        </div>
                        <h4 className="font-semibold text-foreground mb-1">
                          {feedback.name}
                        </h4>
                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="secondary">{feedback.specialty}</Badge>
                          <span>•</span>
                          <span>{feedback.institution}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {feedbacks.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex 
                    ? "bg-primary w-6" 
                    : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  +90%
                </h3>
                <p className="text-foreground mb-2">
                  dos aprovados em residência de ponta revisam artigos atuais semanalmente.
                </p>
                <p className="text-xs text-muted-foreground">
                  Fonte: Levantamento em grupos de R1 e cursinhos especializados como Medway, Estratégia MED
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-gradient-to-br from-accent/5 to-primary/5 border-accent/20">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-accent mb-2">
                  +37%
                </h3>
                <p className="text-foreground mb-2">
                  de aumento na capacidade de aplicar conhecimento em contexto para estudantes que acompanham casos clínicos reais.
                </p>
                <p className="text-xs text-muted-foreground">
                  Fonte: Clinical Reasoning Education Review, 2022
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
              <CardContent className="p-0">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  +70%
                </h3>
                <p className="text-foreground mb-2">
                  dos médicos dizem que não têm tempo para ler todos os artigos importantes.
                </p>
                <p className="text-xs text-muted-foreground">
                  Fonte: BMJ, 2019
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials; 