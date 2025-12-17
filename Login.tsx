import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Mail, Lock, User, ArrowLeft, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [userType, setUserType] = useState<'medico' | 'academico'>('medico');

  // Especialidades médicas
  const especialidades = [
    'Alergia e Imunologia',
    'Anestesiologia',
    'Angiologia',
    'Cancerologia',
    'Cardiologia',
    'Cirurgia Cardiovascular',
    'Cirurgia do Aparelho Digestivo',
    'Cirurgia Geral',
    'Cirurgia Pediátrica',
    'Cirurgia Plástica',
    'Cirurgia Vascular',
    'Clínica Médica',
    'Coloproctologia',
    'Dermatologia',
    'Endocrinologia e Metabologia',
    'Endoscopia',
    'Fisiatria',
    'Gastroenterologia',
    'Genética Médica',
    'Geriatria',
    'Ginecologia e Obstetrícia',
    'Hematologia e Hemoterapia',
    'Homeopatia',
    'Infectologia',
    'Mastologia',
    'Medicina de Família e Comunidade',
    'Medicina de Tráfego',
    'Medicina do Trabalho',
    'Medicina Esportiva',
    'Medicina Física e Reabilitação',
    'Medicina Intensiva',
    'Medicina Legal e Pericial',
    'Medicina Nuclear',
    'Medicina Preventiva e Social',
    'Medicina Tropical',
    'Nefrologia',
    'Neurocirurgia',
    'Neurologia',
    'Nutrologia',
    'Obstetrícia',
    'Oftalmologia',
    'Oncologia Clínica',
    'Oncologia Cirúrgica',
    'Ortopedia e Traumatologia',
    'Otorrinolaringologia',
    'Patologia',
    'Patologia Clínica',
    'Pediatria',
    'Pneumologia',
    'Psiquiatria',
    'Psiquiatria da Infância e Adolescência',
    'Radiologia e Diagnóstico por Imagem',
    'Radioterapia',
    'Reumatologia',
    'Terapia Intensiva',
    'Urologia',
    'Outra'
  ];

  // Períodos acadêmicos
  const periodos = [
    '1º Período',
    '2º Período',
    '3º Período',
    '4º Período',
    '5º Período',
    '6º Período',
    '7º Período',
    '8º Período',
    '9º Período',
    '10º Período',
    '11º Período',
    '12º Período'
  ];

  // Universidades brasileiras (principais)
  const universidades = [
    'Universidade de São Paulo (USP)',
    'Universidade Estadual de Campinas (UNICAMP)',
    'Universidade Federal de São Paulo (UNIFESP)',
    'Universidade Federal do Rio de Janeiro (UFRJ)',
    'Universidade Federal de Minas Gerais (UFMG)',
    'Universidade Federal do Rio Grande do Sul (UFRGS)',
    'Universidade Federal da Bahia (UFBA)',
    'Universidade Federal do Ceará (UFC)',
    'Universidade Federal de Pernambuco (UFPE)',
    'Universidade Federal do Paraná (UFPR)',
    'Pontifícia Universidade Católica do Rio de Janeiro (PUC-Rio)',
    'Pontifícia Universidade Católica de São Paulo (PUC-SP)',
    'Pontifícia Universidade Católica do Paraná (PUCPR)',
    'Pontifícia Universidade Católica de Minas Gerais (PUC Minas)',
    'Universidade Estadual Paulista (UNESP)',
    'Universidade Estadual do Rio de Janeiro (UERJ)',
    'Universidade Federal de Santa Catarina (UFSC)',
    'Universidade Federal de Goiás (UFG)',
    'Universidade Federal de Mato Grosso (UFMT)',
    'Universidade Federal de Mato Grosso do Sul (UFMS)',
    'Universidade Federal do Pará (UFPA)',
    'Universidade Federal do Amazonas (UFAM)',
    'Universidade Federal do Rio Grande do Norte (UFRN)',
    'Universidade Federal de Sergipe (UFS)',
    'Universidade Federal de Alagoas (UFAL)',
    'Universidade Federal do Piauí (UFPI)',
    'Universidade Federal do Maranhão (UFMA)',
    'Universidade Federal do Amapá (UNIFAP)',
    'Universidade Federal de Rondônia (UNIR)',
    'Universidade Federal de Roraima (UFRR)',
    'Universidade Federal do Acre (UFAC)',
    'Universidade Federal de Tocantins (UFT)',
    'Outra'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <div className="mb-6">
          <Link 
            to="/" 
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar ao site
          </Link>
        </div>

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-primary-foreground font-bold text-2xl">MP</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">MedPapers</h1>
          <p className="text-muted-foreground mt-2">Acesse sua conta ou crie uma nova</p>
        </div>

        <Card className="shadow-xl border-0 bg-background/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl">Bem-vindo</CardTitle>
            <CardDescription>
              Faça login ou crie uma nova conta para acessar a curadoria médica personalizada
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="login">Entrar</TabsTrigger>
                <TabsTrigger value="cadastro">Nova Conta</TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-login">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email-login"
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10"
                    />
                  </div>
                </div>


                
                <div className="space-y-2">
                  <Label htmlFor="password-login">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password-login"
                      type={showPassword ? "text" : "password"}
                      placeholder="Sua senha"
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded border-gray-300" />
                    <span className="text-muted-foreground">Lembrar de mim</span>
                  </label>
                  <a href="#" className="text-primary hover:underline">
                    Esqueceu a senha?
                  </a>
                </div>

                <Button className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  Entrar na Conta
                </Button>
              </TabsContent>

              {/* Cadastro Tab */}
              <TabsContent value="cadastro" className="space-y-4">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold">Criar Nova Conta</h3>
                  <p className="text-sm text-muted-foreground">
                    Escolha seu perfil e preencha as informações
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Nome Completo</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome completo"
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="celular">Número de Celular</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="celular"
                      type="tel"
                      placeholder="(11) 99999-9999"
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Tipo de Usuário */}
                <div className="space-y-2">
                  <Label>Tipo de Usuário</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setUserType('medico')}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        userType === 'medico'
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-medium">Médico</div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserType('academico')}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        userType === 'academico'
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="text-center">
                        <div className="font-medium">Acadêmico</div>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Campos específicos para Médicos */}
                {userType === 'medico' && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="crm">CRM</Label>
                      <Input
                        id="crm"
                        type="text"
                        placeholder="Ex: 12345-SP"
                        className="pl-3"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="especialidade">Especialidade</Label>
                      <select
                        id="especialidade"
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <option value="">Selecione uma especialidade</option>
                        {especialidades.map((especialidade) => (
                          <option key={especialidade} value={especialidade}>
                            {especialidade}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {/* Campos específicos para Acadêmicos */}
                {userType === 'academico' && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="periodo">Período</Label>
                      <select
                        id="periodo"
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <option value="">Selecione o período</option>
                        {periodos.map((periodo) => (
                          <option key={periodo} value={periodo}>
                            {periodo}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="universidade">Faculdade/Universidade</Label>
                      <select
                        id="universidade"
                        className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        <option value="">Selecione a instituição</option>
                        {universidades.map((universidade) => (
                          <option key={universidade} value={universidade}>
                            {universidade}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email-cadastro">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email-cadastro"
                      type="email"
                      placeholder="seu@email.com"
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password-cadastro">Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password-cadastro"
                      type={showPassword ? "text" : "password"}
                      placeholder="Crie uma senha forte"
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirmar Senha</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirme sua senha"
                      className="pl-10 pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="flex items-start space-x-2 text-sm">
                  <input type="checkbox" className="mt-1 rounded border-gray-300" />
                  <span className="text-muted-foreground">
                    Concordo com os{" "}
                    <a href="#" className="text-primary hover:underline">
                      Termos de Uso
                    </a>{" "}
                    e{" "}
                    <a href="#" className="text-primary hover:underline">
                      Política de Privacidade
                    </a>
                  </span>
                </div>

                <Button className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  Criar Conta
                </Button>
              </TabsContent>
            </Tabs>

            {/* Social Login */}
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Ou continue com
                  </span>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full">
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google
                </Button>
                <Button variant="outline" className="w-full">
                  <svg className="mr-2 h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                  Twitter
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login; 