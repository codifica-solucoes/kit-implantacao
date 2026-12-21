/*
 * Kit de implantação
 * Desenha cada modelo da pasta modelos/ (via conteudo.js), monta o sumário,
 * salva as listas marcadas no navegador e permite copiar os modelos de e-mail.
 */
(function () {
  "use strict";

  const CHAVE = "kit-implantacao-marcacoes";
  const area = document.getElementById("modelos");
  const sumario = document.getElementById("sumario");

  let marcacoes = {};
  try {
    marcacoes = JSON.parse(localStorage.getItem(CHAVE)) || {};
  } catch (e) {
    marcacoes = {};
  }
  function salvar() {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(marcacoes));
    } catch (e) {
      /* sem armazenamento: as marcações valem só até fechar a página */
    }
  }

  const secoes = window.KIT.map((modelo) => {
    const titulo = (modelo.md.match(/^#\s+(.+)$/m) || [, modelo.arquivo])[1];
    const id = window.Markdown.slug(titulo);

    const secao = document.createElement("section");
    secao.className = "modelo";
    secao.id = id;
    secao.setAttribute("aria-labelledby", `${id}-titulo`);

    const cab = document.createElement("div");
    cab.className = "modelo__cab";
    const baixar = document.createElement("a");
    baixar.className = "modelo__baixar";
    baixar.href = `modelos/${modelo.arquivo}`;
    baixar.setAttribute("download", modelo.arquivo);
    baixar.textContent = "Baixar em Markdown";
    cab.append(baixar);

    const corpo = document.createElement("div");
    corpo.className = "modelo__corpo";
    corpo.innerHTML = window.Markdown.render(modelo.md, { prefixo: id });
    const h1 = corpo.querySelector("h1");
    if (h1) h1.id = `${id}-titulo`;

    secao.append(cab, corpo);
    area.append(secao);

    // Listas de tarefas: cada caixa ganha uma chave estável e volta marcada se já estava.
    const caixas = [...corpo.querySelectorAll(".tarefas input[type=checkbox]")];
    caixas.forEach((cx, k) => {
      const chave = `${id}:${k}`;
      cx.dataset.chave = chave;
      if (marcacoes[chave]) cx.checked = true;
      cx.addEventListener("change", () => {
        if (cx.checked) marcacoes[chave] = 1;
        else delete marcacoes[chave];
        salvar();
        atualizarProgresso();
      });
    });

    // Modelos de e-mail: botão para copiar o texto.
    corpo.querySelectorAll("blockquote").forEach((bq) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "copiar";
      botao.textContent = "Copiar texto";
      botao.addEventListener("click", async () => {
        const texto = bq.innerText.replace(/\n{3,}/g, "\n\n").trim();
        try {
          await navigator.clipboard.writeText(texto);
          botao.textContent = "Copiado";
        } catch (e) {
          botao.textContent = "Não deu para copiar";
        }
        setTimeout(() => (botao.textContent = "Copiar texto"), 2000);
      });
      bq.after(botao);
    });

    // Sumário
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#${id}`;
    const nome = document.createElement("span");
    nome.className = "sumario__nome";
    nome.textContent = titulo;
    const prog = document.createElement("span");
    prog.className = "sumario__prog";
    a.append(nome, prog);
    li.append(a);
    sumario.append(li);

    return { id, caixas, prog, link: a };
  });

  function atualizarProgresso() {
    secoes.forEach((s) => {
      if (!s.caixas.length) {
        s.prog.textContent = "";
        return;
      }
      const feitos = s.caixas.filter((c) => c.checked).length;
      s.prog.textContent = `${feitos}/${s.caixas.length}`;
      s.prog.classList.toggle("sumario__prog--completo", feitos === s.caixas.length);
      s.prog.setAttribute("aria-label", `${feitos} de ${s.caixas.length} itens marcados`);
    });
  }

  // Destaca no sumário a seção que está na tela.
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (!e.isIntersecting) return;
          secoes.forEach((s) => s.link.removeAttribute("aria-current"));
          const s = secoes.find((x) => x.id === e.target.id);
          if (s) s.link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    secoes.forEach((s) => obs.observe(document.getElementById(s.id)));
  }

  document.getElementById("imprimir").addEventListener("click", () => window.print());
  document.getElementById("limpar").addEventListener("click", () => {
    marcacoes = {};
    salvar();
    secoes.forEach((s) => s.caixas.forEach((c) => (c.checked = false)));
    atualizarProgresso();
  });

  atualizarProgresso();
})();
