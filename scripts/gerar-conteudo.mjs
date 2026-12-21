// Junta os modelos em Markdown num único arquivo que a página lê.
// Uso: node scripts/gerar-conteudo.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const pasta = join(raiz, "modelos");
const modelos = readdirSync(pasta)
  .filter((f) => f.endsWith(".md"))
  .sort()
  .map((arquivo) => ({ arquivo, md: readFileSync(join(pasta, arquivo), "utf8") }));

const saida =
  "// Gerado por scripts/gerar-conteudo.mjs a partir da pasta modelos/. Não edite à mão.\n" +
  "window.KIT = " + JSON.stringify(modelos, null, 2) + ";\n";
writeFileSync(join(raiz, "conteudo.js"), saida);
console.log(`${modelos.length} modelos gravados em conteudo.js`);
