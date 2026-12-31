# O Receitão

Website inicial de receitas com identidade editorial premium e interface responsiva.

## Funcionalidades
- Layout responsivo para telemóvel e computador.
- Pesquisa por nome, descrição, ingrediente e categoria.
- Filtros de receitas.
- Fotografias culinárias servidas pelo Unsplash.
- Detalhe com ingredientes e preparação.
- Favoritos guardados localmente no navegador.

## Fotografias e publicação
As imagens desta versão são fotografias servidas pelo Unsplash. Antes do lançamento comercial, confirmar individualmente origem, licença aplicável, disponibilidade e correspondência de cada fotografia com a receita. Substituir qualquer imagem que não represente corretamente o prato. Quando não existir fotografia real adequada e com licença confirmada, pode ser usada uma imagem gerada por IA, desde que seja identificada como ilustrativa e nunca apresentada como fotografia real.

## Antes do lançamento público
- Rever e testar receitas, quantidades e tempos.
- Validar fotografias e licenças.
- Criar páginas individuais indexáveis, SEO e dados estruturados.
- Acrescentar privacidade, cookies, contacto e termos.
- Integrar AdSense após cumprir os requisitos e ter conteúdo suficiente.
- Testar acessibilidade, desempenho e dispositivos.

Esta é uma base inicial, não uma versão final pronta para monetização.

## Fotografia e fontes (versão de desenvolvimento)

As fotografias atualmente usadas são imagens alojadas em `images.unsplash.com`, escolhidas para corresponder melhor aos pratos:
- Arroz com frango: Claudio Schwarz — https://unsplash.com/photos/a-bowl-filled-with-rice-and-meat-on-top-of-a-table-QO6xesth1js
- Massa cremosa: pesquisa de fotografias Unsplash — https://unsplash.com/s/photos/creamy-pasta
- Ovos: Amirali Mirhashemian — https://unsplash.com/photos/egg-omelet-4gmBIFraSuE
- Feijão em tomate: Tommao Wang — https://unsplash.com/photos/white-beans-in-tomato-sauce-served-in-a-white-bowl-IcSyeAnOj6k
- Peixe assado: pesquisa de fotografias Unsplash — https://unsplash.com/s/photos/roasted-fish
- Panquecas: Sam Moghadam Khamseh — https://unsplash.com/photos/pancakes-with-strawberries-and-blueberries-on-top-yxZSAjyToP4

Antes de produção, verificar cada imagem individualmente, confirmar correspondência visual, licença e atribuição aplicável. Os links de pesquisa são referências temporárias de seleção, não confirmação da fotografia final.


## Páginas individuais e SEO

- Cada uma das seis receitas iniciais tem uma página HTML própria em `receitas/`.
- As páginas incluem título, descrição, conteúdo visível e dados estruturados `Recipe` em JSON-LD.
- `receitas/index.html` funciona como índice navegável para o catálogo.
- Os cartões da página inicial ligam diretamente às páginas completas; a pré-visualização em modal continua disponível.
- `robots.txt` permite a indexação pública e aponta para `sitemap.xml`.
- `sitemap.xml` lista a página inicial, o catálogo e as seis receitas.
- A página inicial, o catálogo e as páginas de receita incluem URLs canónicas no domínio de produção gratuito `o-receitao.vercel.app`; podem ser atualizadas se for ligado um domínio próprio.

## Estado de validação

As alterações foram publicadas no branch `main`. Os ficheiros foram relidos através do GitHub para confirmar a presença das páginas, ligações e dados estruturados. Verificação em navegador real após a correção do JavaScript: 6 cartões renderizados; pesquisa por `frango` devolve 1 resultado; filtro `Rápidas` devolve 3; favoritos persistem após recarregar; modal abre e fecha; viewport de 390 px sem overflow horizontal. As seis imagens das receitas responderam ao teste de carregamento direto. As páginas públicas de receita, o catálogo, `robots.txt` e `sitemap.xml` foram verificados com HTTP 200; o mapa do site encontrou as seis páginas individuais. A grelha de seis fotografias foi inspecionada visualmente num navegador de computador e as imagens são coerentes com os pratos apresentados. Os nomes dos fotógrafos e páginas-fonte específicas da massa cremosa e do peixe ainda precisam de confirmação; mantêm-se créditos genéricos temporários. Os testes em vários dispositivos físicos continuam pendentes.
