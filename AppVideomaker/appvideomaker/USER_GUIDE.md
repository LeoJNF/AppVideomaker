# 📱 GUIA DE USO - Filmaê

## 🚀 Como Testar a Aplicação

### **1. Iniciar o Servidor**
```bash
cd c:\Users\nasci\AppVideomaker\appvideomaker
npm run dev
```

Acesse: **http://localhost:5173**

---

## 👤 FLUXO DO CLIENTE (CONTRATANTE)

### **Passo 1: Onboarding**
1. Ao abrir, veja os **3 slides explicativos**
2. Clique em **"Próximo"** para cada slide
3. No último slide, clique em **"Começar"**

### **Passo 2: Escolha de Modo**
1. Clique no botão **"Quero Contratar"**

### **Passo 3: Login/Cadastro**
1. Se for novo: clique em **"Não tem conta? Cadastre-se"**
2. Preencha: email e senha
3. Clique em **"Criar conta"**

**Exemplo para teste:**
- Email: `cliente@teste.com`
- Senha: `123456`

### **Passo 4: Explorar Profissionais**
1. Veja o **feed de profissionais**
2. Use a **busca** no topo (ex: "São Paulo", "Reels", "Drone")
3. Filtre por **categoria** (Comercial, Casamento, Drone, etc.)
4. Use **filtros avançados** (ícone de filtro):
   - Estado/Cidade
   - "Disponível Hoje"

### **Passo 5: Ver Perfil Detalhado**
1. Clique em qualquer **card de profissional**
2. Veja:
   - Portfolio completo (clique nas fotos)
   - Descrição
   - Pacotes e preços
3. **Ações:**
   - ❤️ Adicionar aos favoritos
   - 📤 **Pedir Orçamento** (botão roxo)
   - 💬 WhatsApp Direto (botão verde)

### **Passo 6: Solicitar Orçamento**
1. Clique em **"Pedir Orçamento"**
2. Descreva seu projeto (ex: "Preciso de 5 reels para Instagram")
3. Clique em **"Enviar Pedido"**
4. ✅ Receba confirmação

### **Passo 7: Acompanhar Pedidos**
1. Vá na aba **"Pedidos"** (bottom navigation)
2. Veja:
   - Status: Aguardando / Aceito / Concluído
   - Resposta do profissional (quando aceitar)
3. **Badge de notificação** aparece quando há respostas novas

### **Passo 8: Favoritos**
1. Vá na aba **"Favoritos"** (ícone de coração)
2. Veja todos os profissionais salvos
3. Clique para ver perfil novamente

### **Passo 9: Conta**
1. Vá na aba **"Conta"** (ícone de usuário)
2. Veja seu perfil
3. Faça **logout** quando quiser

---

## 🎥 FLUXO DO PROFISSIONAL (VIDEOMAKER)

### **Passo 1: Onboarding e Escolha**
1. Mesmos 3 slides explicativos
2. Clique em **"Sou Videomaker"**

### **Passo 2: Cadastro**
1. Preencha:
   - Nome completo
   - Email
   - Senha
   - WhatsApp (opcional)
2. Clique em **"Criar conta"**

**Exemplo para teste:**
- Nome: `Studio Alpha`
- Email: `pro@teste.com`
- Senha: `123456`
- WhatsApp: `11999999999`

### **Passo 3: Dashboard (Painel)**
1. Veja suas **métricas:**
   - Visualizações no perfil
   - Pedidos recebidos
2. Card de **upgrade** para planos premium
3. Últimos leads recebidos

### **Passo 4: Pedidos Recebidos**
1. Clique na aba **"Pedidos"** (bottom nav)
2. Veja solicitações de clientes
3. **Badge de notificação** mostra novos pedidos
4. Clique em **"Responder"** em cada pedido
5. Digite seu orçamento e disponibilidade
6. Envie a resposta

**Exemplo de resposta:**
```
Olá! Posso fazer os 5 reels por R$ 600.
Entrega em 3 dias úteis.
Vamos alinhar os detalhes?
```

### **Passo 5: Editar Perfil**
1. Vá na aba **"Editar"**
2. Ajuste:
   - **Toggle "Disponível Hoje"** (aparece com destaque)
   - **Preço mínimo** (valor exibido no card)
   - **Bio curta** (descrição do perfil)
3. Mudanças são salvas **automaticamente**

### **Passo 6: Ver Planos**
1. Vá na aba **"Planos"** (ícone de raio)
2. Compare:
   - **Básico** (Gratuito): 5 pedidos/mês
   - **Pro** (R$ 49/mês): Badge verificado, 20 pedidos
   - **Turbo** (R$ 149/mês): Destaque, pedidos ilimitados
3. Clique em **"Fazer Upgrade"** (placeholder por enquanto)

---

## 🔍 TESTANDO INTERAÇÕES

### **Teste 1: Busca Inteligente**
1. Como **cliente**, digite na busca:
   - "São Paulo" → filtra por cidade
   - "Reels" → filtra por tag
   - "Alpha" → filtra por nome

### **Teste 2: Fluxo Completo de Pedido**
1. **Cliente:** Solicite orçamento para "Studio Criativo Alpha"
2. **Logout** do cliente
3. **Login como profissional** (pro@teste.com)
4. Veja o **badge de notificação** em "Pedidos"
5. **Responda** o pedido
6. **Logout** do profissional
7. **Login como cliente** novamente
8. Veja a **resposta** na aba "Pedidos"

### **Teste 3: Filtros Combinados**
1. Escolha categoria **"Comercial"**
2. Abra **filtros** (ícone de filtro)
3. Selecione **Estado: SP**
4. Marque **"Disponível Hoje"**
5. Veja apenas profissionais que atendem os critérios

### **Teste 4: Portfolio**
1. Clique em qualquer profissional
2. Clique em uma **foto do portfolio**
3. Navegue pela **galeria fullscreen**
4. Use os thumbnails na parte inferior

---

## 💾 PERSISTÊNCIA DE DADOS

### **LocalStorage Keys:**
- `filmae_auth`: Dados do usuário logado
- `filmae_professionals`: Lista de profissionais
- `filmae_orders`: Pedidos/orçamentos
- `filmae_favorites`: Favoritos do cliente

### **Para Resetar Dados:**
Abra o console do navegador (F12) e execute:
```javascript
localStorage.clear();
location.reload();
```

---

## 🎨 RECURSOS VISUAIS

### **Badges e Indicadores:**
- 🟣 **Selo DESTAQUE**: Profissionais com plano Turbo
- ✅ **Badge Verificado**: Profissionais com plano Pro+
- 🔴 **"HOJE"**: Disponível para trabalhos urgentes
- 🔔 **Badge numérico**: Notificações não lidas

### **Animações:**
- Slide-in ao abrir modais
- Fade-in em filtros
- Pulse no badge "Disponível Hoje"
- Scale no hover de cards

---

## 📱 NAVEGAÇÃO

### **Bottom Navigation - Cliente:**
- 🏠 **Início**: Feed de profissionais
- 📦 **Pedidos**: Seus orçamentos solicitados
- ❤️ **Favoritos**: Profissionais salvos
- 👤 **Conta**: Perfil e configurações

### **Bottom Navigation - Profissional:**
- 📊 **Painel**: Dashboard com métricas
- 📦 **Pedidos**: Solicitações de clientes
- ✏️ **Editar**: Ajustar perfil público
- ⚡ **Planos**: Upgrade premium

---

## 🐛 TROUBLESHOOTING

### **Problema: Não consigo fazer login**
**Solução:** Certifique-se de criar uma conta primeiro. Clique em "Não tem conta? Cadastre-se".

### **Problema: Busca não retorna resultados**
**Solução:** Limpe os filtros clicando no botão "Limpar filtros" que aparece quando não há resultados.

### **Problema: Mudanças no perfil não salvam**
**Solução:** As mudanças são automáticas. Verifique se o localStorage não está desabilitado no navegador.

### **Problema: Pedidos não aparecem**
**Solução:** Certifique-se de estar logado com o usuário correto (cliente ou profissional).

---

## 🎯 FLUXOS RECOMENDADOS PARA DEMO

### **Demo 1: Cliente Procurando Videomaker (3 min)**
1. Onboarding → Cadastro cliente
2. Busca por "Reels"
3. Filtra "Disponível Hoje"
4. Abre perfil do Studio Alpha
5. Vê portfolio
6. Solicita orçamento

### **Demo 2: Profissional Recebendo Lead (2 min)**
1. Login como profissional
2. Vê notificação de novo pedido
3. Abre inbox
4. Responde com orçamento
5. Edita perfil (ativa "Disponível Hoje")

### **Demo 3: Comparação de Planos (1 min)**
1. Login como profissional
2. Vai em "Planos"
3. Compara Básico vs Pro vs Turbo
4. Explica os benefícios de cada

---

## 🎉 RECURSOS IMPLEMENTADOS

✅ Onboarding de 3 etapas  
✅ Login/Cadastro com localStorage  
✅ Busca em tempo real  
✅ Filtros avançados  
✅ Sistema de pedidos bidirecional  
✅ Notificações  
✅ Favoritos  
✅ Portfolio expandido com lightbox  
✅ Edição de perfil  
✅ Planos premium  
✅ Persistência de dados  
✅ Responsivo mobile-first  

---

**🚀 Aproveite para explorar todas as funcionalidades!**

Se encontrar bugs ou tiver sugestões, documente para a próxima iteração.
