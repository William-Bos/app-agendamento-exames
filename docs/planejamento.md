# Planejamento e registro de mudanças

## Contexto (14/12/2026)
Vaga na Workana: app Android/iOS de agendamento de consultas e exames "estilo iFood", com aba de IA na página inicial, rede credenciada de clínicas, avaliações, ficha de exame (informações, preparo, pós) e pagamento dentro do app. Orçamento não informado.

Objetivo da demo: o cliente abrir o link no celular e sentir o app pronto em 1 minuto. Por isso: protótipo PWA (sem loja), dados fictícios, sem backend além da função da IA.

## Decisões
- **PWA em vez de React Native na demo**: abre por link, sem instalar, e mostra o mesmo fluxo. A proposta oferece React Native (Expo) para a versão real nas duas lojas.
- **Hash router e estado no localStorage**: funciona em qualquer hospedagem estática; o "Recomeçar demonstração" volta ao estado inicial.
- **Data fixa (`HOJE` em `src/dados.js`)** e horários determinísticos por clínica/dia: os prints não mudam.
- **Agenda**: 14 dias, 2 h de antecedência mínima, domingo fechado, sábado só manhã, horário ocupado some (simula a trava contra dupla marcação que no backend seria um índice único).
- **Pagamento**: Pix (QR simulado), cartão até 3x, pagar na clínica. Texto de "valor protegido até o atendimento" mostra o modelo de split/escrow.
- **Avaliação só de atendimento realizado** e selo "atendimento confirmado": resposta ao problema de nota falsa.
- **IA**: regras primeiro (nunca inventa), Groq opcional na função `api/chat.js` com as fichas no prompt. Emergência (dor no peito, falta de ar...) manda ligar 192. Pergunta fora das fichas: oferece a equipe.

## Versão real (o que a proposta oferece)
- App: React Native (Expo), push de lembrete, login por celular/SMS.
- Backend: FastAPI + PostgreSQL; painel web da clínica (exames, preços, agenda) e do dono (credenciamento, vendas, repasses).
- Pagamento: Asaas ou Mercado Pago com split (comissão da plataforma + repasse da clínica), estorno automático no cancelamento.
- IA: fichas dos exames como base; transbordo para atendente humano.
- LGPD: dados de saúde mínimos, consentimento e registro de acesso.

## Mudanças
- 14/12/2026: primeira versão (início, busca, ficha, clínica, agendar, Pix, agenda, avaliar, Lia) + prints em `docs/prints`.

- 15/12/2026: README virou vitrine para clientes; a parte técnica (comandos, variáveis, estrutura, deploy) foi para `docs/TECNICO.md`.
