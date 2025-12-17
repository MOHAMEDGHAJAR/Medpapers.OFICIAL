import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Activity, TrendingUp, Users } from 'lucide-react';

const Oncologia = () => {
  const articles = [
    {
      id: 1,
      title: "Imunoterapia no Tratamento do Câncer",
      authors: "Dr. Silva et al.",
      year: 2024,
      category: "Pesquisa",
      abstract: "Novos protocolos de imunoterapia para diferentes tipos de neoplasias."
    },
    {
      id: 2,
      title: "Rastreamento do Câncer de Mama",
      authors: "Dra. Costa et al.",
      year: 2024,
      category: "Diretrizes",
      abstract: "Atualizações nas recomendações de mamografia e exames preventivos."
    },
    {
      id: 3,
      title: "Terapias-Alvo em Oncologia",
      authors: "Dr. Oliveira et al.",
      year: 2023,
      category: "Revisão",
      abstract: "Medicamentos específicos para alterações moleculares do câncer."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <AlertTriangle className="w-16 h-16 text-green-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Biblioteca de Oncologia
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Artigos científicos, diretrizes clínicas e pesquisas em oncologia
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <Activity className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <CardTitle className="text-lg">Artigos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">200+</p>
            <p className="text-sm text-gray-600">Publicações científicas</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <CardTitle className="text-lg">Atualizações</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">Mensal</p>
            <p className="text-sm text-gray-600">Conteúdo atualizado</p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <CardTitle className="text-lg">Especialistas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">35+</p>
            <p className="text-sm text-gray-600">Médicos colaboradores</p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Artigos Recentes</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {articles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg text-gray-900">{article.title}</CardTitle>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                    {article.category}
                  </span>
                </div>
                <CardDescription className="text-sm text-gray-600">
                  {article.authors} • {article.year}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{article.abstract}</p>
                <div className="mt-4">
                  <button className="text-green-600 hover:text-green-800 text-sm font-medium">
                    Ler Artigo →
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Áreas de Foco
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <span className="px-3 py-2 bg-white rounded-lg shadow-sm">Mama</span>
          <span className="px-3 py-2 bg-white rounded-lg shadow-sm">Pulmão</span>
          <span className="px-3 py-2 bg-white rounded-lg shadow-sm">Próstata</span>
          <span className="px-3 py-2 bg-white rounded-lg shadow-sm">Colon</span>
        </div>
      </div>
    </div>
  );
};

export default Oncologia; 