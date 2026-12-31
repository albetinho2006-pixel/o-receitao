import fs from "node:fs";
import path from "node:path";

const batchFiles = [
  "content/recipes-batch-01.json",
  "content/recipes-batch-02.json",
  "content/recipes-batch-03.json"
];
const errors = [];
const warnings = [];
const ids = new Set();
const slugs = new Set();
let total = 0;

for (const file of batchFiles) {
  const fullPath = path.resolve(file);
  if (!fs.existsSync(fullPath)) {
    errors.push(`Ficheiro em falta: ${file}`);
    continue;
  }

  let batch;
  try {
    batch = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  } catch (error) {
    errors.push(`JSON inválido em ${file}: ${error.message}`);
    continue;
  }

  if (batch.project !== "O Receitão") errors.push(`${file}: projeto inesperado`);
  if (batch.published !== false) errors.push(`${file}: um lote editorial tem de permanecer published=false`);
  if (!Array.isArray(batch.recipes)) {
    errors.push(`${file}: campo recipes não é uma lista`);
    continue;
  }

  for (const recipe of batch.recipes) {
    total++;
    const label = recipe.id || recipe.slug || recipe.name || "receita sem identificação";
    for (const field of ["id", "slug", "name", "origin", "category", "difficulty", "description", "source", "imageStatus"]) {
      if (typeof recipe[field] !== "string" || !recipe[field].trim()) {
        errors.push(`${label}: campo ${field} em falta`);
      }
    }
    for (const field of ["servings", "prepMinutes", "cookMinutes", "totalMinutes"]) {
      if (!Number.isFinite(recipe[field]) || recipe[field] < 0) {
        errors.push(`${label}: ${field} inválido`);
      }
    }
    for (const field of ["ingredients", "steps"]) {
      if (!Array.isArray(recipe[field]) || recipe[field].length === 0 || recipe[field].some(x => typeof x !== "string" || !x.trim())) {
        errors.push(`${label}: ${field} vazio ou inválido`);
      }
    }
    if (ids.has(recipe.id)) errors.push(`ID duplicado: ${recipe.id}`);
    if (slugs.has(recipe.slug)) errors.push(`Slug duplicado: ${recipe.slug}`);
    ids.add(recipe.id);
    slugs.add(recipe.slug);

    const image = recipe.image;
    const imageReady = image && image.licenseVerified === true && image.url && image.credit && image.sourceUrl;
    if (!imageReady) warnings.push(`${label}: fotografia/licença/crédito ainda não validados; não publicar`);
    if (recipe.published === true && !imageReady) errors.push(`${label}: publicação bloqueada sem fotografia licenciada e crédito`);
  }
}

console.log("O RECEITÃO · RELATÓRIO DE VALIDAÇÃO");
console.log(`Lotes analisados: ${batchFiles.length}`);
console.log(`Receitas analisadas: ${total}`);
console.log(`IDs únicos: ${ids.size}`);
console.log(`Slugs únicos: ${slugs.size}`);
console.log(`Erros: ${errors.length}`);
console.log(`Avisos editoriais: ${warnings.length}`);
for (const item of errors) console.error(`ERRO: ${item}`);
for (const item of warnings) console.warn(`PENDENTE: ${item}`);
if (errors.length) process.exitCode = 1;
else console.log("Resultado: estrutura válida. Publicação continua bloqueada enquanto houver pendências de imagem.");
