<!-- Parte técnica (antigo README). O README.md da raiz é a vitrine para clientes. -->

# Agendê Saúde · protótipo do app de agendamento de exames

Protótipo navegável (PWA, mobile-first) de um aplicativo para marcar exames e consultas na experiência de um app de delivery: buscar, comparar preço e nota, agendar, pagar e avaliar. **Demonstração:** clínicas, preços, avaliações e pagamentos são fictícios.

Abra no celular e use "Adicionar à tela inicial" para ver como app. No computador, o protótipo aparece dentro de um aparelho.

## O que dá para testar

| Tela | O que mostra |
|---|---|
| Início | Busca, caixa da assistente **Lia (IA)**, próximo agendamento, categorias, mais marcados e clínicas perto |
| Buscar | Filtro por categoria e ordenação por preço |
| Ficha do exame | O que é, duração, prazo do resultado, **preparo**, **cuidados depois** e clínicas que fazem (por preço, nota ou distância) |
| Clínica | Exames e preços, nota com distribuição e avaliações com selo "atendimento confirmado" |
| Agendar | 14 dias, horários livres (2 h de antecedência, sem horário já ocupado), lembrete do preparo, Pix / cartão / pagar na clínica |
| Pix | QR e "aguardando pagamento" (simulado), depois comprovante com protocolo |
| Agenda | Próximos (ver preparo, cancelar com devolução) e histórico (avaliar) |
| Avaliar | Estrelas, etiquetas e comentário; só quem fez o exame avalia; a avaliação aparece na clínica |
| Lia | Chat: preparo, preço mais barato e mais perto com botão para agendar, check-up, pagamento, cancelamento, emergência (manda ligar 192) e "falar com a equipe" quando não sabe |

![Início](prints/01-inicio.png)

| | | |
|---|---|---|
| ![Ficha](prints/03-ficha-exame.png) | ![Agendar](prints/06-agendar.png) | ![Lia](prints/13-lia-conversa.png) |

Todos os prints: [docs/prints](prints).

## IA
- Sem configuração, a Lia responde **por regras** usando só as fichas cadastradas (`src/ia.js`).
- Com `GROQ_API_KEY` nas variáveis da Vercel, a função `api/chat.js` usa a Groq (`llama-3.3-70b-versatile`, troca com `GROQ_MODEL`) recebendo as fichas e preços no prompt, com instrução de não inventar e não diagnosticar. Se a Groq falhar, volta para as regras.

## Rodar
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
```
Publicação: importar o repositório na Vercel (detecta Vite sozinha).

## Stack
Vite, JavaScript puro, CSS próprio, ícones Lucide, PWA (manifest + service worker), função serverless da Vercel para a IA. Estado da demo salvo no `localStorage` (botão "Recomeçar demonstração" na Agenda). Data fixa em 14/12/2026 para os prints ficarem iguais.

Planejamento, decisões e como seria a versão real (React Native + FastAPI + Postgres + split de pagamento): [docs/planejamento.md](planejamento.md).
