"use strict";

(() => {
  const central = document.getElementById("central-ecoscard");
  const obter = seletor => central.querySelector(seletor);
  const grade = obter(".grade");
  const busca = obter(".busca input");
  const limpar = obter(".busca button");
  const quantidade = obter(".quantidade");
  const janela = obter("dialog");
  const aviso = obter(".aviso");
  const versao = obter("#versao");
  const base = "https://github.com/Ecoscard/ecoscard-downloads/releases/";
  const icone = nome => `<svg class="icone" aria-hidden="true"><use href="#${nome}"/></svg>`;
  const normalizar = valor => valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const tamanho = bytes => bytes < 1000 ? bytes + " B"
    : (bytes / (bytes < 1e6 ? 1000 : 1e6)).toLocaleString("pt-BR", { maximumFractionDigits: 1 })
      + (bytes < 1e6 ? " kB" : " MB");
  let atual;
  let temporizador;

  function arte(item) {
    return `<div class="arte ${item.cor}" aria-hidden="true">
      <span class="produto">
        <img src="assets/${item.marca}.svg" alt="" width="96" height="96">
        ${item.plataforma ? `<img class="plataforma" src="assets/${item.plataforma}.svg" alt="" width="44" height="44">` : ""}
        ${item.selo ? `<svg class="selo"><use href="#${item.selo}"/></svg>` : ""}
      </span>
    </div>`;
  }

  const cartoes = produtos.map(item => {
    const dados = item.paginas
      ? [["manual", item.paginas], ["video", item.tempo]]
      : [["tag", item.versoes[0].versao], ["windows", "Windows x64"]];
    const link = document.createElement("a");
    link.className = "modulo";
    link.href = "#" + item.id;
    link.setAttribute("aria-haspopup", "dialog");
    link.innerHTML = `${arte(item)}
      <div class="resumo">
        <h3>${item.nome} ${icone("direita")}</h3>
        <p>${item.resumo}</p>
        <div class="dados">${dados.map(([simbolo, texto]) => `<span>${icone(simbolo)} ${texto}</span>`).join("")}</div>
      </div>`;
    grade.append(link);
    const termos = normalizar([item.nome, item.resumo, item.produto, item.termos,
      item.paginas ? "treinamento vídeo aula manual PDF MP4 legendas SRT" : "aplicação aplicativo Windows x64 ZIP",
      ...item.versoes.map(v => v.versao)].join(" "));
    return { item, link, termos };
  });

  function filtrar() {
    const termos = normalizar(busca.value.trim()).split(/\s+/);
    let total = 0;
    for (const cartao of cartoes) {
      cartao.link.hidden = !termos.every(t => cartao.termos.includes(t));
      if (!cartao.link.hidden) total++;
    }
    quantidade.textContent = total;
    limpar.hidden = !busca.value;
    grade.hidden = total === 0;
    obter(".vazio").hidden = total !== 0;
    obter(".sr").textContent = total + (total === 1 ? " resultado" : " resultados");
  }

  busca.addEventListener("input", filtrar);
  busca.addEventListener("keydown", evento => {
    if (evento.key !== "Enter" || evento.isComposing) return;
    evento.preventDefault();
    grade.querySelector(".modulo:not([hidden])")?.click();
  });
  function limparBusca() {
    busca.value = "";
    filtrar();
    busca.focus();
  }
  limpar.addEventListener("click", limparBusca);
  obter(".vazio button").addEventListener("click", limparBusca);
  window.addEventListener("pageshow", filtrar);
  filtrar();

  // Algumas versões antigas têm só o PDF ou só o vídeo com as legendas.
  // Usamos a lista de arquivos publicada em cada tag, inclusive para os nomes fora do padrão.
  const tag = edicao => atual.produto + "-" + edicao.versao;
  const urlArquivo = (edicao, arquivo) => base + "download/" + tag(edicao) + "/" + encodeURIComponent(arquivo);
  const tipos = {
    pdf: ["manual", "Manual de referência"], mp4: ["video", "Vídeo de treinamento"],
    srt: ["legendas", "Legendas"], zip: ["pacote", "Pacote para Windows x64"],
    sha256: ["seguro", "Arquivo SHA-256"], ps1: ["manual", "Script do serviço Windows"]
  };

  function principais() {
    const edicao = atual.versoes[0];
    const arquivo = (indice, info) => {
      const [nome] = edicao.arquivos[indice];
      const [simbolo, titulo] = tipos[nome.split(".").pop()];
      return `<a class="linha" href="${urlArquivo(edicao, nome)}" download>
        ${icone(simbolo)}<span>${titulo}<small>${info}</small></span>${icone("baixar")}</a>`;
    };
    if (atual.paginas) {
      return arquivo(0, "PDF · " + atual.paginas) + arquivo(1, "MP4 · " + atual.tempo) + arquivo(2, "SRT · Português");
    }
    const [, bytes, sha] = edicao.arquivos[0];
    return arquivo(0, "ZIP · " + tamanho(bytes) + " · Versão " + edicao.versao) + `
      <button class="linha" type="button" data-copiar="${sha}">
        ${icone("seguro")}<span>Copiar SHA-256<small>${sha.slice(0, 12)}…${sha.slice(-12)}</small></span>${icone("copiar")}
      </button>
      <details>
        <summary class="linha">${icone("livro")}<span>Como instalar<small>Primeiros passos no Windows</small></span>${icone("baixo")}</summary>
        <div class="instrucoes">${atual.instalacao}</div>
      </details>`;
  }

  function listarArquivos() {
    const edicao = atual.versoes[versao.selectedIndex];
    aviso.replaceChildren();
    obter(".itens-versao").innerHTML = edicao.arquivos.map(([nome, bytes, sha]) => {
      const extensao = nome.split(".").pop();
      const titulo = tipos[extensao][1];
      return `<div class="arquivo-versao">
        <a href="${urlArquivo(edicao, nome)}" download aria-label="Baixar ${nome}">
          ${titulo} · ${extensao.toUpperCase()} · ${tamanho(bytes)} ${icone("baixar")}
        </a>
        <div class="codigo">
          <code>${sha}</code>
          <button type="button" data-copiar="${sha}" aria-label="Copiar SHA-256 de ${nome}">${icone("copiar")}</button>
        </div>
      </div>`;
    }).join("");
    obter(".notas").href = base + "tag/" + tag(edicao);
  }

  function mudarTela(historico) {
    obter(".principal").hidden = historico;
    obter(".edicoes").hidden = !historico;
    aviso.replaceChildren();
    if (historico) listarArquivos();
    obter(".dentro").scrollTop = 0;
    (historico ? versao : obter(".historico")).focus({ preventScroll: true });
  }

  versao.addEventListener("change", listarArquivos);
  obter(".historico").addEventListener("click", () => mudarTela(true));
  obter(".voltar").addEventListener("click", () => mudarTela(false));
  janela.addEventListener("click", async evento => {
    const botao = evento.target.closest("[data-copiar]");
    if (!botao) return;
    const hash = botao.dataset.copiar;
    clearTimeout(temporizador);
    try {
      await navigator.clipboard.writeText(hash);
      aviso.textContent = "SHA-256 copiado.";
      temporizador = setTimeout(() => aviso.replaceChildren(), 2500);
    } catch {
      const codigo = document.createElement("code");
      codigo.textContent = hash;
      aviso.replaceChildren("Selecione o código abaixo para copiar.", codigo);
    }
    aviso.scrollIntoView({ block: "nearest" });
  });

  function abrir(item) {
    atual = item;
    obter("dialog .arte").outerHTML = arte(item);
    obter("dialog h2").textContent = item.nome;
    obter("dialog p").textContent = item.resumo;
    obter(".arquivos").innerHTML = principais();
    obter(".principal").hidden = false;
    obter(".edicoes").hidden = true;
    aviso.replaceChildren();
    versao.replaceChildren(...item.versoes.map(({ versao }, i) => {
      const rotulo = versao.endsWith("-private-label")
        ? versao.split("-")[0] + " · Private Label (prévia de laboratório)"
        : versao + (i === 0 ? " · Atual" : "");
      return new Option(rotulo, versao);
    }));
    obter(".arquivos details")?.addEventListener("toggle", evento => {
      if (evento.target.open) evento.target.scrollIntoView({ block: "nearest" });
    });
    if (!janela.open) janela.showModal();
    obter(".dentro").scrollTop = 0;
  }

  // O fragmento permite que um link do README já abra o produto correto.
  function sincronizar() {
    const destino = cartoes.find(c => "#" + c.item.id === location.hash);
    if (destino) abrir(destino.item);
    else if (janela.open) janela.close();
  }

  function fechar() {
    janela.close();
    if (history.state?.download === location.hash) history.back();
    else history.replaceState(null, "", location.href.split("#")[0]);
  }

  grade.addEventListener("click", evento => {
    const link = evento.target.closest(".modulo");
    if (!link || evento.altKey || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    history.pushState({ download: link.hash }, "", link.hash);
    sincronizar();
  });
  janela.addEventListener("cancel", evento => {
    evento.preventDefault();
    fechar();
  });
  obter(".fechar").addEventListener("click", fechar);
  janela.addEventListener("click", evento => {
    if (evento.target !== janela) return;
    const r = janela.getBoundingClientRect();
    if (evento.clientX < r.left || evento.clientX > r.right || evento.clientY < r.top || evento.clientY > r.bottom) fechar();
  });
  window.addEventListener("hashchange", sincronizar);
  sincronizar();
})();
