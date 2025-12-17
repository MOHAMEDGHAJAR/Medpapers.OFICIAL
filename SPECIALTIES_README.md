# Bibliotecas de Especialidades Médicas

## Visão Geral

Este projeto agora inclui bibliotecas especializadas para cada área médica, permitindo que médicos e estudantes acessem conteúdo específico organizado por especialidade.

## Estrutura das Bibliotecas

### Páginas Criadas

1. **Cardiologia** (`/specialties/cardiologia`)
   - Artigos sobre doenças cardiovasculares
   - Diretrizes clínicas atualizadas
   - Filtros por categoria e ano

2. **Pediatria** (`/specialties/pediatria`)
   - Conteúdo específico para pediatria
   - Filtros por faixa etária
   - Artigos sobre desenvolvimento infantil

3. **Neurologia** (`/specialties/neurologia`)
   - Doenças do sistema nervoso
   - Filtros por subespecialidade
   - Pesquisas em neurociências

4. **Oncologia** (`/specialties/oncologia`)
   - Prevenção, diagnóstico e tratamento do câncer
   - Filtros por tipo de câncer e categoria
   - Artigos sobre imunoterapia e terapias-alvo

5. **Gastroenterologia** (`/specialties/gastroenterologia`)
   - Doenças do aparelho digestivo e hepatobiliares
   - Filtros por órgão e categoria
   - Conteúdo sobre endoscopia e doenças inflamatórias

6. **Infectologia** (`/specialties/infectologia`)
   - Doenças infecciosas e medicina tropical
   - Filtros por patógeno e categoria
   - Artigos sobre resistência antimicrobiana e COVID-19

7. **Endocrinologia** (`/specialties/endocrinologia`)
   - Distúrbios hormonais e metabólicos
   - Filtros por hormônio e categoria
   - Conteúdo sobre diabetes, tireoide e obesidade

8. **Índice de Especialidades** (`/specialties`)
   - Visão geral de todas as especialidades
   - Links para cada biblioteca
   - Estatísticas gerais

### Funcionalidades Comuns

- **Sistema de Busca**: Busca por título, autor ou conteúdo
- **Filtros**: Por categoria, ano, subespecialidade ou faixa etária
- **Cards de Artigos**: Exibem título, autores, resumo e métricas
- **Design Responsivo**: Funciona em desktop e mobile
- **Navegação Intuitiva**: Links diretos entre especialidades

## Como Usar

### Acesso às Bibliotecas

1. **Pela Página Principal**: Clique em "Bibliotecas" no header
2. **Pelos Cards de Especialidade**: Clique em "Acessar Biblioteca" em qualquer card
3. **URL Direta**: Digite `/specialties/[nome-especialidade]`

### Navegação

- **Header**: Link "Bibliotecas" leva ao índice geral
- **Cards**: Cada especialidade tem botão para sua biblioteca
- **Breadcrumbs**: Navegação entre especialidades

## Tecnologias Utilizadas

- **React Router**: Navegação entre páginas
- **Tailwind CSS**: Estilização responsiva
- **Shadcn UI**: Componentes de interface
- **Lucide React**: Ícones das especialidades
- **TypeScript**: Tipagem estática

## Estrutura de Arquivos

```
src/
├── pages/
│   └── specialties/
│       ├── index.tsx              # Índice geral
│       ├── Cardiologia.tsx        # Biblioteca de Cardiologia
│       ├── Pediatria.tsx          # Biblioteca de Pediatria
│       ├── Neurologia.tsx         # Biblioteca de Neurologia
│       ├── Oncologia.tsx          # Biblioteca de Oncologia
│       ├── Gastroenterologia.tsx  # Biblioteca de Gastroenterologia
│       ├── Infectologia.tsx       # Biblioteca de Infectologia
│       └── Endocrinologia.tsx     # Biblioteca de Endocrinologia
├── components/
│   └── MedicalAreas.tsx           # Cards com links para bibliotecas
└── App.tsx                        # Configuração de rotas
```

## Adicionando Novas Especialidades

### 1. Criar Página da Especialidade

```tsx
// src/pages/specialties/NovaEspecialidade.tsx
import { useState } from "react";
// ... imports necessários

const NovaEspecialidade = () => {
  // ... lógica da página
  return (
    <div className="min-h-screen bg-gradient-to-br from-[cor]-50 to-[cor]-100">
      {/* Header da Especialidade */}
      {/* Filtros e Busca */}
      {/* Lista de Artigos */}
    </div>
  );
};

export default NovaEspecialidade;
```

### 2. Adicionar Rota

```tsx
// src/App.tsx
import NovaEspecialidade from "./pages/specialties/NovaEspecialidade";

// Dentro de Routes
<Route path="/specialties/nova-especialidade" element={<NovaEspecialidade />} />
```

### 3. Atualizar Índice

```tsx
// src/pages/specialties/index.tsx
const specialties = [
  // ... especialidades existentes
  {
    id: "nova-especialidade",
    name: "Nova Especialidade",
    icon: IconComponent,
    description: "Descrição da especialidade",
    articleCount: 10,
    color: "text-[cor]-600",
    bgColor: "bg-[cor]-50",
    borderColor: "border-[cor]-200",
    link: "/specialties/nova-especialidade"
  }
];
```

### 4. Atualizar MedicalAreas

```tsx
// src/components/MedicalAreas.tsx
const medicalAreas = [
  // ... áreas existentes
  {
    title: "Nova Especialidade",
    icon: IconComponent,
    articleCount: 10,
    description: "Descrição da especialidade",
    color: "text-[cor]-600"
  }
];
```

## Personalização

### Cores e Temas

Cada especialidade pode ter:
- **Cores únicas**: Gradientes e esquemas de cores específicos
- **Ícones representativos**: Usando Lucide React
- **Layouts customizados**: Adaptados ao conteúdo da especialidade

### Filtros Específicos

- **Cardiologia**: Por categoria e ano
- **Pediatria**: Por faixa etária e categoria
- **Neurologia**: Por subespecialidade e categoria

### Conteúdo

- **Artigos científicos**: Com resumos e métricas
- **Diretrizes clínicas**: Atualizadas regularmente
- **Casos clínicos**: Exemplos práticos
- **Recursos educacionais**: Para estudantes e residentes

## Manutenção

### Atualizações de Conteúdo

- Adicionar novos artigos no array `articles`
- Atualizar contadores de artigos
- Manter filtros sincronizados com o conteúdo

### Performance

- Lazy loading para páginas de especialidades
- Otimização de imagens e ícones
- Cache de dados de artigos

## Próximos Passos

1. **Criar mais especialidades** seguindo o padrão estabelecido
2. **Implementar sistema de busca global** entre todas as especialidades
3. **Adicionar sistema de favoritos** para artigos
4. **Implementar notificações** de novos artigos
5. **Criar sistema de comentários** e discussões
6. **Adicionar métricas de uso** e analytics

## Suporte

Para dúvidas ou sugestões sobre as bibliotecas de especialidades, entre em contato com a equipe de desenvolvimento. 