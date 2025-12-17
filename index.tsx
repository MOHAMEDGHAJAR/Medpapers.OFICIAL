import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Baby, Brain, Cancer, Stomach, Virus, Activity } from 'lucide-react';

const SpecialtiesIndex = () => {
  const specialties = [
    {
      name: 'Cardiologia',
      path: '/specialties/cardiologia',
      description: 'Doenças cardiovasculares e sistema circulatório',
      icon: Heart,
      color: 'text-red-600'
    },
    {
      name: 'Pediatria',
      path: '/specialties/pediatria',
      description: 'Saúde infantil e desenvolvimento pediátrico',
      icon: Baby,
      color: 'text-blue-600'
    },
    {
      name: 'Neurologia',
      path: '/specialties/neurologia',
      description: 'Doenças do sistema nervoso e neurociências',
      icon: Brain,
      color: 'text-purple-600'
    },
    {
      name: 'Oncologia',
      path: '/specialties/oncologia',
      description: 'Prevenção, diagnóstico e tratamento do câncer',
      icon: Cancer,
      color: 'text-green-600'
    },
    {
      name: 'Gastroenterologia',
      path: '/specialties/gastroenterologia',
      description: 'Doenças do aparelho digestivo e hepatobiliares',
      icon: Stomach,
      color: 'text-orange-600'
    },
    {
      name: 'Infectologia',
      path: '/specialties/infectologia',
      description: 'Doenças infecciosas e medicina tropical',
      icon: Virus,
      color: 'text-yellow-600'
    },
    {
      name: 'Endocrinologia',
      path: '/specialties/endocrinologia',
      description: 'Distúrbios hormonais e metabólicos',
      icon: Activity,
      color: 'text-pink-600'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Bibliotecas de Especialidades Médicas
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Acesse conteúdo especializado organizado por área médica. 
          Cada biblioteca contém artigos, diretrizes e pesquisas relevantes para sua especialidade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialties.map((specialty) => {
          const IconComponent = specialty.icon;
          return (
            <Link key={specialty.path} to={specialty.path}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-200 cursor-pointer border-2 hover:border-blue-300">
                <CardHeader className="text-center">
                  <div className="flex justify-center mb-4">
                    <IconComponent className={`w-12 h-12 ${specialty.color}`} />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    {specialty.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 text-center">
                    {specialty.description}
                  </CardDescription>
                  <div className="mt-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      Acessar Biblioteca
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-16 text-center">
        <div className="bg-gray-50 rounded-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Sobre as Bibliotecas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nossas bibliotecas especializadas oferecem acesso a artigos científicos, 
            diretrizes clínicas e pesquisas atualizadas, organizadas por especialidade médica. 
            Cada biblioteca é curada por especialistas da área para garantir relevância e qualidade.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SpecialtiesIndex; 