/*
 * Conversor de Markdown pequeno, feito para os modelos deste kit.
 * Cobre títulos, parágrafos, listas, listas de tarefas, tabelas, citações e
 * marcações simples (negrito, itálico e código). Todo texto é escapado.
 */
(function () {
  "use strict";

  function escapar(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function inline(s) {
    return escapar(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/(^|[\s(])_([^_]+)_(?=[\s).,;:!?]|$)/g, "$1<em>$2</em>")
      .replace(/\[([^\]]+)\]/g, '<span class="campo">[$1]</span>');
  }

  function slug(s) {
    return s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  /*
   * opcoes.quebras: mantém as quebras de linha dentro dos parágrafos (usado nas citações).
   * opcoes.prefixo: prefixo dos ids dos títulos.
   */
  function render(md, opcoes) {
    const op = opcoes || {};
    const linhas = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let i = 0;

    const eTabela = (l) => /^\s*\|.*\|\s*$/.test(l);
    const eLista = (l) => /^\s*[-*]\s+/.test(l);
    const eNumerada = (l) => /^\s*\d+\.\s+/.test(l);
    const eTitulo = (l) => /^#{1,4}\s/.test(l);
    const eCitacao = (l) => /^\s*>/.test(l);
    const eBloco = (l) => !l.trim() || eTabela(l) || eLista(l) || eNumerada(l) || eTitulo(l) || eCitacao(l) || /^---\s*$/.test(l);

    while (i < linhas.length) {
      const l = linhas[i];

      if (!l.trim()) {
        i++;
        continue;
      }

      if (/^---\s*$/.test(l)) {
        html.push("<hr>");
        i++;
        continue;
      }

      const t = l.match(/^(#{1,4})\s+(.*)$/);
      if (t) {
        const nivel = t[1].length;
        const id = (op.prefixo ? op.prefixo + "-" : "") + slug(t[2]);
        html.push(`<h${nivel} id="${id}">${inline(t[2])}</h${nivel}>`);
        i++;
        continue;
      }

      if (eCitacao(l)) {
        const bloco = [];
        while (i < linhas.length && eCitacao(linhas[i])) {
          bloco.push(linhas[i].replace(/^\s*>\s?/, ""));
          i++;
        }
        html.push(`<blockquote>${render(bloco.join("\n"), { quebras: true })}</blockquote>`);
        continue;
      }

      if (eTabela(l)) {
        const bloco = [];
        while (i < linhas.length && eTabela(linhas[i])) {
          bloco.push(linhas[i]);
          i++;
        }
        const celulas = (linha) =>
          linha
            .trim()
            .replace(/^\||\|$/g, "")
            .split("|")
            .map((c) => c.trim());
        const cab = celulas(bloco[0]);
        const corpo = bloco.slice(2).map(celulas);
        html.push(
          '<div class="tabela-rolagem"><table><thead><tr>' +
            cab.map((c) => `<th scope="col">${inline(c)}</th>`).join("") +
            "</tr></thead><tbody>" +
            corpo
              .map(
                (r) =>
                  "<tr>" +
                  r.map((c, k) => (k === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${c ? inline(c) : '<span class="vazio" aria-label="em branco"></span>'}</td>`)).join("") +
                  "</tr>"
              )
              .join("") +
            "</tbody></table></div>"
        );
        continue;
      }

      if (eLista(l)) {
        const itens = [];
        while (i < linhas.length && eLista(linhas[i])) {
          itens.push(linhas[i].replace(/^\s*[-*]\s+/, ""));
          i++;
        }
        const tarefas = itens.every((x) => /^\[( |x)\]\s/i.test(x));
        if (tarefas) {
          html.push(
            '<ul class="tarefas">' +
              itens
                .map((x) => {
                  const feito = /^\[x\]/i.test(x);
                  const texto = x.replace(/^\[( |x)\]\s+/i, "");
                  return `<li><label><input type="checkbox"${feito ? " checked" : ""}><span>${inline(texto)}</span></label></li>`;
                })
                .join("") +
              "</ul>"
          );
        } else {
          html.push("<ul>" + itens.map((x) => `<li>${inline(x)}</li>`).join("") + "</ul>");
        }
        continue;
      }

      if (eNumerada(l)) {
        const itens = [];
        while (i < linhas.length && eNumerada(linhas[i])) {
          itens.push(linhas[i].replace(/^\s*\d+\.\s+/, ""));
          i++;
        }
        html.push("<ol>" + itens.map((x) => `<li>${inline(x)}</li>`).join("") + "</ol>");
        continue;
      }

      const paragrafo = [];
      while (i < linhas.length && !eBloco(linhas[i])) {
        paragrafo.push(linhas[i].trim());
        i++;
      }
      html.push(`<p>${paragrafo.map(inline).join(op.quebras ? "<br>" : " ")}</p>`);
    }

    return html.join("\n");
  }

  window.Markdown = { render, slug };
})();
