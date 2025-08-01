
// ==============================
// Simulador de Provas - 5ª Série
// ==============================

const app = document.getElementById("app");

const questoesPorMateria = {
  matematica: {
    fracoes: [
      {
        enunciado: "Qual fração representa a parte pintada? 🟪⬜⬜⬜⬜",
        alternativas: ["1/4", "1/2", "1/3", "2/4"],
        correta: 0,
        explicacao: "A figura mostra 1 de 4 partes pintadas. Isso é 1/4."
      },
      {
        enunciado: "Qual é a fração equivalente a 2/4?",
        alternativas: ["1/2", "1/3", "2/6", "3/4"],
        correta: 0,
        explicacao: "2/4 simplifica para 1/2."
      },
      {
        enunciado: "Converta o número misto 1 3/4 para fração imprópria:",
        alternativas: ["7/4", "5/4", "4/7", "3/4"],
        correta: 0,
        explicacao: "1 inteiro = 4/4. 4/4 + 3/4 = 7/4."
      },
      {
        enunciado: "Quanto é 1/2 + 1/4?",
        alternativas: ["2/6", "3/4", "2/4", "1/3"],
        correta: 1,
        explicacao: "1/2 = 2/4. 2/4 + 1/4 = 3/4."
      },
      {
        enunciado: "Qual fração é maior: 2/3 ou 3/5?",
        alternativas: ["2/3", "3/5", "são iguais", "não é possível comparar"],
        correta: 0,
        explicacao: "2/3 ≈ 0.666, 3/5 = 0.6. 2/3 é maior."
      }
    ]
  }
};

function embaralhar(array) {
  return array.sort(() => Math.random() - 0.5);
}

function gerarProvaAleatoria(quantidade = 3, materiaSelecionada = "matematica", topico = "fracoes") {
  const questoes = questoesPorMateria[materiaSelecionada][topico];
  const prova = embaralhar(questoes).slice(0, quantidade);
  app.innerHTML = `<h2>🎓 Prova Aleatória</h2>`;
  prova.forEach((q, i) => {
    app.innerHTML += `
      <div class="questao">
        <p><b>Q${i + 1}:</b> ${q.enunciado}</p>
        ${q.alternativas.map((alt, idx) => `
          <label><input type="radio" name="q${i}" value="${idx}"> ${alt}</label><br>
        `).join("")}
        <div class="explicacao" id="exp${i}" style="display:none">📘 ${q.explicacao}</div>
        <hr>
      </div>`;
  });
  app.innerHTML += `<button onclick="corrigirProva()">Corrigir</button>`;
  localStorage.setItem("provaAtual", JSON.stringify(prova));
}

function corrigirProva() {
  const prova = JSON.parse(localStorage.getItem("provaAtual"));
  let acertos = 0;
  prova.forEach((q, i) => {
    const marcada = document.querySelector(`input[name='q${i}']:checked`);
    const container = document.querySelectorAll(".questao")[i];
    const explicacao = document.getElementById(`exp${i}`);
    if (marcada) {
      if (parseInt(marcada.value) === q.correta) {
        acertos++;
        marcada.parentElement.style.color = "green";
      } else {
        marcada.parentElement.style.color = "red";
      }
    }
    explicacao.style.display = "block";
  });

  const resultado = `✅ Acertos: ${acertos}/${prova.length} (${Math.round(acertos / prova.length * 100)}%)`;
  app.innerHTML += `<div class="resultado">${resultado}</div>`;

  salvarHistorico(acertos, prova.length);
}

function salvarHistorico(acertos, total) {
  const historico = JSON.parse(localStorage.getItem("historico") || "[]");
  historico.unshift({ data: new Date().toLocaleString(), acertos, total });
  localStorage.setItem("historico", JSON.stringify(historico));
}

function exibirHistorico() {
  const historico = JSON.parse(localStorage.getItem("historico") || "[]");
  app.innerHTML = `<h2>📊 Meu Desempenho</h2>`;
  if (historico.length === 0) return app.innerHTML += "<p>Nenhuma prova realizada ainda.</p>";
  historico.forEach((p, i) => {
    app.innerHTML += `<p>🗓️ ${p.data} - ${p.acertos}/${p.total} acertos (${Math.round(p.acertos / p.total * 100)}%)</p>`;
  });
  app.innerHTML += `<button onclick="menuInicial()">🔙 Voltar</button>`;
}

function menuInicial() {
  app.innerHTML = \`
    <h1>🧠 Simulador de Provas - 5ª Série</h1>
    <label>Matéria:
      <select id="materia">
        <option value="matematica">Matemática</option>
      </select>
    </label><br>
    <label>Tópico:
      <select id="topico">
        <option value="fracoes">Frações</option>
      </select>
    </label><br>
    <label>Quantidade de Questões:
      <input type="number" id="quantidade" min="1" max="10" value="3">
    </label><br>
    <button onclick="iniciarProva()">🎲 Iniciar Prova Aleatória</button>
    <button onclick="exibirHistorico()">📈 Meu Desempenho</button>
  \`;
}

function iniciarProva() {
  const materia = document.getElementById("materia").value;
  const topico = document.getElementById("topico").value;
  const quantidade = parseInt(document.getElementById("quantidade").value);
  gerarProvaAleatoria(quantidade, materia, topico);
}

// Iniciar com o menu inicial
menuInicial();
