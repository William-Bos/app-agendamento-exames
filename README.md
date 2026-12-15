# Agendê Saúde · app para agendar exames como quem pede comida

Protótipo de aplicativo para marcar exames e consultas com a facilidade de um app de delivery: buscar, comparar preço e nota das clínicas, agendar, pagar e avaliar. Funciona no celular como app (dá para instalar na tela inicial).

**[Ver a demonstração](https://app-agendamento-exames.vercel.app)** (no computador, o app aparece dentro de um celular)

![Início](docs/prints/01-inicio.png)

## O que dá para fazer
- **Buscar e comparar**: exames por categoria, ordenados por preço, nota ou distância.
- **Ficha do exame**: o que é, duração, prazo do resultado, **preparo** e cuidados depois.
- **Clínicas**: preços, nota e avaliações com selo de "atendimento confirmado".
- **Agendar**: próximos 14 dias, só horários realmente livres, com lembrete do preparo.
- **Pagar**: Pix com QR e comprovante, cartão ou pagar na clínica.
- **Agenda**: próximos exames (ver preparo, cancelar com devolução) e histórico.
- **Avaliar**: só quem fez o exame avalia, e a nota aparece na clínica.
- **Lia, assistente com IA**: tira dúvidas de preparo, acha o mais barato ou mais perto com botão para agendar e, em emergência, orienta ligar 192. Não dá diagnóstico.

| Ficha do exame | Agendar | Conversa com a Lia |
|---|---|---|
| ![Ficha](docs/prints/03-ficha-exame.png) | ![Agendar](docs/prints/06-agendar.png) | ![Lia](docs/prints/13-lia-conversa.png) |

Mais telas em [docs/prints](docs/prints).

**Tecnologias:** aplicativo web instalável (PWA), JavaScript e IA (modelos Llama pela Groq).

> Demonstração: clínicas, preços, avaliações e pagamentos são fictícios.

<sub>Documentação técnica: [docs/TECNICO.md](docs/TECNICO.md) · planejamento: [docs/planejamento.md](docs/planejamento.md)</sub>
