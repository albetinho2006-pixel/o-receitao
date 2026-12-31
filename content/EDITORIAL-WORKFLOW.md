# Fluxo editorial do O Receitão

Os três lotes são rascunhos. Cada receita só pode ter `published: true` depois da revisão culinária e de possuir uma imagem adequada.

## Política de imagens
1. Priorizar fotografias reais com licença de utilização confirmada.
2. Se não existir fotografia real adequada, pode ser usada uma imagem gerada por IA com aparência fotográfica natural e composição fiel ao prato.
3. Nunca atribuir fotógrafo, fonte ou licença de terceiros a uma imagem gerada.
4. Registar imagens reais em `image: { url, alt, credit, sourceUrl, license, licenseVerified: true }`.
5. Registar imagens geradas em `image: { url, alt, generated: true, generator: "OpenAI ImageGen", usageRights: "generated" }`.
6. Não marcar uma imagem gerada como fotografia licenciada. Identificar no site como imagem ilustrativa gerada por IA.
7. Rever cada imagem para evitar ingredientes errados, anatomia alimentar deformada, texturas artificiais ou apresentação incompatível com a receita.

## Validação e geração
Na raiz do repositório, com Node.js:
```bash
node scripts/validate-recipes.mjs > relatorio-validacao.txt 2>&1
node scripts/build-published-recipes.mjs > relatorio-geracao.txt 2>&1
``
O gerador cria páginas HTML individuais e actualiza o sitemap apenas para receitas aprovadas com proveniência válida. Os relatórios não devem conter segredos.
