import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { BookOpen, Eye, Heart, Share2, Clock, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const featuredArticles = [
  {
    id: 1,
    title: "Inteligência Artificial na Radiologia: Revolução ou Hype?",
    excerpt: "Como a IA está transformando o diagnóstico por imagem e impactando o futuro da radiologia médica.",
    category: "Tecnologia Médica",
    readTime: "12 min",
    views: 2847,
    likes: 234,
    trending: true,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=200&fit=crop"
  },
  {
    id: 2,
    title: "COVID-19: Manifestações Tardias e Long COVID",
    excerpt: "Estudo longitudinal das sequelas persistentes em pacientes pós-COVID com análise de 5.000 casos.",
    category: "Epidemiologia",
    readTime: "15 min",
    views: 3921,
    likes: 187,
    trending: true,
    image: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Terapia Gênica em Cardiologia: Avanços 2024",
    excerpt: "Novos tratamentos baseados em terapia gênica para insuficiência cardíaca e cardiomiopatias.",
    category: "Cardiologia",
    readTime: "18 min",
    views: 1653,
    likes: 145,
    trending: false,
    image: "https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=400&h=200&fit=crop"
  },
  {
    id: 4,
    title: "Microbioma Intestinal e Neurologia",
    excerpt: "A conexão intestino-cérebro: como a microbiota influencia doenças neurodegenerativas.",
    category: "Neurologia",
    readTime: "14 min",
    views: 2156,
    likes: 198,
    trending: true,
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=200&fit=crop"
  }
];

const FeaturedCarousel = () => {
  const [likedArticles, setLikedArticles] = useState<Set<number>>(new Set());
  const { toast } = useToast();

  const handleLike = (articleId: number) => {
    const newLikedArticles = new Set(likedArticles);
    if (likedArticles.has(articleId)) {
      newLikedArticles.delete(articleId);
      toast({
        title: "Like removido",
        description: "Artigo removido dos favoritos",
      });
    } else {
      newLikedArticles.add(articleId);
      toast({
        title: "Artigo curtido!",
        description: "Adicionado aos seus favoritos",
      });
    }
    setLikedArticles(newLikedArticles);
  };

  const handleShare = (article: any) => {
    navigator.clipboard.writeText(`${article.title} - medpapers`);
    toast({
      title: "Link copiado!",
      description: "Compartilhe este artigo com seus colegas",
    });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-gradient-to-r from-primary to-accent text-white">
            <TrendingUp className="w-3 h-3 mr-1" />
            Em Destaque
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Artigos Mais Lidos da Semana
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conteúdo de alta qualidade selecionado pela nossa equipe editorial
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {featuredArticles.map((article) => (
              <CarouselItem key={article.id} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="group h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 flex gap-2">
                      <Badge variant="secondary" className="bg-white/90 text-black">
                        {article.category}
                      </Badge>
                      {article.trending && (
                        <Badge className="bg-red-500 text-white">
                          <TrendingUp className="w-3 h-3 mr-1" />
                          Hot
                        </Badge>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-3 text-white">
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {article.readTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {article.views.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {article.title}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(article.id)}
                          className={`p-2 ${likedArticles.has(article.id) ? 'text-red-500' : 'text-muted-foreground'}`}
                        >
                          <Heart 
                            className={`w-4 h-4 ${likedArticles.has(article.id) ? 'fill-current' : ''}`} 
                          />
                          <span className="ml-1 text-xs">
                            {article.likes + (likedArticles.has(article.id) ? 1 : 0)}
                          </span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleShare(article)}
                          className="p-2 text-muted-foreground hover:text-primary"
                        >
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                      
                      <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                        <BookOpen className="w-3 h-3 mr-1" />
                        Ler
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Ver Todos os Artigos em Destaque
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCarousel;