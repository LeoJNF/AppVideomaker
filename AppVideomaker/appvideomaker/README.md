# 🎬 Filmaê - Marketplace de Serviços Audiovisuais

## 📝 Sobre o Projeto

**Filmaê** é um marketplace bilateral que conecta **videomakers, fotógrafos e editores profissionais** com **clientes que precisam de serviços audiovisuais**.

### 🎯 Proposta de Valor

**Para Clientes:**
- Encontrar profissionais qualificados rapidamente
- Comparar preços e portfólios
- Solicitar orçamentos personalizados
- Contratar com segurança (avaliações e verificações)

**Para Profissionais:**
- Gerar leads qualificados
- Aumentar visibilidade na região
- Gerenciar pedidos em um só lugar
- Crescer com planos premium

---

## 🚀 Funcionalidades Implementadas

### ✅ Autenticação & Onboarding
- Sistema de login/cadastro com localStorage
- Onboarding interativo com 3 slides explicativos
- Escolha de modo: Cliente ou Profissional

### ✅ Área do Cliente (Contratante)

**🔍 Busca & Filtros:**
- Busca por nome, tags ou cidade
- Filtros por localização (Estado/Cidade)
- Filtro "Disponível Hoje" para urgências
- Categorias: Comercial, Casamento, Drone, Edição, Fotografia

**💼 Gestão:**
- Feed de profissionais com cards visuais
- Sistema de favoritos
- Visualização detalhada de perfil com portfólio expandido
- Lightbox para galeria de imagens

**📦 Pedidos:**
- Solicitar orçamentos personalizados
- Acompanhar status (Aguardando/Aceito/Concluído)
- Notificações de respostas
- Histórico completo

**👤 Conta:**
- Perfil do usuário
- Configurações
- Logout

### ✅ Área do Profissional (Videomaker/Fotógrafo)

**📊 Dashboard:**
- Métricas de visualizações no perfil
- Total de pedidos recebidos
- Notificações de novos leads

**📬 Gestão de Pedidos:**
- Inbox com solicitações de clientes
- Responder com orçamento personalizado
- Status dos pedidos

**✏️ Editar Perfil:**
- Alterar preço mínimo
- Toggle "Disponível Hoje"
- Editar descrição/bio

**💎 Planos & Assinaturas:**
- **Básico** (Gratuito): Perfil básico + até 5 pedidos/mês
- **Pro** (R$ 49/mês): Badge verificado + destaque na busca + 20 pedidos
- **Turbo** (R$ 149/mês): Selo DESTAQUE + posição premium + pedidos ilimitados

---

## 🎨 Design & UX

### Princípios Aplicados:
- **Mobile-First:** Interface otimizada para smartphones
- **Simplicidade:** Fluxo claro e direto ao ponto
- **Visual Appeal:** Gradientes, sombras, animações sutis
- **Feedback Instantâneo:** Estados de hover, loading, sucesso

### Paleta de Cores:
- **Primary:** Purple (#9333EA) - Confiança e criatividade
- **Secondary:** Indigo (#4F46E5) - Profissionalismo
- **Accent:** Green (#10B981) - WhatsApp/Disponível
- **Alert:** Red (#EF4444) - Urgência/Destaque

---

## 🛠️ Stack Tecnológica

- **Frontend:** React 19 + Vite
- **Styling:** Tailwind CSS 3
- **Icons:** Lucide React
- **Persistência:** LocalStorage (simulação backend)

---

## 🚦 Como Rodar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

Acesse: `http://localhost:5173`

---

## 💡 Modelo de Negócio

### Fontes de Receita:

1. **Assinaturas Mensais (MRR):**
   - Plano Pro: R$ 49/mês
   - Plano Turbo: R$ 149/mês

2. **Futuramente:**
   - Comissão sobre transações (5-10%)
   - Impulsionamento de perfis
   - Anúncios de ferramentas/equipamentos

### Escalabilidade:
- Modelo SaaS com baixo custo marginal
- Network effects: quanto mais profissionais, mais clientes e vice-versa
- Expansão geográfica simples

---

## 📈 Próximos Passos (Roadmap)

### 🔴 Essencial para MVP Real:
- [ ] Backend com Node.js + PostgreSQL/MongoDB
- [ ] Autenticação real (JWT + OAuth)
- [ ] Upload de imagens/vídeos (AWS S3 / Cloudinary)
- [ ] Sistema de pagamento (Stripe / Mercado Pago)
- [ ] Chat interno entre cliente e profissional

### 🟡 Melhorias de Produto:
- [ ] Sistema de avaliações e reviews
- [ ] Contratos e termos de serviço
- [ ] Calendário de disponibilidade
- [ ] Notificações push (Progressive Web App)
- [ ] App mobile nativo (React Native)

### 🟢 Growth:
- [ ] SEO para profissionais (páginas indexadas)
- [ ] Marketing de afiliados
- [ ] Programa de indicação (referral)
- [ ] Analytics e A/B testing

---

## 👥 Público-Alvo

### Clientes Ideais:
- Pequenos empreendedores (reels, anúncios)
- Noivos (cobertura de casamento)
- Imobiliárias (fotos/vídeos de imóveis)
- Empresas locais (vídeos institucionais)

### Profissionais Ideais:
- Videomakers freelancers iniciantes/intermediários
- Fotógrafos buscando diversificar
- Editores remotos
- Operadores de drone

---

## 🎯 Diferenciais Competitivos

1. **Foco vertical:** Apenas audiovisual (não é genérico como GetNinjas)
2. **Urgência:** Sistema "Disponível Hoje" para demandas de última hora
3. **Mobile-first:** Experiência otimizada para contratação mobile
4. **Transparência:** Preços e portfólios visíveis antes do contato

---

**Desenvolvido com 💜 para revolucionar o mercado audiovisual brasileiro**
