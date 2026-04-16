# 💈 Barbearia Nobre

Landing page moderna e responsiva de uma barbearia com estética vintage, desenvolvida como projeto de portfólio. O projeto foi construído do zero com foco em boas práticas de desenvolvimento front-end, design mobile-first e componentização com React.

🔗 **[Ver projeto ao vivo](#)** · 🎨 **[Protótipo no Figma](https://www.figma.com/design/a3s17aV2i4bAV01zsPlJbL)**

---

## 📸 Preview

> _Screenshots serão adicionadas após o deploy_

---

## 🎯 Sobre o Projeto

A **Barbearia Nobre** é uma landing page fictícia criada com o objetivo de praticar e demonstrar habilidades em desenvolvimento front-end moderno. O design foi pensado para transmitir sofisticação e tradição, usando uma paleta de cores escuras com detalhes em dourado.

O projeto foi planejado no **Figma** antes de ser codado — simulando um fluxo real de trabalho onde o desenvolvedor recebe um design e o implementa com fidelidade.

### O que a página tem

- **Navbar** responsiva com menu hambúrguer animado no mobile
- **Hero** com animação de entrada em cascata usando `useEffect`
- **Stats** com números da barbearia em grid responsivo
- **Serviços** com cards e dados gerenciados por array
- **Galeria** com grid assimétrico de fotos
- **Formulário de contato** com agendamento
- **Footer** com informações e redes sociais

---

## 🚀 Tecnologias

| Tecnologia | Uso |
|---|---|
| [Next.js 15](https://nextjs.org/) | Framework React com App Router |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [Tailwind CSS v4](https://tailwindcss.com/) | Estilização utility-first |
| [Figma](https://figma.com/) | Prototipação do design |

---

## 🧠 Conceitos praticados

Este projeto foi desenvolvido com foco em aprendizado progressivo. Cada componente introduziu um conceito novo:

- **Componentização** — cada seção da página é um componente independente com responsabilidade única
- **TypeScript** — interfaces para tipagem de props e dados, tornando o código mais seguro e legível
- **`useState`** — controle do menu hambúrguer e campos do formulário
- **`useEffect`** — animação de entrada no Hero com limpeza de timer (cleanup function)
- **Mobile-first** — layout construído primeiro para mobile, adaptado para desktop com prefixos `md:` e `lg:`
- **Separação de dados** — conteúdos como serviços e depoimentos vivem em `data/content.ts`, separados do visual
- **`next/image`** — otimização automática de imagens com lazy loading e formato WebP

---

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx        # Fonte global, metadata e estrutura raiz
│   ├── page.tsx          # Página principal — importa e organiza as seções
│   └── globals.css       # Estilos globais e tokens de cor (Tailwind v4)
├── components/
│   ├── Navbar.tsx        # Barra de navegação com menu mobile
│   ├── Hero.tsx          # Seção principal com animação de entrada
│   ├── Stats.tsx         # Números da barbearia
│   ├── Services.tsx      # Cards de serviços
│   ├── Gallery.tsx       # Grid de fotos
│   ├── Testimonials.tsx  # Depoimentos de clientes
│   ├── Contact.tsx       # Formulário de agendamento
│   └── Footer.tsx        # Rodapé
├── types/
│   └── index.ts          # Interfaces TypeScript do projeto
└── data/
    └── content.ts        # Dados dos serviços, stats e depoimentos
```

---

## 🎨 Design

O design foi criado no Figma com dois frames: **mobile (375px)** e **desktop (1440px)**, antes de qualquer linha de código ser escrita. A paleta de cores foi definida como tokens customizados no Tailwind:

| Token | Cor | Uso |
|---|---|---|
| `ouro` | `#c9a84c` | Destaques, títulos, botão primário |
| `carvao` | `#1a1008` | Fundo principal |
| `carvao-escuro` | `#110a04` | Fundo de seções alternadas |
| `creme` | `#f5f0e8` | Textos principais |
| `muted` | `#a89070` | Textos secundários e descrições |

---

## 💻 Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/PabloJDev/barbearia-nobre.git

# Entre na pasta
cd barbearia-nobre

# Instale as dependências
npm install

# Rode o servidor de desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no navegador.

---

## 📌 Status

🚧 **Em desenvolvimento** — componentes sendo adicionados progressivamente.

- [x] Setup do projeto (Next.js + TypeScript + Tailwind v4)
- [x] Protótipo no Figma (mobile + desktop)
- [x] Navbar com menu hambúrguer
- [x] Hero com animação de entrada
- [x] Stats
- [ ] Services
- [ ] Gallery
- [ ] Testimonials
- [ ] Contact
- [ ] Footer
- [ ] Deploy na Vercel

---

## 👨‍💻 Autor

Desenvolvido por **Pablo Santos**, estudante de Análise e Desenvolvimento de Sistemas (ADS) na Uninassau — Recife, PE.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-pablo--jorge07-blue?style=flat&logo=linkedin)](https://linkedin.com/in/pablo-jorge07)
[![GitHub](https://img.shields.io/badge/GitHub-PabloJDev-gray?style=flat&logo=github)](https://github.com/PabloJDev)
