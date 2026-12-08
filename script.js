
/* =========================================================
   CONFIGURAÇÃO DOS TREINOS
   1 = Segunda | 3 = Quarta | 5 = Sexta
========================================================= */

const treinos = {
    1: {
        nome: "Quadríceps",
        exercicios: [
            { id: "cadeira_extensora", nome: "Cadeira extensora" },
            { id: "leg_press", nome: "Leg press" },
            { id: "agachamento_barra", nome: "Agachamento barra" },
            { id: "afundo", nome: "Afundo" }
        ]
    },

    3: {
        nome: "Glúteo",
        exercicios: [
            { id: "elevacao_pelvica", nome: "Elevação pélvica" },
            { id: "bulgaro", nome: "Búlgaro" },
            { id: "agachamento_sumo", nome: "Agachamento sumô" },
            { id: "coice_polia", nome: "Coice na polia" },
            { id: "abdutora", nome: "Cadeira abdutora" }
        ]
    },

    5: {
        nome: "Leg Day",
        exercicios: [
            { id: "elevacao_pelvica", nome: "Elevação pélvica" },
            { id: "bulgaro", nome: "Búlgaro" },
            { id: "abdutora", nome: "Cadeira abdutora" },
            { id: "mesa_flexora", nome: "Mesa flexora" },
            { id: "cadeira_flexora", nome: "Cadeira flexora" },
            { id: "cadeira_extensora", nome: "Cadeira extensora" }
        ]
    }
};


/* =========================================================
   ESTADO E ELEMENTOS
========================================================= */

const CHAVE_ARMAZENAMENTO = "treinos_semana_fixa";

const nomesDias = {
    1: "Segunda-feira",
    3: "Quarta-feira",
    5: "Sexta-feira"
};

// Seleciona automaticamente um dia válido de treino.
const hoje = new Date().getDay();

let diaSelecionado;

if ([1, 3, 5].includes(hoje)) {
    diaSelecionado = hoje;
} else if (hoje === 2) {
    diaSelecionado = 1;
} else if (hoje === 4) {
    diaSelecionado = 3;
} else {
    diaSelecionado = 5;
}

let grafico = null;

const listaExercicios = document.getElementById("listaExercicios");
const nomeTreino = document.getElementById("nomeTreino");
const diaSelecionadoElemento = document.getElementById("diaSelecionado");

const totalTreinos = document.getElementById("totalTreinos");
const totalExercicios = document.getElementById("totalExercicios");
const maiorPeso = document.getElementById("maiorPeso");

const selectExercicio = document.getElementById("selectExercicio");

const primeiroPeso = document.getElementById("primeiroPeso");
const ultimoPeso = document.getElementById("ultimoPeso");
const evolucaoPeso = document.getElementById("evolucaoPeso");


/* =========================================================
   ARMAZENAMENTO
========================================================= */

function carregarDados() {
    try {
        const dados = JSON.parse(
            localStorage.getItem(CHAVE_ARMAZENAMENTO)
        );

        return dados && typeof dados === "object"
            ? dados
            : {};

    } catch {
        return {};
    }
}


function salvarDados(dados) {
    localStorage.setItem(
        CHAVE_ARMAZENAMENTO,
        JSON.stringify(dados)
    );
}


function obterRegistro(dia, exercicioId) {
    const dados = carregarDados();

    return dados[dia]?.[exercicioId] || {};
}


/* =========================================================
   RENDERIZAÇÃO DOS DIAS E TREINOS
========================================================= */

function atualizarBotoesSemana() {
    document.querySelectorAll(".btn-dia").forEach(botao => {
        const dia = Number(botao.dataset.dia);

        botao.classList.toggle(
            "ativo",
            dia === diaSelecionado
        );
    });
}


function renderizarTreino() {
    const treino = treinos[diaSelecionado];

    if (!treino) {
        return;
    }

    nomeTreino.textContent = treino.nome;

    diaSelecionadoElemento.textContent =
        nomesDias[diaSelecionado];

    listaExercicios.innerHTML = "";

    const dados = carregarDados();

    const registrosDoDia =
        dados[diaSelecionado] || {};

    treino.exercicios.forEach(exercicio => {
        const registro =
            registrosDoDia[exercicio.id] || {};

        const tr = document.createElement("tr");

        // Nome do exercício
        const tdNome = document.createElement("td");

        const nome = document.createElement("div");

        nome.className = "nome-exercicio";
        nome.textContent = exercicio.nome;

        tdNome.appendChild(nome);

        // Campo de peso
        const tdPeso = document.createElement("td");

        const inputPeso = document.createElement("input");

        inputPeso.type = "number";
        inputPeso.min = "0";
        inputPeso.step = "0.5";

        inputPeso.className = "input-peso";
        inputPeso.placeholder = "0";

        inputPeso.value = registro.peso || "";

        inputPeso.dataset.exercicio = exercicio.id;
        inputPeso.dataset.campo = "peso";

        tdPeso.appendChild(inputPeso);

        // Campo de repetições
        const tdRepeticoes = document.createElement("td");

        const inputRepeticoes =
            document.createElement("input");

        inputRepeticoes.type = "text";

        inputRepeticoes.className = "input-repeticoes";
        inputRepeticoes.placeholder = "Ex: 4 x 10";

        inputRepeticoes.value =
            registro.repeticoes || "";

        inputRepeticoes.dataset.exercicio = exercicio.id;
        inputRepeticoes.dataset.campo = "repeticoes";

        tdRepeticoes.appendChild(inputRepeticoes);

        // Botão limpar
        const tdAcao = document.createElement("td");

        const botaoLimpar =
            document.createElement("button");

        botaoLimpar.type = "button";
        botaoLimpar.className = "btn-limpar";

        botaoLimpar.dataset.exercicio = exercicio.id;
        botaoLimpar.textContent = "Limpar";

        tdAcao.appendChild(botaoLimpar);

        tr.append(
            tdNome,
            tdPeso,
            tdRepeticoes,
            tdAcao
        );

        listaExercicios.appendChild(tr);
    });

    adicionarEventosDosCampos();
}


function adicionarEventosDosCampos() {
    listaExercicios
        .querySelectorAll("[data-campo]")
        .forEach(input => {

            input.addEventListener("input", () => {
                salvarCampo(
                    diaSelecionado,
                    input.dataset.exercicio,
                    input.dataset.campo,
                    input.value
                );
            });
        });


    listaExercicios
        .querySelectorAll(".btn-limpar")
        .forEach(botao => {

            botao.addEventListener("click", () => {
                limparExercicio(
                    diaSelecionado,
                    botao.dataset.exercicio
                );
            });
        });
}


/* =========================================================
   SALVAR E LIMPAR REGISTROS
========================================================= */

function salvarCampo(dia, exercicioId, campo, valor) {
    const dados = carregarDados();

    if (!dados[dia]) {
        dados[dia] = {};
    }

    if (!dados[dia][exercicioId]) {
        dados[dia][exercicioId] = {};
    }

    dados[dia][exercicioId][campo] = valor;

    salvarDados(dados);

    atualizarResumo();
    atualizarGrafico();
}


function limparExercicio(dia, exercicioId) {
    const dados = carregarDados();

    if (dados[dia]) {
        delete dados[dia][exercicioId];

        if (Object.keys(dados[dia]).length === 0) {
            delete dados[dia];
        }
    }

    salvarDados(dados);

    renderizarTudo();
}


function limparTreinoDoDia() {
    const confirmar = confirm(
        `Deseja apagar todos os registros de ${nomesDias[diaSelecionado]}?`
    );

    if (!confirmar) {
        return;
    }

    const dados = carregarDados();

    delete dados[diaSelecionado];

    salvarDados(dados);

    renderizarTudo();
}


/* =========================================================
   RESUMO GERAL DA FICHA
========================================================= */

function atualizarResumo() {
    const dados = carregarDados();

    let diasComPeso = 0;
    let quantidadeExercicios = 0;
    let maior = 0;

    // Considera somente os dias da ficha atual.
    Object.keys(treinos).forEach(dia => {
        const registrosDoDia = dados[dia] || {};

        let diaTemPeso = false;

        Object.values(registrosDoDia).forEach(registro => {
            if (
                registro.peso !== undefined &&
                registro.peso !== ""
            ) {
                const peso = Number.parseFloat(registro.peso);

                if (Number.isFinite(peso)) {
                    quantidadeExercicios++;

                    diaTemPeso = true;

                    if (peso > maior) {
                        maior = peso;
                    }
                }
            }
        });

        if (diaTemPeso) {
            diasComPeso++;
        }
    });

    totalTreinos.textContent = diasComPeso;

    totalExercicios.textContent =
        quantidadeExercicios;

    maiorPeso.textContent = `${maior} kg`;
}


/* =========================================================
   EXERCÍCIOS DISPONÍVEIS PARA O GRÁFICO
========================================================= */

function obterTodosExercicios() {
    const mapa = new Map();

    Object.values(treinos).forEach(treino => {
        treino.exercicios.forEach(exercicio => {

            if (!mapa.has(exercicio.id)) {
                mapa.set(exercicio.id, exercicio);
            }
        });
    });

    return Array.from(mapa.values());
}


function atualizarSelectExercicios() {
    const valorAtual = selectExercicio.value;

    selectExercicio.innerHTML =
        '<option value="">Selecione um exercício</option>';

    const exercicios = obterTodosExercicios();

    exercicios.forEach(exercicio => {
        const option = document.createElement("option");

        option.value = exercicio.id;
        option.textContent = exercicio.nome;

        selectExercicio.appendChild(option);
    });

    if (
        exercicios.some(
            exercicio => exercicio.id === valorAtual
        )
    ) {
        selectExercicio.value = valorAtual;
    }
}


/* =========================================================
   GRÁFICO E ESTATÍSTICAS
========================================================= */

function limparEstatisticas() {
    primeiroPeso.textContent = "-";
    ultimoPeso.textContent = "-";
    evolucaoPeso.textContent = "-";
}


function atualizarGrafico() {
    if (grafico) {
        grafico.destroy();
        grafico = null;
    }

    const exercicioId = selectExercicio.value;

    if (!exercicioId) {
        limparEstatisticas();
        return;
    }

    const dados = carregarDados();

    const registros = [];

    Object.keys(treinos).forEach(dia => {
        const registro =
            dados[dia]?.[exercicioId];

        if (
            registro &&
            registro.peso !== undefined &&
            registro.peso !== ""
        ) {
            const peso = Number.parseFloat(registro.peso);

            if (Number.isFinite(peso)) {
                registros.push({
                    dia: Number(dia),
                    nomeDia: nomesDias[dia],
                    peso
                });
            }
        }
    });

    if (registros.length === 0) {
        limparEstatisticas();
        return;
    }

    const primeiro = registros[0].peso;

    const ultimo =
        registros[registros.length - 1].peso;

    const diferenca = ultimo - primeiro;

    primeiroPeso.textContent = `${primeiro} kg`;

    ultimoPeso.textContent = `${ultimo} kg`;

    evolucaoPeso.textContent =
        `${diferenca > 0 ? "+" : ""}${diferenca.toFixed(1)} kg`;

    const canvas =
        document.getElementById("graficoEvolucao");

    grafico = new Chart(canvas, {
        type: "line",

        data: {
            labels: registros.map(
                registro => registro.nomeDia
            ),

            datasets: [{
                label: "Peso (kg)",

                data: registros.map(
                    registro => registro.peso
                ),

                tension: 0.3,
                fill: false
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            scales: {
                y: {
                    title: {
                        display: true,
                        text: "Peso (kg)"
                    },

                    beginAtZero: false
                }
            }
        }
    });
}


/* =========================================================
   EVENTOS E INICIALIZAÇÃO
========================================================= */

document.querySelectorAll(".btn-dia").forEach(botao => {

    botao.addEventListener("click", () => {
        const dia = Number(botao.dataset.dia);

        if (!treinos[dia]) {
            return;
        }

        diaSelecionado = dia;

        renderizarTudo();
    });
});


document.getElementById("btnLimparTreino").addEventListener(
    "click",
    limparTreinoDoDia
);


selectExercicio.addEventListener(
    "change",
    atualizarGrafico
);


/* =========================================================
   RENDERIZAR TUDO
========================================================= */

function renderizarTudo() {
    atualizarBotoesSemana();

    renderizarTreino();

    atualizarResumo();

    atualizarSelectExercicios();

    atualizarGrafico();
}


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

renderizarTudo();
