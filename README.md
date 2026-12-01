# 📱 AgendaPro Mobile — Painel do Profissional

Aplicativo móvel desenvolvido com **React Native**, **Expo** e **TypeScript** para o ecossistema **AgendaPro**. O app permite que os profissionais do salão acompanhem a agenda de atendimentos em tempo real pelo celular, atualizem o status dos serviços para concluído e gerenciem exclusões de horários.

---

## 🌐 Ecossistema AgendaPro

Este aplicativo faz parte de uma arquitetura completa (Full-Stack & Mobile) integrada a um único banco de dados **PostgreSQL (Neon)** na nuvem:

* 📱 **Aplicativo Mobile (Este repositório):** Painel do profissional em React Native + Expo.
* 🖥️ **Front-end Web: — Portal público do cliente em Next.js + React (Site no Ar: https://agendapro-web-six.vercel.app
* ⚙️ **Back-end (API RESTful):— Servidor Node.js, Express e Prisma ORM com regras de negócio e bloqueio de conflitos de horário.

---

## ✨ Funcionalidades

* **Agenda em Tempo Real:** Listagem completa dos horários marcados consumindo a API RESTful (`GET /api/appointments`), exibindo nome do cliente, telefone, data, horário e serviço escolhido.
* **Atualização de Status:** Botão rápido para marcar o atendimento como **Concluído** (`PATCH /api/appointments/:id/status`), refletindo instantaneamente no banco de dados e na versão web.
* **Exclusão Segura:** Opção para apagar agendamentos (`DELETE /api/appointments/:id`) com caixa de diálogo nativa de confirmação (`Alert`) para evitar remoções acidentais.
* **Atualização por Gesto (Pull-to-Refresh):** Basta arrastar a lista para baixo na tela do celular para sincronizar novos agendamentos.

---

## 🛠️ Tecnologias Utilizadas

* **React Native**
* **Expo & Expo Go**
* **TypeScript**
* **Fetch API** (Integração RESTful)

---

## 🚀 Como rodar o projeto localmente

### 1. Pré-requisitos
* Node.js instalado no computador.
* Aplicativo **Expo Go** instalado no celular (Android ou iOS).

### 2. Clone o repositório e instale as dependências
```bash
git clone https://github.com-mobile.git
cd agendapro-mobile
npm install
```

### 3. Inicie o servidor do Expo
```bash
npx expo start
```
*(Caso esteja em uma rede Wi-Fi com bloqueio de firewall, utilize `npx expo start --tunnel ngrok`).*

### 4. Abra no celular
* **Android:** Abra o app **Expo Go** e escaneie o QR Code exibido no terminal.
* **iPhone (iOS):** Abra o aplicativo **Câmera** padrão do iPhone, aponte para o QR Code no terminal e toque na notificação para abrir no **Expo Go**.

---

## 👩‍💻 Desenvolvido por

**Ingrid Ferdinando**  
* GitHub: https://github.com/ingrid1322
* LinkedIn: https://www.linkedin.com/in/ingrid-ferdinando-7129853b6/
