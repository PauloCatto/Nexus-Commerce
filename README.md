# 🪐 Nexus Commerce — Arquitetura E-Commerce de Alta Performance

[![Angular](https://img.shields.io/badge/Angular-21.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Firebase](https://img.shields.io/badge/Firebase-12.11-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-4.0-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

**Demo ao Vivo:** [https://nexus-commerce-beta.vercel.app/](https://nexus-commerce-beta.vercel.app/)

O **Nexus Commerce** é uma plataforma e-commerce moderna desenvolvida em **Angular 21** focada em alta performance, previsibilidade de estado, resiliência assíncrona e uma experiência de usuário (UX/UI) de padrão enterprise.

---

## ✨ Funcionalidades da Aplicação

### 🛒 E-Commerce & Fluxo do Usuário
* **Catálogo Completo & Filtragem Avançada:** Navegação por categorias (Tecnologia, Wearables, Áudio, Casa Inteligente), filtragem dinâmica em tempo real e listagem dos mais vendidos (*Bestsellers*).
* **Busca Global em Tempo Real:** Barra de pesquisa global com atualizações instantâneas de sugestões via `SearchService`.
* **Carrinho de Compras & Lista de Desejos (Wishlist):**
  * Adição/remoção de itens com atualização em tempo real.
  * Cálculo dinâmico de subtotal, frete, taxa e descontos.
  * Persistência e sincronização de dados por usuário no **Cloud Firestore**.
* **Página de Detalhes do Produto:** Especificações técnicas detalhadas, galeria visual, cálculo de desconto e avaliações/reviews de clientes.
* **Autenticação & Segurança:**
  * Login e Cadastro por E-mail/Senha com validação declarativa.
  * Autenticação Social com **Google OAuth 2.0**.
  * Proteção de rotas com **Functional Route Guards** (`authGuard`).
  * Tratamento amigável de erros do Firebase (ex: credenciais inválidas).
* **Perfil do Usuário:** Painel para atualização de dados pessoais, acompanhamento de pedidos (`OrderService`) e salvamento de preferências visuais.
* **Notificações Toast Personalizadas:** Feedback visual imediato com `NotificationService`, exibindo a imagem do produto adicionado ao carrinho em tempo real.

---

## 🎨 Design System, Temas & Tipografia Dinâmica

A aplicação possui um **mecanismo de temas e estilos altamente personalizável** construído sobre CSS Custom Properties e gerenciado via [`ThemeService`](file:///c:/Users/paulo/projects/Nexus-commerce/src/app/services/theme.service.ts) e [`BrandSwapperComponent`](file:///c:/Users/paulo/projects/Nexus-commerce/src/app/shared/brand-swapper/brand-swapper.component.ts).

### 🌈 Presets de Temas de Cores
| Tema | Estética | Paleta de Cores Principal |
| :--- | :--- | :--- |
| 🌌 **Midnight (Dark)** | Dark Theme futurista clássico | Fundo `#0a0f1a`, Primária Violeta `#8b5cf6` |
| 🟢 **Cyberpunk** | Estilo sci-fi de alto contraste | Fundo `#050505`, Texto Neon `#00ff41`, Primária `#ff003c` |
| ❄️ **Minimal Snow** | Interface clara, limpa e moderna | Fundo `#f8fafc`, Primária Azul Royal `#3b82f6` |
| 🌲 **Organic Forest** | Cores orgânicas inspiradas na natureza | Fundo `#052c1e`, Primária Esmeralda `#10b981` |

### ✒️ Alternância Dinâmica de Tipografia
O usuário pode alterar a tipografia de toda a aplicação em tempo real:
* **`Outfit`** *(sans-serif)*: Tipografia moderna e limpa para UIs de alta tecnologia.
* **`Playfair Display`** *(serif)*: Tipografia clássica e elegante para marcas premium.
* **`JetBrains Mono`** *(monospace)*: Tipografia inspirada em ambientes de código e estética geek.

### 🎭 Estilos de Interface Configuráveis
* **Minimal:** Linhas retas (`radius: 4-8px`), sem sombras pesadas ou desfoque de fundo.
* **Glass (Padrão):** Estética *Glassmorphism* com transparência `rgba`, bordas suaves e desfoque (`backdrop-filter: blur(12px)`).
* **Bold:** Bordas arredondadas marcantes (`radius: 30-40px`), desfoque profundo (`blur: 20px`) e efeitos de brilho (*glow*) intensos.

> 💾 **Sincronização de Preferências:** As escolhas de tema, fonte e estilo são salvas no `localStorage` e sincronizadas automaticamente no perfil do usuário no **Firebase Firestore**.

---

## 📐 Visão Geral da Arquitetura

```mermaid
flowchart TD
    subgraph UI ["Camada de Apresentação (Standalone Components)"]
        Pages["Páginas / Views (Shop, ProductDetail, Cart)"]
        SharedUI["Shared UI (Header, Footer, Notifications)"]
        BrandSwapper["BrandSwapper / Theme System"]
    end

    subgraph Core ["Camada de Aplicação & Estado"]
        CartService["CartService / UserService / AuthService"]
        ThemeService["ThemeService (CSS Variables & Storage Sync)"]
        NgZoneHandler["NgZone Execution Context (`ngZone.run`)"]
        DestroyRefHandler["Memory Management (`takeUntilDestroyed`)"]
    end

    subgraph Data ["Camada de Dados & Infraestrutura"]
        FirebaseAuth["Firebase Authentication (GoTrue / JWT)"]
        Firestore["Cloud Firestore (Cart, Wishlist & User Profile)"]
    end

    Pages -->|Invoca ações| CartService
    BrandSwapper -->|Altera Tema/Fonte| ThemeService
    CartService -->|Operações Assíncronas| FirebaseAuth
    CartService -->|Sincronização Realtime| Firestore
    ThemeService -->|Persiste Escolhas| Firestore
    FirebaseAuth -->|Callback Externo| NgZoneHandler
    Firestore -->|Eventos Assíncronos| NgZoneHandler
    NgZoneHandler -->|Notifica Change Detection| Pages
    SharedUI -->|Observa Streams| CartService
```

---

## ⚡ Principais Destaques de Engenharia & Arquitetura

### 1. 🎯 Gestão de Contexto de Execução com `NgZone`
Nas integrações com **Firebase Authentication** e **Cloud Firestore**, as promessas e callbacks do SDK externo frequentemente executam fora da zona de detecção de mudanças do Angular (`Zone.js`). 
* **O Problema:** Sem tratamento explícito, atualizações de estado ou navegações de rota pós-autenticação podem causar travamentos na interface (*UI freeze*) ou atrasos na renderização até que um evento secundário do DOM force um ciclo de detecção.
* **A Solução:** O projeto encapsula o retorno de chamadas assíncronas externas através de `this.ngZone.run(() => { ... })` e estratégias de `ChangeDetectorRef.detectChanges()`. Isso garante que atualizações no carrinho, login e navegação ocorram de forma instantânea e determinística no event-loop do navegador.

### 2. 🛡️ Prevenção Ativa de Memory Leaks com `takeUntilDestroyed`
Para garantir uma gestão de memória limpa e evitar vazamentos (*memory leaks*) ao navegar entre diferentes visões:
* É utilizado o operador **`takeUntilDestroyed(this.destroyRef)`** do Angular 16+ em subscrições RxJS dentro de componentes e serviços.
* Isso elimina o boilerplate manual de armazenamento e cancelamento de subscrições no ciclo `ngOnDestroy`, aproveitando a injeção de dependência do `DestroyRef`.

### 3. 📦 Arquitetura Standalone & Lazy Loading Granular
* Toda a aplicação é estruturada utilizando **Angular Standalone Components** (`standalone: true`), eliminando completamente o uso de `NgModules` genéricos.
* O roteamento ([`app.routes.ts`](file:///c:/Users/paulo/projects/Nexus-commerce/src/app/app.routes.ts)) utiliza **Lazy Loading granular com `loadComponent`** para todas as subpáginas, garantindo que o bundle inicial do usuário contenha apenas o código essencial da primeira dobra (LCP otimizado).

### 4. 🔑 Autenticação Reativa e Sincronização em Tempo Real
* Integração robusta com **Firebase Auth** (E-mail/Senha e Google OAuth), com roteamento protegido através de **Functional Route Guards** (`authGuard`).
* Sincronização automática do carrinho de compras e lista de desejos (*wishlist*) no **Cloud Firestore** indexada por ID único do usuário (`uid`), persistindo o estado da sessão entre múltiplos dispositivos.

---

## 📁 Estrutura do Projeto

```text
src/app/
├── components/       # Componentes funcionais reutilizáveis (Hero, Bestsellers, Categories, ProductReviews)
├── guards/           # Functional Route Guards (authGuard para rotas protegidas)
├── home/             # Componente raiz da Landing Page
├── interfaces/       # Definições de tipos e interfaces TypeScript (Product, User, Order, ThemePreset)
├── pages/            # Módulos de páginas carregados via Lazy Loading (Shop, Cart, Profile, Auth)
├── services/         # Serviços de domínio e estado (CartService, AuthService, ProductService, ThemeService)
├── shared/           # Componentes globais de layout e utilitários (Header, Footer, BrandSwapper, Notification)
├── app.config.ts     # Configurações globais de provedores (Firebase, Router, Animations)
└── app.routes.ts     # Mapeamento de rotas e política de carregamento sob demanda
```

---

## 🛠️ Stack Tecnológico

| Camada | Tecnologia | Função Principal |
| :--- | :--- | :--- |
| **Framework** | Angular 21 | Standalone Architecture, Signals & RxJS |
| **Linguagem** | TypeScript 5.9 | Tipagem estrita e segurança de código |
| **Autenticação** | Firebase Auth | Gerenciamento de sessão, JWT e Google OAuth |
| **Banco de Dados** | Cloud Firestore | Armazenamento noSQL reativo em tempo real |
| **Estilização** | SCSS & CSS Variables | Glassmorphism, Design System & Temas Dinâmicos |
| **Testes Unitários** | Vitest / Angular CLI | Validação de lógica de serviços e componentes |

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
* Node.js v18 ou superior
* npm v9 ou superior

### Passos

```bash
# 1. Clonar o repositório
git clone https://github.com/PauloCatto/Nexus-Commerce.git

# 2. Acessar a pasta do projeto
cd Nexus-Commerce

# 3. Instalar dependências
npm install

# 4. Iniciar o servidor de desenvolvimento
npm start
```

Acesse `http://localhost:4200/` no navegador.

### Executar Testes Unitários

```bash
npm test -- --watch=false
```

---

## 💡 Boas Práticas & Próximos Passos de Engenharia

- [x] Arquitetura Standalone com carregamento sob demanda (Lazy Loading)
- [x] Tratamento de concorrência e mudança de contexto com `NgZone`
- [x] Prevenção de vazamento de memória com `DestroyRef`
- [x] Sistema de design dinâmico com troca de temas, fontes e estilos de UI
- [ ] Implementação de **Automation CI/CD Pipeline** com GitHub Actions
- [ ] Adição de suporte a **Angular Signals** para gerenciamento de estado local reativo de altíssimo desempenho
- [ ] Cobertura de **Testes E2E** automatizados com Playwright

---

*Desenvolvido com foco em engenharia de software de alta performance.*
