# EventSync - Frontend
O EventSync Frontend é a interface web para a plataforma de gestão de eventos EventSync. Desenvolvido como uma aplicação moderna, oferece uma experiência fluida para organizadores gerirem os seus eventos e para participantes inscreverem-se e interagirem.

## Tecnologias Utilizadas
* Framework: React 19
* Build Tool: Vite
* Linguagem: TypeScript
* Estilização: Tailwind CSS
* Roteamento: React Router DOM
* Formulários: React Hook Form
* Requisições HTTP: Axios
* QR Code: React QR Code

## Arquitetura do Projeto
```bash
src/
├── api/             # Configuração do Axios e endpoints (auth, events, users, etc.)
├── assets/          # Imagens e recursos estáticos
├── components/      # Componentes Reutilizáveis
│   ├── auth/        # Formulários de Login/Registo e Rotas Privadas
│   ├── dashboard/   # Widgets do painel principal
│   ├── events/      # Componentes de listagem e formulários de eventos
│   ├── profile/     # Componentes de edição de perfil
│   └── registrations/ # Tabelas de inscritos e modal de Cartão Virtual
├── context/         # Context API (AuthContext para gestão de sessão)
├── pages/           # Páginas da aplicação (Login, Dashboard, EventDetails, etc.)
├── types/           # Definições de tipos TypeScript (Interfaces)
└── App.tsx          # Configuração principal das rotas
```

## Uso de Inteligência Artificial
Foram utilizadas as ferramentas Google Gemini e V0 para auxiliar na estruturação, criação de componentes e estilização do projeto.
