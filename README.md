<div align="center">

<img src="./public/Logo.png" alt="ChainLinks" width="140" />

# ChainLinks

**Plataforma multiusuário para criar páginas de links personalizadas com editor visual e pré-visualização em tempo real.**

<img src="https://skillicons.dev/icons?i=ts,nextjs,react,tailwind,postgres,prisma,supabase,vercel&theme=dark" alt="TypeScript, Next.js, React, Tailwind CSS, PostgreSQL, Prisma, Supabase e Vercel" />

</div>

## Sobre o projeto

O ChainLinks transforma uma página de links em uma experiência personalizável. Cada usuário cria uma conta, escolhe um nome exclusivo e publica sua própria página em `/{username}`.

O painel reúne gerenciamento de conteúdo, identidade visual e pré-visualização responsiva. As alterações são aplicadas no mesmo componente usado pela página pública, reduzindo diferenças entre o que aparece no editor e o que o visitante visualiza.

## Funcionalidades

- Cadastro e login por e-mail e senha com Supabase Auth
- Autenticação com Google configurada pelo Supabase
- Página pública exclusiva para cada usuário
- Criação, edição, ativação, exclusão e ordenação de links
- Cadastro e ordenação de redes sociais
- Biblioteca de ícones e suporte a ícones personalizados
- Personalização de foto, nome, biografia e favicon
- Fundo com cor, gradiente ou imagem
- Controles de tipografia, botões, sombras e efeitos de hover
- Galeria de templates de aparência
- Pré-visualização ao vivo para desktop e dispositivos móveis
- Controle de publicação, compartilhamento e QR Code
- Tema claro ou escuro no painel administrativo

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Aplicação | Next.js 16, React 19 e TypeScript |
| Interface | Material UI 7, Emotion, Manrope Variable, Tailwind CSS 4, CSS Modules, `react-colorful` e Simple Icons |
| Autenticação | Supabase Auth e `@supabase/ssr` |
| Dados | PostgreSQL, Prisma ORM e Zod |
| Interação | dnd-kit para ordenação por arrastar e soltar |
| Deploy recomendado | Vercel e PostgreSQL gerenciado |

## Arquitetura

```text
src/
├── app/
│   ├── (auth)/              # Login e cadastro
│   ├── [username]/          # Página pública de cada usuário
│   ├── admin/               # Editor protegido por sessão
│   └── api/                 # Página, links, redes sociais e disponibilidade
├── components/
│   ├── PublicLinkPage.tsx   # Renderização pública e preview
│   └── admin/               # Abas e controles do editor
├── lib/                     # Prisma, validações, tipos e templates
└── utils/supabase/          # Clientes Supabase para servidor e navegador

prisma/schema.prisma         # Page, LinkItem e SocialIcon
```

O Supabase gerencia a identidade dos usuários. O PostgreSQL da aplicação armazena as páginas, os links e as configurações visuais; o UUID do Supabase conecta cada conta à sua página.

## Como executar

### Requisitos

- Node.js 20.9 ou superior
- npm
- Banco PostgreSQL
- Projeto no Supabase

### Instalação

```bash
git clone https://github.com/einelucas/chainlinks.git
cd chainlinks
npm install
```

Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Configure as variáveis:

```env
DATABASE_URL="postgresql://usuario:senha@host:5432/chainlinks"
NEXT_PUBLIC_SUPABASE_URL="https://seu-projeto.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sua-chave-publica"
```

Crie as tabelas e inicie o projeto:

```bash
npm run db:push
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). O painel fica em `/admin` e a página publicada em `/{username}`.

## Scripts

| Comando | Função |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o Prisma Client e o build de produção |
| `npm start` | Inicia o build de produção |
| `npm run lint` | Executa o ESLint |
| `npm run db:push` | Sincroniza o schema com o banco |
| `npm run db:studio` | Abre o Prisma Studio |

## Autenticação com Google

Ative o provedor Google em **Supabase → Authentication → Providers**. No Google Cloud Console, autorize a URL de callback exibida pelo Supabase:

```text
https://SEU-PROJETO.supabase.co/auth/v1/callback
```

## Armazenamento de imagens

No MVP, foto de perfil, fundo e ícones personalizados podem ser armazenados como `base64` no banco. Essa abordagem simplifica o desenvolvimento, mas não é indicada para grande volume de usuários. Para escalar, o próximo passo é enviar os arquivos para Vercel Blob, Cloudinary ou outro armazenamento e persistir apenas a URL.

## Próximas evoluções

- Métricas de visualização e cliques
- Planos com limites de recursos
- Domínios personalizados
- Armazenamento externo de imagens
- Internacionalização
- Testes automatizados dos principais fluxos

## Design system

A interface do produto usa Manrope Variable (Fontsource, hospedada no próprio build), Material UI e o tema central `src/components/ui/theme.ts`. O painel acompanha o cookie de tema existente. O CSS de layout e das páginas personalizáveis permanece onde necessário; a fonte configurável das páginas públicas não foi alterada. O editor usa os componentes MUI compartilhados em `src/components/ui`, e a landing page usa componentes em `src/components/landing`.

### Validação de interface

Após `npm run build`, execute `npx playwright install chromium` e `npm run test:smoke`. Os testes verificam a landing page e autenticação em desktop e mobile, incluindo Manrope, navegação, FAQ e overflow. O GitHub Actions executa instalação reproduzível, lint, build e esses testes sem credenciais reais de produção.
