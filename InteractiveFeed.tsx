import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { 
  Search, 
  Filter, 
  Heart, 
  Bookmark, 
  Share2, 
  BookOpen, 
  Clock, 
  TrendingUp,
  SortAsc
} from "lucide-react";

const InteractiveFeed = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("date");
  const [likedArticles, setLikedArticles] = useState<Set<number>>(new Set());
  const [bookmarkedArticles, setBookmarkedArticles] = useState<Set<number>>(new Set());
  const [filteredArticles, setFilteredArticles] = useState<any[]>([]);
  const { toast } = useToast();

  const popularTags = [
    "Cardiologia", "Neurologia", "Oncologia", "Pediatria", "Cirurgia",
    "COVID-19", "Diabetes", "Hipertensão", "Câncer", "Vacinas"
  ];

  const articles = [
    {
      id: 1,
      title: "Novos protocolos para tratamento de COVID-19 em pacientes críticos",
      excerpt: "Estudo multicêntrico revela protocolos eficazes para redução da mortalidade em UTI...",
      specialty: "Infectologia",
      tags: ["COVID-19", "UTI", "Protocolos"],
      date: "15 Jan 2025",
      readTime: "8 min",
      likes: 127,
      trending: true
    },
    {
      id: 2,
      title: "Avancos na cirurgia robótica para procedimentos cardíacos",
      excerpt: "Técnicas inovadoras de cirurgia robótica mostram resultados superiores em...",
      specialty: "Cirurgia Cardíaca",
      tags: ["Cirurgia Robótica", "Cardiologia", "Inovação"],
      date: "12 Jan 2025",
      readTime: "12 min",
      likes: 89,
      trending: false
    },
    {
      id: 3,
      title: "Terapia genética para tratamento de doenças raras",
      excerpt: "Pesquisadores desenvolvem nova abordagem terapêutica para síndromes genéticas...",
      specialty: "Genética Médica",
      tags: ["Terapia Genética", "Doenças Raras", "Pesquisa"],
      date: "10 Jan 2025",
      readTime: "15 min",
      likes: 156,
      trending: true
    }
  ];

  const handleSearch = (value: string) => {
    setSearchTerm(value);
  };

  const handleTagClick = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const filterArticles = (search: string, tags: string[]) => {
    let filtered = articles.filter(article => {
      const matchesSearch = article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(search.toLowerCase()) ||
                           article.specialty.toLowerCase().includes(search.toLowerCase());
      
      const matchesTags = tags.length === 0 || 
                         tags.some(tag => article.tags.some(articleTag => 
                           articleTag.toLowerCase().includes(tag.toLowerCase())
                         ));
      
      return matchesSearch && matchesTags;
    });

    // Sorting
      switch (sortBy) {
      case "date":
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        break;
        case "likes":
        filtered.sort((a, b) => b.likes - a.likes);
        break;
        case "trending":
        filtered.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
        break;
        case "readTime":
        filtered.sort((a, b) => parseInt(a.readTime) - parseInt(b.readTime));
        break;
      }

    setFilteredArticles(filtered);
  };

  const handleLike = (articleId: number) => {
    const newLikedArticles = new Set(likedArticles);
    if (newLikedArticles.has(articleId)) {
      newLikedArticles.delete(articleId);
      toast({
        title: "Curtida removida",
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

  const handleBookmark = (articleId: number) => {
    const newBookmarkedArticles = new Set(bookmarkedArticles);
    if (newBookmarkedArticles.has(articleId)) {
      newBookmarkedArticles.delete(articleId);
      toast({
        title: "Bookmark removido",
        description: "Artigo removido da lista de leitura",
      });
    } else {
      newBookmarkedArticles.add(articleId);
      toast({
        title: "Salvo para ler depois!",
        description: "Artigo adicionado à sua lista de leitura",
      });
    }
    setBookmarkedArticles(newBookmarkedArticles);
  };

  const handleShare = (article: any) => {
    if (navigator.share) {
      navigator.share({
        title: article.title,
        text: article.excerpt,
        url: `https://medpapers.com/article/${article.id}`
      });
    } else {
    navigator.clipboard.writeText(`${article.title} - medpapers`);
    toast({
      title: "Link copiado!",
      description: "Compartilhe este artigo com seus colegas",
    });
    }
  };

  useEffect(() => {
    filterArticles(searchTerm, selectedTags);
  }, [sortBy, searchTerm, selectedTags]);

  return (
    <section className="pt-8 pb-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Feed Interativo
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Busque artigos específicos usando tags inteligentes. 
            Combine especialidades, temas e instituições para encontrar exatamente o que precisa.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              placeholder="Buscar por título, conteúdo ou tags... Ex: 'COVID + Cardiologia'"
              className="pl-10 pr-4 py-3 text-lg"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter size={16} className="text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">Tags populares:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {popularTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedTags.includes(tag) 
                      ? "bg-primary text-primary-foreground" 
                      : "hover:bg-primary/10"
                  }`}
                  onClick={() => handleTagClick(tag)}
                >
                  {tag}
                  {selectedTags.includes(tag) && " ✓"}
                </Badge>
              ))}
            </div>
            {selectedTags.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedTags([]);
                  filterArticles(searchTerm, []);
                }}
                className="mt-2"
              >
                Limpar filtros
              </Button>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
            <p className="text-muted-foreground">
              {filteredArticles.length} artigo{filteredArticles.length !== 1 ? 's' : ''} encontrado{filteredArticles.length !== 1 ? 's' : ''}
              {selectedTags.length > 0 && (
                <span className="ml-2">
                  para: {selectedTags.join(" + ")}
                </span>
              )}
            </p>
            <div className="flex items-center gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SortAsc className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="date">Mais recentes</SelectItem>
                        <SelectItem value="likes">Mais curtidos</SelectItem>
                        <SelectItem value="trending">Em alta</SelectItem>
                        <SelectItem value="readTime">Leitura rápida</SelectItem>
                      </SelectContent>
                    </Select>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Ordenar artigos por...</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>

          <div className="space-y-6">
            {filteredArticles.map((article) => (
              <Card key={article.id} className="hover:shadow-lg transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant="secondary">{article.specialty}</Badge>
                        {article.trending && (
                          <Badge className="bg-red-100 text-red-700 hover:bg-red-200">
                            <TrendingUp size={10} className="mr-1" />
                            Trending
                          </Badge>
                        )}
                        <div className="flex items-center gap-4 text-sm text-muted-foreground ml-auto">
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {article.readTime}
                          </span>
                          <span>{article.date}</span>
                        </div>
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors mb-2">
                        {article.title}
                      </CardTitle>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {article.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className={`text-xs cursor-pointer ${
                            selectedTags.includes(tag) ? "bg-primary/10 border-primary" : ""
                          }`}
                          onClick={() => handleTagClick(tag)}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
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
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{likedArticles.has(article.id) ? 'Remover curtida' : 'Curtir artigo'}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleBookmark(article.id)}
                              className={`p-2 ${bookmarkedArticles.has(article.id) ? 'text-primary' : 'text-muted-foreground'}`}
                            >
                              <Bookmark 
                                className={`w-4 h-4 ${bookmarkedArticles.has(article.id) ? 'fill-current' : ''}`} 
                              />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{bookmarkedArticles.has(article.id) ? 'Remover bookmark' : 'Salvar para ler depois'}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleShare(article)}
                              className="p-2 text-muted-foreground hover:text-primary"
                            >
                              <Share2 className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Compartilhar artigo</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>

                      <Button size="sm" className="bg-gradient-to-r from-primary to-accent">
                        <BookOpen size={14} className="mr-2" />
                        Ler Artigo
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <Search size={48} className="mx-auto text-muted-foreground mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Nenhum artigo encontrado
                </h3>
                <p className="text-muted-foreground">
                  Tente ajustar sua busca ou remover alguns filtros
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};

export default InteractiveFeed;