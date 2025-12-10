# Guia de Deploy na Netlify

## ✅ Configuração Pronta

Seu projeto está completamente configurado para deploy na Netlify!

## 📋 Passo a Passo para Deploy

### **Opção 1: Deploy via CLI (Recomendado)**

1. **Instale o Netlify CLI** (se ainda não tiver):
```bash
npm install -g netlify-cli
```

2. **Faça login na Netlify**:
```bash
netlify login
```

3. **Deploy automático**:
```bash
netlify deploy --prod
```

4. Pronto! Seu site estará online com um URL como `https://seu-site.netlify.app`

---

### **Opção 2: Deploy via Git (GitHub, GitLab, Bitbucket)**

1. **Envie seu projeto para um repositório Git** (GitHub, GitLab ou Bitbucket)
2. **Acesse https://app.netlify.com**
3. **Clique em "Add new site" → "Import an existing project"**
4. **Selecione seu repositório**
5. Configurações automáticas:
   - Build command: `npm run build` ✅
   - Publish directory: `dist` ✅
   - Node version: 20 ✅
6. **Clique em "Deploy site"**

---

### **Opção 3: Drag and Drop**

1. **Gere a build localmente**:
```bash
npm run build
```

2. **Acesse https://app.netlify.com**
3. **Drag and drop a pasta `dist`** na área indicada
4. Seu site estará online instantaneamente!

---

## 📦 Arquivos de Configuração

Foram criados automaticamente:

- **`netlify.toml`** - Configuração do Netlify
- **`.netlifyignore`** - Arquivos a ignorar no deploy
- **`package.json`** - Atualizado com scripts de build

## 🎯 Resumo

```
✅ Build command: npm run build
✅ Output folder: dist
✅ Node.js version: 20
✅ Redirects configurados para SPA
```

**Recomendação**: Use a Opção 2 (Git) para ter controle total e atualizações automáticas!

---

## 🚀 Próximas Ações

1. Teste o build localmente:
```bash
npm run build
npm run preview
```

2. Escolha sua opção de deploy preferida acima
3. Seu site estará live em minutos!

Precisa de ajuda com qualquer etapa? 😊
