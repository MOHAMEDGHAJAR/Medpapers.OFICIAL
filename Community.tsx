import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Users, Calendar, ExternalLink, Zap, MessageCircle } from "lucide-react";

const communityFeatures = [
  {
    icon: MessageSquare,
    title: "Debates Semanais",
    description: "Discussões estruturadas sobre casos clínicos e guidelines atuais",
    schedule: "Quartas, 20h"
  },
  {
    icon: Users,
    title: "Networking Médico",
    description: "Conecte-se com especialistas e residentes de todo o Brasil",
    members: "1.2k+ médicos"
  },
  {
    icon: Zap,
    title: "Casos em Tempo Real",
    description: "Compartilhe casos interessantes e receba insights da comunidade",
    activity: "24/7 ativo"
  }
];

const upcomingDebates = [
  {
    date: "31 Jan",
    topic: "Manejo da Sepse: O que mudou em 2024?",
    moderator: "Dr. João Silva - Intensivista",
    participants: 156
  },
  {
    date: "07 Fev", 
    topic: "Cardiologia Preventiva: Novas Evidências",
    moderator: "Dra. Maria Santos - Cardiologista",
    participants: 89
  }
];

const Community = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Comunidade Exclusiva</h2>
          <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Em breve</Badge>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            A comunidade estará disponível em breve. Enquanto isso, acompanhe as nossas atualizações.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Por que participar?</h3>
            {communityFeatures.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="text-primary" size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                      <p className="text-muted-foreground mb-3">{feature.description}</p>
                      <div className="flex gap-2">
                        {feature.schedule && (
                          <Badge variant="outline" className="text-xs">
                            <Calendar size={10} className="mr-1" />
                            {feature.schedule}
                          </Badge>
                        )}
                        {feature.members && (
                          <Badge variant="outline" className="text-xs">
                            <Users size={10} className="mr-1" />
                            {feature.members}
                          </Badge>
                        )}
                        {feature.activity && (
                          <Badge variant="outline" className="text-xs">
                            <Zap size={10} className="mr-1" />
                            {feature.activity}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground mb-6">Próximos Debates</h3>
            {upcomingDebates.map((debate, index) => (
              <Card key={index} className="border-l-4 border-l-primary">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge className="mb-2 bg-primary/10 text-primary hover:bg-primary/20">
                        {debate.date}
                      </Badge>
                      <CardTitle className="text-lg leading-tight">{debate.topic}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    <strong>Moderador:</strong> {debate.moderator}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                      <Users size={14} />
                      {debate.participants} interessados
                    </span>
                    <Button size="sm" variant="outline" disabled>
                      Em breve
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <MessageCircle size={24} />
                  Grupo WhatsApp
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2 text-sm text-green-700">
                  <li>• Discussões dos artigos da semana</li>
                  <li>• Envio de dúvidas e sugestões</li>
                  <li>• Enquetes e debates rápidos</li>
                  <li>• Networking 24/7</li>
                </ul>
                <Button className="w-full bg-green-600 hover:bg-green-700" disabled>
                  <MessageCircle size={16} className="mr-2" />
                  Em breve
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="text-center">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">
                Pronto para participar?
              </h3>
              <p className="text-muted-foreground mb-6">
                Faça parte de uma comunidade que valoriza o conhecimento compartilhado e o crescimento profissional.
              </p>
              <div className="flex gap-4 justify-center">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent" disabled>
                  <MessageSquare size={16} className="mr-2" />
                  Em breve
                </Button>
                <Button size="lg" variant="outline" disabled>
                  <ExternalLink size={16} className="mr-2" />
                  Em breve
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Community;