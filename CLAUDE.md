# Agendê Saúde (protótipo)
- Vite + JS puro, sem framework. Telas em `src/main.js` (objeto `telas`, hash router), dados fictícios em `src/dados.js`, IA por regras em `src/ia.js`, Groq opcional em `api/chat.js` (Vercel).
- Português nos textos e no código. Empresa e clínicas fictícias; sempre demonstração.
- Registrar decisões e mudanças em `docs/planejamento.md`.
- Testar: `npm run build`. Prints: Playwright 390x844, dsf 2, em `docs/prints`.

- README.md é vitrine para contratante: o que resolve, link da demo, prints, funcionalidades, tecnologias em uma linha e aviso de demonstração com empresa fictícia. Nada de variáveis de ambiente, comandos, caminhos de arquivo ou deploy no README: isso vai em `docs/TECNICO.md`.
