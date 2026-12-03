(function () {
  "use strict";
  var G = window.GUIA;
  var secoes = G.secoes;
  var elAbas = document.getElementById("lista-abas");
  var elSecao = document.getElementById("secao");
  var elRes = document.getElementById("resultados");
  var campo = document.getElementById("campo-busca");
  document.getElementById("data-atualizacao").textContent = G.atualizado;

  // ---------- utilidades ----------
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function semAcento(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function semMarcas(s) { return String(s).replace(/\*\*/g, "").replace(/`/g, ""); }
  // **negrito** e `CÓDIGO`
  function fmt(s) {
    return esc(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, function (_, c) {
        return '<code class="cod" title="Buscar ' + c + '" tabindex="0" data-busca="' + c + '">' + c + "</code>";
      });
  }

  // ---------- índice de busca ----------
  var indice = [];
  secoes.forEach(function (s) {
    var sub = "";
    indice.push({ secao: s.id, onde: s.aba, sub: "", texto: s.titulo + " — " + s.resumo, alvo: s.id + "-topo" });
    s.blocos.forEach(function (b, i) {
      var base = s.id + "-b" + i;
      if (b.h) { sub = b.h; indice.push({ secao: s.id, onde: s.aba, sub: "", texto: b.h, alvo: base }); }
      else if (b.p) indice.push({ secao: s.id, onde: s.aba, sub: sub, texto: b.p, alvo: base });
      else if (b.nota) indice.push({ secao: s.id, onde: s.aba, sub: sub, texto: b.nota, alvo: base });
      else if (b.lista || b.passos) (b.lista || b.passos).forEach(function (t, j) {
        indice.push({ secao: s.id, onde: s.aba, sub: sub, texto: t, alvo: base + "-" + j });
      });
      else if (b.tabela) b.tabela.linhas.forEach(function (l, j) {
        indice.push({ secao: s.id, onde: s.aba, sub: sub, texto: l.join(" — "), alvo: base + "-" + j });
      });
    });
  });
  indice.forEach(function (e) { e.norm = semAcento(semMarcas(e.texto + " " + e.sub + " " + e.onde)); });

  function buscar(q) {
    var termos = semAcento(q).split(/\s+/).filter(Boolean);
    if (!termos.length) return [];
    var achados = [];
    indice.forEach(function (e) {
      var ok = termos.every(function (t) { return e.norm.indexOf(t) !== -1; });
      if (!ok) return;
      var pontos = 0;
      var txt = semAcento(semMarcas(e.texto));
      termos.forEach(function (t) {
        if (new RegExp("(^|[^a-z0-9])" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "([^a-z0-9]|$)").test(txt)) pontos += 3;
        if (txt.indexOf(t) === 0) pontos += 2;
        if (txt.indexOf(t) !== -1) pontos += 1;
      });
      achados.push({ e: e, p: pontos });
    });
    achados.sort(function (a, b) { return b.p - a.p; });
    return achados.map(function (a) { return a.e; });
  }

  function destacar(textoHtml, q) {
    var termos = semAcento(q).split(/\s+/).filter(function (t) { return t.length > 1; });
    if (!termos.length) return textoHtml;
    // destaca só fora das tags
    return textoHtml.replace(/>([^<]+)</g, function (m, trecho) {
      return ">" + marcar(trecho, termos) + "<";
    });
  }
  function marcar(trecho, termos) {
    var norm = semAcento(trecho);
    var marcas = [];
    termos.forEach(function (t) {
      var i = 0;
      while ((i = norm.indexOf(t, i)) !== -1) { marcas.push([i, i + t.length]); i += t.length; }
    });
    if (!marcas.length) return trecho;
    marcas.sort(function (a, b) { return a[0] - b[0]; });
    var out = "", pos = 0;
    marcas.forEach(function (m) {
      if (m[0] < pos) return;
      out += trecho.slice(pos, m[0]) + "<mark>" + trecho.slice(m[0], m[1]) + "</mark>";
      pos = m[1];
    });
    return out + trecho.slice(pos);
  }

  // ---------- abas ----------
  elAbas.innerHTML = secoes.map(function (s) {
    return '<li role="presentation"><button role="tab" type="button" id="aba-' + s.id +
      '" aria-controls="conteudo" data-secao="' + s.id + '">' + esc(s.aba) + "</button></li>";
  }).join("");
  elAbas.addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-secao]");
    if (b) irPara(b.dataset.secao);
  });

  // ---------- render ----------
  function blocoHtml(s, b, i) {
    var id = s.id + "-b" + i;
    if (b.h) return '<h2 id="' + id + '">' + esc(b.h) + "</h2>";
    if (b.p) return '<p id="' + id + '">' + fmt(b.p) + "</p>";
    if (b.nota) return '<div class="nota" id="' + id + '" role="note"><p>' + fmt(b.nota) + "</p></div>";
    if (b.lista || b.passos) {
      var tag = b.lista ? "ul" : "ol";
      return "<" + tag + ' id="' + id + '">' + (b.lista || b.passos).map(function (t, j) {
        return '<li id="' + id + "-" + j + '">' + fmt(t) + "</li>";
      }).join("") + "</" + tag + ">";
    }
    if (b.tabela) {
      var cols = b.tabela.cols;
      return '<div class="tabela-caixa" id="' + id + '"><table><thead><tr>' +
        cols.map(function (c) { return '<th scope="col">' + esc(c) + "</th>"; }).join("") +
        "</tr></thead><tbody>" +
        b.tabela.linhas.map(function (l, j) {
          return '<tr id="' + id + "-" + j + '">' + l.map(function (c, k) {
            return '<td data-col="' + esc(cols[k]) + '">' + fmt(c) + "</td>";
          }).join("") + "</tr>";
        }).join("") + "</tbody></table></div>";
    }
    return "";
  }

  function renderSecao(id) {
    var s = secoes.filter(function (x) { return x.id === id; })[0] || secoes[0];
    var cabeca = '<header class="secao-cabeca" id="' + s.id + '-topo"><h1 class="entra">' + esc(s.titulo) +
      '</h1><p class="resumo entra entra-2">' + fmt(s.resumo) + "</p></header>";
    var corpo;
    if (s.id === "inicio") {
      var mapa = secoes.slice(1).map(function (x) {
        return '<li><button type="button" data-secao="' + x.id + '">' + esc(x.aba) +
          "<span>" + esc(x.resumo.split(/[.:]/)[0]) + "</span></button></li>";
      }).join("");
      corpo = '<div class="inicio-grade entra entra-3"><div>' +
        s.blocos.map(function (b, i) { return blocoHtml(s, b, i); }).join("") +
        '</div><aside class="inicio-mapa" aria-labelledby="t-mapa"><h2 id="t-mapa">Todas as seções</h2><ul class="mapa-menus">' +
        mapa + "</ul></aside></div>";
    } else {
      corpo = '<div class="entra entra-3">' + s.blocos.map(function (b, i) { return blocoHtml(s, b, i); }).join("") + "</div>";
    }
    elSecao.innerHTML = cabeca + corpo;
    Array.prototype.forEach.call(elAbas.querySelectorAll("button"), function (b) {
      var sel = b.dataset.secao === s.id;
      b.setAttribute("aria-selected", sel ? "true" : "false");
      b.tabIndex = sel ? 0 : -1;
      if (sel) b.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    document.title = (s.id === "inicio" ? "" : s.aba + " · ") + "Guia do Lumina ERP";
    return s;
  }

  var atual = null;
  function irPara(id, alvo) {
    limparBusca();
    if (location.hash.slice(1) !== id) history.pushState(null, "", "#" + id);
    var s = renderSecao(id);
    atual = s.id;
    if (alvo) {
      var el = document.getElementById(alvo);
      if (el) {
        el.scrollIntoView({ block: "center" });
        el.classList.remove("alvo"); void el.offsetWidth;
        el.classList.add(el.tagName === "TR" ? "alvo" : "alvo");
        if (el.tagName !== "TR") { el.style.transition = "background 2s"; el.style.background = "#fff7c2"; setTimeout(function () { el.style.background = ""; }, 1200); }
      }
    } else {
      window.scrollTo(0, 0);
    }
  }

  elSecao.addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-secao]");
    if (b) { irPara(b.dataset.secao); return; }
    var c = ev.target.closest("code[data-busca]");
    if (c) { campo.value = c.dataset.busca; mostrarBusca(c.dataset.busca); campo.focus(); }
  });
  elSecao.addEventListener("keydown", function (ev) {
    var c = ev.target.closest && ev.target.closest("code[data-busca]");
    if (c && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); c.click(); }
  });

  // teclas nas abas
  elAbas.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
    var ids = secoes.map(function (s) { return s.id; });
    var i = ids.indexOf(atual) + (ev.key === "ArrowRight" ? 1 : -1);
    i = (i + ids.length) % ids.length;
    irPara(ids[i]);
    document.getElementById("aba-" + ids[i]).focus();
  });

  // ---------- busca ----------
  function limparBusca() { elRes.hidden = true; elRes.innerHTML = ""; elSecao.hidden = false; }
  function mostrarBusca(q) {
    q = q.trim();
    if (!q) { limparBusca(); return; }
    var r = buscar(q);
    elSecao.hidden = true;
    elRes.hidden = false;
    if (!r.length) {
      elRes.innerHTML = '<h1>Nada encontrado para “' + esc(q) + '”</h1><div class="vazio"><p>Tente outra palavra, só o começo dela ou o código da tela (ex.: PEDLST, CCO, FRNDIR). A busca ignora acentos e maiúsculas.</p></div>';
      return;
    }
    var max = 60;
    elRes.innerHTML = '<h1>Resultados para “' + esc(q) + '”</h1><p class="contagem">' + r.length +
      (r.length === 1 ? " trecho encontrado" : " trechos encontrados") + (r.length > max ? ", mostrando os " + max + " primeiros" : "") +
      '. Clique para abrir no lugar.</p><ul class="lista-resultados">' +
      r.slice(0, max).map(function (e, i) {
        var onde = e.onde + (e.sub ? " › " + e.sub : "");
        return '<li><button type="button" data-i="' + i + '"><span class="res-onde">' + esc(onde) +
          '</span><span class="res-texto">' + destacar(">" + fmt(e.texto) + "<", q).slice(1, -1) + "</span></button></li>";
      }).join("") + "</ul>";
    elRes._r = r;
  }
  elRes.addEventListener("click", function (ev) {
    var b = ev.target.closest("button[data-i]");
    if (!b) return;
    var e = elRes._r[+b.dataset.i];
    campo.value = "";
    irPara(e.secao, e.alvo);
  });

  var tempo;
  campo.addEventListener("input", function () {
    clearTimeout(tempo);
    tempo = setTimeout(function () { mostrarBusca(campo.value); }, 90);
  });
  campo.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") { campo.value = ""; limparBusca(); campo.blur(); }
    if (ev.key === "Enter") {
      var primeiro = elRes.querySelector("button[data-i]");
      if (primeiro) primeiro.click();
    }
    if (ev.key === "ArrowDown") {
      var p = elRes.querySelector("button[data-i]");
      if (p) { ev.preventDefault(); p.focus(); }
    }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "/" && document.activeElement !== campo && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
      ev.preventDefault(); campo.focus();
    }
  });

  // ---------- rotas ----------
  function porHash() {
    var id = location.hash.slice(1);
    var existe = secoes.some(function (s) { return s.id === id; });
    var s = renderSecao(existe ? id : "inicio");
    atual = s.id;
    limparBusca();
  }
  window.addEventListener("popstate", porHash);
  porHash();
  // link direto para uma busca: ?q=distrato
  var qInicial = new URLSearchParams(location.search).get("q");
  if (qInicial) { campo.value = qInicial; mostrarBusca(qInicial); }
  if (window.matchMedia("(max-width: 640px)").matches) campo.placeholder = "Buscar tela, código ou assunto";
})();
