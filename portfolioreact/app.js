(function () {
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;

  /* ---------- Dados (genéricos) ---------- */
  var aluno = {
    nome: "Carmino",
    curso: "Engenharia da Computação",
    instituicao: "Universidade Federal Exemplo",
    semestre: "2º semestre",
    email: "carmino@exemplo.edu.br"
  };

  var linguagens = [
    { nome: "Python", valor: 85 },
    { nome: "C / C++", valor: 78 },
    { nome: "Java", valor: 70 },
    { nome: "JavaScript", valor: 58 },
    { nome: "SQL", valor: 52 },
    { nome: "React", valor: 22 }
  ];

  var disciplinas = [
    { sem: "1º semestre", nome: "Cálculo I", nota: "8,5" },
    { sem: "2º semestre", nome: "Algoritmos e Estruturas de Dados", nota: "9,2" },
    { sem: "3º semestre", nome: "Circuitos Digitais", nota: "8,8" },
    { sem: "4º semestre", nome: "Arquitetura de Computadores", nota: "9,0" },
    { sem: "5º semestre", nome: "Sistemas Operacionais", nota: "8,4" },
    { sem: "6º semestre", nome: "Redes de Computadores", nota: "8,9" }
  ];

  var projetos = [
    { titulo: "Estação meteorológica IoT", tipo: "Hardware",
      desc: "Sensores de temperatura e umidade com ESP32 enviando dados por MQTT.",
      tags: ["C++", "ESP32", "MQTT"] },
    { titulo: "Simulador de escalonamento", tipo: "Software",
      desc: "Compara algoritmos de escalonamento de processos com gráficos de desempenho.",
      tags: ["Python", "Sistemas Operacionais"] },
    { titulo: "Controle de estoque do laboratório", tipo: "Software",
      desc: "Aplicação web simples para registrar empréstimo de componentes.",
      tags: ["JavaScript", "SQL", "React"] },
    { titulo: "Processador de 8 bits em FPGA", tipo: "Hardware",
      desc: "Projeto de um processador didático com conjunto de instruções reduzido.",
      tags: ["VHDL", "FPGA"] }
  ];

  var trajetoria = [
    { ano: "2021", titulo: "Ingresso no curso", info: "Início da graduação em Engenharia da Computação." },
    { ano: "2022", titulo: "Monitoria de Algoritmos", info: "Apoio a turmas de primeiro ano em laboratório." },
    { ano: "2023", titulo: "Iniciação científica", info: "Pesquisa em sistemas embarcados de baixo consumo." },
    { ano: "2024", titulo: "Estágio em desenvolvimento", info: "Manutenção de serviços internos em Java e SQL." }
  ];

  /* ---------- Componentes ---------- */
  function Nav() {
    var links = [["Linguagens", "#linguagens"], ["Disciplinas", "#disciplinas"],
                 ["Projetos", "#projetos"], ["Trajetória", "#trajetoria"], ["Contato", "#contato"]];
    return h("header", { className: "nav" },
      h("div", { className: "container" },
        h("strong", null, aluno.nome),
        h("nav", { "aria-label": "Principal" },
          h("ul", null, links.map(function (l) {
            return h("li", { key: l[0] }, h("a", { href: l[1] }, l[0]));
          })))));
  }

  function Hero() {
    var stats = [["2º", "semestre"], ["8,8", "média geral"], ["4", "projetos"]];
    return h("div", { className: "hero container" },
      h("h1", null, aluno.nome),
      h("p", { className: "role" },
        "Estudante de " + aluno.curso + ", interessado em sistemas embarcados, redes e desenvolvimento de software."),
      h("p", { className: "meta" }, aluno.instituicao + " · " + aluno.semestre),
      h("div", { className: "hero-stats" }, stats.map(function (s) {
        return h("div", { key: s[1] }, h("b", null, s[0]), h("span", null, s[1]));
      })));
  }

  function Linguagens() {
    var _a = useState(false), ligado = _a[0], setLigado = _a[1];
    useEffect(function () {
      var t = setTimeout(function () { setLigado(true); }, 100);
      return function () { clearTimeout(t); };
    }, []);
    var menor = Math.min.apply(null, linguagens.map(function (l) { return l.valor; }));
    return h("section", { id: "linguagens" },
      h("div", { className: "container" },
        h("h2", null, "Linguagens de programação"),
        linguagens.map(function (l) {
          return h("div", { key: l.nome, className: "lang" + (l.valor === menor ? " lowest" : "") },
            h("span", null, l.nome),
            h("div", { className: "bar", role: "img", "aria-label": l.nome + " " + l.valor + "%" },
              h("div", { className: "fill", style: { width: ligado ? l.valor + "%" : "0%" } })),
            h("output", null, l.valor + "%"));
        }),
        h("p", { className: "note" }, "Percentuais estimados de domínio e tempo de uso. React é a tecnologia mais recente na minha rotina.")));
  }

  function Disciplinas() {
    return h("section", { id: "disciplinas" },
      h("div", { className: "container" },
        h("h2", null, "Disciplinas cursadas"),
        h("div", { className: "courses" }, disciplinas.map(function (d) {
          return h("article", { key: d.nome, className: "course" },
            h("small", null, d.sem),
            h("h3", null, d.nome),
            h("p", null, "Nota final: " + d.nota));
        }))));
  }

  function Projetos() {
    var _a = useState("Todos"), filtro = _a[0], setFiltro = _a[1];
    var opcoes = ["Todos", "Software", "Hardware"];
    var lista = projetos.filter(function (p) { return filtro === "Todos" || p.tipo === filtro; });
    return h("section", { id: "projetos" },
      h("div", { className: "container" },
        h("h2", null, "Projetos acadêmicos"),
        h("div", { className: "filters" }, opcoes.map(function (o) {
          return h("button", { key: o, type: "button", "aria-pressed": filtro === o,
                               onClick: function () { setFiltro(o); } }, o);
        })),
        h("div", { className: "projects" }, lista.map(function (p) {
          return h("article", { key: p.titulo, className: "project" },
            h("h3", null, p.titulo),
            h("p", null, p.desc),
            h("div", { className: "tags" }, p.tags.map(function (t) { return h("span", { key: t }, t); })));
        }))));
  }

  function Trajetoria() {
    return h("section", { id: "trajetoria" },
      h("div", { className: "container" },
        h("h2", null, "Trajetória acadêmica"),
        h("ol", { className: "timeline" }, trajetoria.map(function (t) {
          return h("li", { key: t.ano },
            h("b", null, t.titulo),
            h("span", null, t.ano),
            h("p", null, t.info));
        }))));
  }

  function Contato() {
    return h("section", { id: "contato", className: "contact" },
      h("div", { className: "container" },
        h("h2", null, "Contato"),
        h("p", null, "Escreva para ", h("a", { href: "mailto:" + aluno.email }, aluno.email), ".")));
  }

  function App() {
    return h(React.Fragment, null,
      h(Nav), h("main", null, h(Hero), h(Linguagens), h(Disciplinas), h(Projetos), h(Trajetoria), h(Contato)),
      h("footer", null, h("div", { className: "container" }, "© 2026 " + aluno.nome + " · Dados ilustrativos")));
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
