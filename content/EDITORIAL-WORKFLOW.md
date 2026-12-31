# Fluxo editorial do O Receitão

Os três lotes são rascunhos. Cada receita só pode ter `published: true` depois da revisão culinária e de possuir fotografia real autorizada.

Formato da imagem: `image: { url, alt, credit, sourceUrl, license, licenseVerified: true }`.

Não utilizar imagens geradas por IA nem fotografias sem licença confirmada.

## Validação e geração
Na raiz do repositório, com Node.js:
```bash
node scripts/validate-recipes.mjs > relatorio-validacao.txt 2>&1
node scripts/build-published-recipes.mjs > relatorio-geracao.txt 2>&1
```
O gerador cria páginas HTML individuais e actualiza o sitemap apenas para receitas aprovadas com imagem licenciada, crédito e fonte. Os relatórios não devem conter segredos.
