# Fluxo editorial do O Receitão

## Regra de publicação
Os ficheiros `recipes-batch-XX.json` são rascunhos. O campo de lote `published` deve permanecer `false` até existir revisão editorial. Cada receita só pode ser publicada quando tiver:
- ingredientes e passos revistos;
- tempos e porções coerentes;
- fotografia real autorizada para utilização;
- URL de origem da fotografia, licença e crédito;
- campo individual `published: true`.

Não usar imagens geradas por IA como substituto de fotografia real. Não copiar imagens encontradas na pesquisa sem confirmar a licença.

## Verificação local
Executar na raiz do repositório:

```bash
node scripts/validate-recipes.mjs > relatorio-validacao.txt 2>&1
```

O relatório é texto simples e não deve conter tokens, passwords ou segredos.

## Estado inicial
- 3 lotes editoriais.
- 30 receitas em rascunho.
- Nenhuma das 30 receitas está autorizada para publicação.
- As seis receitas antigas continuam a ser o catálogo público.

## Próxima fase
Depois de cada fotografia e receita serem validadas, o processo de construção poderá gerar páginas estáticas individuais, catálogo, dados estruturados Recipe e sitemap. A geração deve incluir apenas receitas com `published: true` e todos os campos de imagem/licença preenchidos.
