// Imagens originais não estão presentes em src/assets/supporters.
// Usamos placeholders públicos para evitar quebra de build.

const Supporters = () => {
  const supporters = [
    {
      name: "Unimed Curitiba",
      logo: "/placeholder.svg",
    },
    {
      name: "Munia",
      logo: "/placeholder.svg",
    },
    {
      name: "Com-Pr",
      logo: "/placeholder.svg",
    },
    {
      name: "Unicred",
      logo: "/placeholder.svg",
    },
    {
      name: "CETAC",
      logo: "/placeholder.svg",
    },
    {
      name: "Unimed Florianópolis",
      logo: "/placeholder.svg",
    },
  ];

  return (
    <section className="py-16 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Nossos Apoiadores
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Organizações que confiam em nosso trabalho e apoiam nossa missão de 
            democratizar o acesso ao conhecimento médico científico.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {supporters.map((supporter, index) => (
            <div 
              key={index}
              className="flex items-center justify-center p-6 bg-card rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              <img
                src={supporter.logo}
                alt={`Logo ${supporter.name}`}
                className="max-h-16 w-auto object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Supporters;