
/* =========================================================
   CONFIGURAÇÃO DOS TREINOS
========================================================= */

const treinos = {

    1: {
        nome: "Quadríceps",
        exercicios: [
            { id: "leg_press", nome: "Leg Press" },
            { id: "agachamento_hack", nome: "Agachamento hack ou smith" },
            { id: "cadeira_extensora", nome: "Cadeira extensora" },
            { id: "afundo", nome: "Afundo" },
            { id: "panturrilha", nome: "Panturrilha" }
        ]
    },

    2: {
        nome: "Ombro e Tríceps",
        exercicios: [
            { id: "desenvolvimento_maquina", nome: "Desenvolvimento máquina" },
            { id: "elevacao_lateral", nome: "Elevação lateral" },
            { id: "crucifixo_invertido", nome: "Crucifixo invertido máquina" },
            { id: "triceps_corda", nome: "Tríceps corda" },
            { id: "triceps_frances", nome: "Tríceps francês" }
        ]
    },

    3: {
        nome: "Glúteo",
        exercicios: [
            { id: "elevacao_pelvica", nome: "Elevação pélvica" },
            { id: "abdutora", nome: "Abdutora" },
            { id: "bulgaro", nome: "Búlgaro" },
            { id: "coice_polia", nome: "Coice da polia" },
            { id: "agachamento_sumo", nome: "Agachamento sumo" }
        ]
    },

    4: {
        nome: "Costas e Bíceps",
        exercicios: [
            { id: "puxada_aberta", nome: "Puxada aberta" },
            { id: "puxada_fechada", nome: "Puxada fechada" },
            { id: "remada_maquina", nome: "Remada máquina" },
            { id: "remada_baixa", nome: "Remada baixa" },
            { id: "rosca_martelo", nome: "Rosca martelo" },
            { id: "rosca_direta", nome: "Rosca direta barra" }
        ]
    },

    5: {
        nome: "Leg Day",
        exercicios: [
            { id: "elevacao_pelvica", nome: "Elevação pélvica" },
            { id: "leg_press", nome: "Leg Press" },
            { id: "cadeira_flexora", nome: "Cadeira flexora" },
            { id: "mesa_flexora", nome: "Mesa flexora" },
            { id: "cadeira_flexora_2", nome: "Cadeira flexora (2)" },
            { id: "abdutora", nome: "Abdutora" }
        ]
    }

};


/* =========================================================
   VARIÁVEIS
========================================================= */

const CHAVE_ARMAZENAMENTO = "treinos_semana_fixa";

const nomesDias = {
    1: "Segunda-feira",
    2: "Terça-feira",
    3: "Quarta-feira",
    4: "Quinta-feira",
    5: "Sexta-feira"
};

const hoje = new Date().getDay();

let diaSelecionado = hoje >= 1 && hoje <= 5 ? hoje : 1;

let grafico = null;


/* =========================================================
   ELEMENTOS
========================================================= */

const listaExercicios =
    document.getElementById("listaExercicios");

const nomeTreino =
    document.getElementById("nomeTreino");

const diaSelecionadoElemento =
    document.getElementById("diaSelecionado");

const totalTreinos =
    document.getElementById("totalTreinos");

const totalExercicios =
    document.getElementById("totalExercicios");

const maiorPeso =
    document.getElementById("maiorPeso");

const selectExercicio =
    document.getElementById("selectExercicio");

const primeiroPeso =
    document.getElementById("primeiroPeso");

const ultimoPeso =
    document.getElementById("ultimoPeso");

const evolucaoPeso =
    document.getElementById("evolucaoPeso");


/* =========================================================
   CARREGAR E SALVAR DADOS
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


/* =========================================================
   ATUALIZAR BOTÕES DA SEMANA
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


/* =========================================================
   RENDERIZAR TREINO
========================================================= */

function renderizarTreino() {

    const treino = treinos[diaSelecionado];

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


        const tdNome = document.createElement("td");

        const nome = document.createElement("div");

        nome.className = "nome-exercicio";

        nome.textContent = exercicio.nome;

        tdNome.appendChild(nome);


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


        const tdRepeticoes = document.createElement("td");

        const inputRepeticoes = document.createElement("input");

        inputRepeticoes.type = "text";
        inputRepeticoes.className = "input-repeticoes";
        inputRepeticoes.placeholder = "Ex: 4 x 10";
        inputRepeticoes.value = registro.repeticoes || "";

        inputRepeticoes.dataset.exercicio = exercicio.id;
        inputRepeticoes.dataset.campo = "repeticoes";

        tdRepeticoes.appendChild(inputRepeticoes);


        const tdAcao = document.createElement("td");

        const botaoLimpar = document.createElement("button");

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


/* =========================================================
   EVENTOS DOS CAMPOS
========================================================= */

function adicionarEventosDosCampos() {

    listaExercicios.querySelectorAll("[data-campo]")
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


    listaExercicios.querySelectorAll(".btn-limpar")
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
   SALVAR CAMPO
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


/* =========================================================
   LIMPAR EXERCÍCIO
========================================================= */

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


/* =========================================================
   LIMPAR TREINO COMPLETO
========================================================= */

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
   RESUMO
========================================================= */

function atualizarResumo() {

    const dados = carregarDados();

    let diasComPeso = 0;

    let quantidadeExercicios = 0;

    let maior = 0;


    Object.values(dados).forEach(registrosDoDia => {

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

    totalExercicios.textContent = quantidadeExercicios;

    maiorPeso.textContent = `${maior} kg`;

}


/* =========================================================
   TODOS OS EXERCÍCIOS
========================================================= */

function obterTodosExercicios() {

    const mapa = new Map();

    Object.values(treinos).forEach(treino => {

        treino.exercicios.forEach(exercicio => {

            if (!mapa.has(exercicio.id)) {

                mapa.set(
                    exercicio.id,
                    exercicio
                );

            }

        });

    });

    return Array.from(mapa.values());

}


/* =========================================================
   SELECT DE EXERCÍCIOS
========================================================= */

function atualizarSelectExercicios() {

    const valorAtual = selectExercicio.value;

    selectExercicio.innerHTML =
        '<option value="">Selecione um exercício</option>';


    obterTodosExercicios().forEach(exercicio => {

        const option = document.createElement("option");

        option.value = exercicio.id;

        option.textContent = exercicio.nome;

        selectExercicio.appendChild(option);

    });


    if (
        obterTodosExercicios().some(
            exercicio => exercicio.id === valorAtual
        )
    ) {

        selectExercicio.value = valorAtual;

    }

}


/* =========================================================
   LIMPAR ESTATÍSTICAS
========================================================= */

function limparEstatisticas() {

    primeiroPeso.textContent = "-";

    ultimoPeso.textContent = "-";

    evolucaoPeso.textContent = "-";

}


/* =========================================================
   GRÁFICO
========================================================= */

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

        const registro = dados[dia]?.[exercicioId];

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

    const ultimo = registros[registros.length - 1].peso;

    const diferenca = ultimo - primeiro;


    primeiroPeso.textContent = `${primeiro} kg`;

    ultimoPeso.textContent = `${ultimo} kg`;

    evolucaoPeso.textContent =
        `${diferenca > 0 ? "+" : ""}${diferenca.toFixed(1)} kg`;


    const canvas = document.getElementById("graficoEvolucao");


    grafico = new Chart(canvas, {

        type: "line",

        data: {

            labels: registros.map(registro => registro.nomeDia),

            datasets: [{

                label: "Peso (kg)",

                data: registros.map(registro => registro.peso),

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
   EVENTOS DOS DIAS
========================================================= */

document.querySelectorAll(".btn-dia").forEach(botao => {

    botao.addEventListener("click", () => {

        diaSelecionado = Number(botao.dataset.dia);

        renderizarTudo();

    });

});


/* =========================================================
   BOTÃO LIMPAR TREINO
========================================================= */

document.getElementById("btnLimparTreino")
    .addEventListener("click", limparTreinoDoDia);


/* =========================================================
   SELECT DO GRÁFICO
========================================================= */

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
