# A gente combina: API de Calendário para Reuniões em Grupo (Frontend)

Frontend desenvolvido em Next.js 16 para gerenciamento de disponibilidade em eventos e reuniões em grupo.

A aplicação permite criar eventos, compartilhar links e coletar disponibilidade dos participantes de forma simples e intuitiva.

## Live Demo

https://a-gente-combina.vercel.app/

---

## ✨ Features

* Criação de eventos
* Compartilhamento via link
* Seleção de disponibilidade por participante
* Visualização consolidada de resultados
* Interface responsiva
* Navegação com App Router
* Gerenciamento de estado assíncrono com React Query
* Estrutura modular baseada em features

---

## 🛠️ Tecnologias

* Next.js 16
* React 19
* TypeScript
* React Query
* Tailwind CSS v4
* ESLint

---

## 📦 Arquitetura

O projeto utiliza:

* App Router do Next.js
* Estrutura feature-based
* Componentização reutilizável
* API layer centralizada
* TypeScript strict mode
* Organização modular por domínio

Estrutura principal:

```text
src/
 ├── app/
 ├── components/
 ├── features/
 └── lib/
```

---

# 🚀 Como executar

## Pré-requisitos

* Node.js 20+
* npm 11+

---

# 📥 Instalação

Clone o projeto:

```bash
git clone https://github.com/stephankamus/calendar-group-meeting-front-portfolio.git
cd calendar-group-meeting-front-portfolio
```

Instale as dependências:

```bash
npm install
```

---

# 🔧 Variáveis de ambiente

Crie um arquivo `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

---

# ▶️ Executando em desenvolvimento

```bash
npm run dev
```

Aplicação disponível em:

```text
http://localhost:3000
```

---

# 🏗️ Build de produção

```bash
npm run build
npm start
```

---

# 🧹 Qualidade de código

Executar lint:

```bash
npm run lint
```

Corrigir automaticamente:

```bash
npm run lint:fix
```

Verificar vulnerabilidades:

```bash
npm run audit
```

---

# 📁 Estrutura do Projeto

```text
src/
 ├── app/
 │   ├── create/
 │   └── event/
 │
 ├── components/
 │   └── ui/
 │
 ├── features/
 │   ├── create/
 │   └── event/
 │
 └── lib/
     ├── api/
     └── storage/
```

---

# 🔗 Integração com API

O frontend consome a API REST desenvolvida em ASP.NET Core 8.

Configure a URL da API via:

```env
NEXT_PUBLIC_API_BASE_URL=
```

---

# 📄 Licença

Este projeto está licenciado sob a MIT License.