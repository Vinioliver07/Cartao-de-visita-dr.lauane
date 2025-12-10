# 💎 Dra. Lauane Mendonça - Bio Link

<div align="center">

**Cartão de Visita Digital Premium para Cirurgiã Dentista**

[![React](https://img.shields.io/badge/React-19.2.1-61dafb?style=flat&logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178c6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646cff?style=flat&logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CDN-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com)

</div>

---

## 📋 Sobre o Projeto

Bio Link moderno e elegante desenvolvido para **Dra. Lauane Mendonça** (CRO: 76069), cirurgiã dentista especializada em odontologia estética. O projeto apresenta um design premium com efeitos glassmorphism, animações suaves e paleta de cores dourada sofisticada.

### ✨ Características Principais

- 🎨 **Design Glassmorphism** - Interface moderna com backdrop blur e transparências elegantes
- 📱 **Responsivo** - Otimizado para todos os dispositivos (mobile-first)
- ⚡ **Performance** - Build otimizado com Vite (~64KB gzipped)
- 🎭 **Animações Suaves** - Efeitos de fade-in, shimmer e hover personalizados
- 📇 **Download vCard** - Botão para salvar contato diretamente na agenda
- 🖼️ **Imagens Otimizadas** - Background dinâmico via Unsplash
- 🎯 **SEO Ready** - Meta tags e estrutura semântica

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **React** | 19.2.1 | Framework principal |
| **TypeScript** | 5.8.2 | Tipagem estática |
| **Vite** | 6.2.0 | Build tool ultrarrápido |
| **Tailwind CSS** | CDN | Estilização utilitária |
| **Lucide React** | 0.556.0 | Ícones modernos |

---

## 🏗️ Estrutura do Projeto

```
dra.lauane-mendonça/
├── components/
│   ├── ActionButton.tsx      # Botões de ação (WhatsApp, Email, etc)
│   └── HighlightCard.tsx     # Card de procedimentos em destaque
├── public/
│   └── perfil.png            # Foto de perfil
├── App.tsx                   # Componente principal
├── index.tsx                 # Entry point
├── index.html                # HTML base + config Tailwind
├── index.css                 # Estilos customizados + animações
├── types.ts                  # Definições TypeScript
├── vite.config.ts            # Configuração Vite
├── tsconfig.json             # Configuração TypeScript
├── netlify.toml              # Configuração Netlify
└── package.json              # Dependências
```

---

## 🎨 Design System

### Paleta de Cores
```css
--gold-400: #E5C558   /* Gold claro */
--gold-500: #D4AF37   /* Premium Gold (principal) */
--gold-600: #B5952F   /* Gold escuro */
```

### Tipografia
- **Font Family**: Montserrat (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700

### Animações
- `fadeIn` - Entrada suave (1s)
- `shimmer` - Efeito brilho no botão CTA
- `float` - Movimento sutil (6s infinite)

---

## 💻 Como Usar

### Pré-requisitos
- **Node.js** 20+ instalado
- **npm** ou **yarn**

### Instalação

```bash
# 1. Clone ou baixe o projeto
cd dra.lauane-mendonça

# 2. Instale as dependências
npm install

# 3. Execute em desenvolvimento
npm run dev
```

O servidor estará rodando em **http://localhost:3000**

### Build para Produção

```bash
# Gera pasta 'dist' otimizada
npm run build

# Preview do build local
npm run preview
```

---

## 🌐 Deploy na Netlify

O projeto está pronto para deploy instantâneo na Netlify.

### Opção 1: Drag & Drop (Mais Rápido)

1. Gere o build: `npm run build`
2. Acesse [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Arraste a pasta **`dist`** para o site
4. ✅ Pronto! Seu site está online

### Opção 2: Git Deploy (Recomendado)

1. Envie o projeto para GitHub/GitLab
2. Conecte no [Netlify](https://app.netlify.com)
3. Configuração automática via `netlify.toml`:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Node version**: 20

Consulte [NETLIFY_DEPLOY.md](NETLIFY_DEPLOY.md) para instruções detalhadas.

---

## 📞 Funcionalidades Implementadas

### Botões de Ação
- ✅ **WhatsApp** - Link direto com mensagem pré-formatada
- ✅ **Ligar Agora** - `tel:` protocol para chamadas
- ✅ **E-mail** - `mailto:` com endereço pré-preenchido
- ✅ **Instagram** - Link para perfil @lauanee_mendonca

### Download de Contato (vCard)
Botão "Salvar na Agenda" gera arquivo `.vcf` com:
- Nome completo
- Telefone
- E-mail
- Site/Instagram
- Profissão e CRO

### Card de Procedimentos
Destaque para **Aplicação de Botox** com:
- Imagem ilustrativa
- Descrição do serviço
- Link direto para agendamento via WhatsApp

---

## 🔧 Customização

### Alterar Informações de Contato

Edite em **`App.tsx`**:

```tsx
// Linha 29-42
const vCardData = `BEGIN:VCARD
FN:Dra. Lauane Mendonça
TEL;TYPE=CELL:+553798553414
EMAIL:contato@dralauane.com
...
END:VCARD`;
```

### Mudar Cores do Tema

Edite em **`index.html`** (linha 12-18):

```javascript
colors: {
  gold: {
    400: '#E5C558',
    500: '#D4AF37',
    600: '#B5952F',
  }
}
```

### Adicionar Novos Procedimentos

Em **`App.tsx`**, adicione mais componentes `<HighlightCard />`:

```tsx
<HighlightCard 
  title="Seu Procedimento"
  subtitle="Descrição aqui"
  imageUrl="https://..."
  actionText="Agendar"
  actionHref="https://wa.me/..."
/>
```

---

## 📱 Responsividade

O layout é otimizado para:
- 📱 **Mobile**: 320px - 767px
- 💻 **Desktop**: 768px+
- Max-width do container: **28rem (448px)**

---

## 🐛 Troubleshooting

### Erro ao instalar dependências
```bash
# Limpe o cache e reinstale
rm -rf node_modules package-lock.json
npm install
```

### Imagem de perfil não aparece
- Certifique-se de ter o arquivo `perfil.png` na pasta `public/`
- O sistema tem fallback automático para imagem do Unsplash

### Build com erro
```bash
# Verifique a versão do Node
node --version  # Deve ser 20+
```

---

## 📄 Licença

© 2025 Dra. Lauane Mendonça. Todos os direitos reservados.

---

## 👨‍💻 Desenvolvimento

Desenvolvido com ❤️ usando React + TypeScript + Vite

**Contato Profissional:**
- 📱 WhatsApp: +55 (37) 98553-414
- 📧 E-mail: lauaneodontologia@gmail.com
- 📷 Instagram: [@lauanee_mendonca](https://www.instagram.com/lauanee_mendonca)

---

<div align="center">

**⭐ Se você gostou deste projeto, considere dar uma estrela!**

</div>
