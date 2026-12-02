# Repository Guidelines

## Estrutura do projeto

O Semeia é um protótipo estático para aprender sobre a Bíblia. O código fica na raiz do repositório.

- `index.html` é a entrada do protótipo e define a ordem de carregamento dos scripts.
- `app.js` reúne o conteúdo das lições, a renderização das telas, a navegação e as regras de progresso.
- `browser.js` salva o progresso no `localStorage` e mantém o estado em memória quando o armazenamento está indisponível.
- `styles.css` define a interface e o layout responsivo. `assets/` contém as ilustrações WebP, os ícones Lucide e a licença correspondente.

## Executar e verificar

Abra `index.html` no navegador com a estrutura de arquivos intacta. O protótipo roda sem instalação, servidor ou etapa de build. Com o Node.js instalado, use `node --check app.js` e `node --check browser.js` para verificar a sintaxe dos scripts.

## Estilo e convenções

Use dois espaços de indentação em JavaScript, aspas simples para strings comuns e `camelCase` para variáveis e funções. Siga o prefixo `tp-` nas classes da interface e mantenha os seletores sob `#trilha-palavra`. Preserve a convenção de `data-action` para ações dos botões, como `start-practice`. Escreva textos da interface e mensagens ao usuário em português do Brasil. Siga a formatação dos arquivos existentes.

## Testes manuais

Valide no navegador os fluxos afetados. Para mudanças em lições ou progresso, abra o mapa, conclua uma lição, confira o registro do avanço e recarregue a página para conferir a persistência. Para mudanças visuais, confira uma janela estreita e a navegação por teclado. Para alterações nos recursos locais, verifique se o mapa e as lições abrem sem conexão.

## Commits e pull requests

Use um assunto curto em português, com verbo no presente, como no commit inicial `Adiciona o protótipo do Semeia`. No pull request, descreva a mudança e como foi verificada. Vincule a issue quando houver e inclua capturas de tela para mudanças visuais.

## Instruções por pasta

Use este arquivo para contribuições ao protótipo web. O aplicativo Android fica em `Semeia/Frontend_Semeia`, no repositório principal do Semeia, com instruções próprias.
