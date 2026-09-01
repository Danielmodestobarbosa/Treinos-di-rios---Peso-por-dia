/* =========================================================
   CONFIGURAÇÃO DOS TREINOS
========================================================= */

const treinos = {

    1: {

        nome: "Quadríceps",

        exercicios: [

            {
                id: "leg_press",
                nome: "Leg Press"
            },

            {
                id: "agachamento_hack",
                nome: "Agachamento hack ou smith"
            },

            {
                id: "cadeira_extensora",
                nome: "Cadeira extensora"
            },

            {
                id: "afundo",
                nome: "Afundo"
            },

            {
                id: "panturrilha",
                nome: "Panturrilha"
            }

        ]
    },


    2: {

        nome: "Ombro e Tríceps",

        exercicios: [

            {
                id: "desenvolvimento_maquina",
                nome: "Desenvolvimento máquina"
            },

            {
                id: "elevacao_lateral",
                nome: "Elevação lateral"
            },

            {
                id: "crucifixo_invertido",
                nome: "Crucifixo invertido máquina"
            },

            {
                id: "triceps_corda",
                nome: "Tríceps corda"
            },

            {
                id: "triceps_frances",
                nome: "Tríceps francês"
            }

        ]
    },


    3: {

        nome: "Glúteo",

        exercicios: [

            {
                id: "elevacao_pelvica",
                nome: "Elevação pélvica"
            },

            {
                id: "abdutora",
                nome: "Abdutora"
            },

            {
                id: "bulgaro",
                nome: "Búlgaro"
            },

            {
                id: "coice_polia",
                nome: "Coice da polia"
            },

            {
                id: "agachamento_sumo",
                nome: "Agachamento sumo"
            }

        ]
    },


    4: {

        nome: "Costas e Bíceps",

        exercicios: [

            {
                id: "puxada_aberta",
                nome: "Puxada aberta"
            },

            {
                id: "puxada_fechada",
                nome: "Puxada fechada"
            },

            {
                id: "remada_maquina",
                nome: "Remada máquina"
            },

            {
                id: "remada_baixa",
                nome: "Remada baixa"
            },

            {
                id: "rosca_martelo",
                nome: "Rosca martelo"
            },

            {
                id: "rosca_direta",
                nome: "Rosca direta barra"
            }

        ]
    },


    5: {

        nome: "Leg Day",

        exercicios: [

            {
                id: "elevacao_pelvica",
                nome: "Elevação pélvica"
            },

            {
                id: "leg_press",
                nome: "Leg Press"
            },

            {
                id: "cadeira_flexora",
                nome: "Cadeira flexora"
            },

            {
                id: "mesa_flexora",
                nome: "Mesa flexora"
            },

            {
                id: "cadeira_flexora_2",
                nome: "Cadeira flexora (2)"
            },

            {
                id: "abdutora",
                nome: "Abdutora"
            }

        ]
    }

};


/* =========================================================
   VARIÁVEIS
========================================================= */

let dataAtual = new Date();

let diaSelecionado = dataAtual.getDay();

let dataSelecionada = new Date();

let grafico = null;


/*
   Se hoje for sábado ou domingo,
   começa mostrando segunda-feira.
*/

if (
    diaSelecionado === 0 ||
    diaSelecionado === 6
) {

    diaSelecionado = 1;

}


/* =========================================================
   ELEMENTOS
========================================================= */

const mesAtual =
    document.getElementById(
        "mesAtual"
    );


const datasTreino =
    document.getElementById(
        "datasTreino"
    );


const listaExercicios =
    document.getElementById(
        "listaExercicios"
    );


const nomeTreino =
    document.getElementById(
        "nomeTreino"
    );


const dataSelecionadaElemento =
    document.getElementById(
        "dataSelecionada"
    );


const totalTreinos =
    document.getElementById(
        "totalTreinos"
    );


const totalExercicios =
    document.getElementById(
        "totalExercicios"
    );


const maiorPeso =
    document.getElementById(
        "maiorPeso"
    );


const selectExercicio =
    document.getElementById(
        "selectExercicio"
    );


const primeiroPeso =
    document.getElementById(
        "primeiroPeso"
    );


const ultimoPeso =
    document.getElementById(
        "ultimoPeso"
    );


const evolucaoPeso =
    document.getElementById(
        "evolucaoPeso"
    );


const historico =
    document.getElementById(
        "historico"
    );


/* =========================================================
   FORMATAR DATA
========================================================= */

function formatarData(data) {

    const ano =
        data.getFullYear();

    const mes =
        String(
            data.getMonth() + 1
        ).padStart(2, "0");

    const dia =
        String(
            data.getDate()
        ).padStart(2, "0");


    return `${ano}-${mes}-${dia}`;
}


/* =========================================================
   FORMATAR DATA BRASILEIRA
========================================================= */

function formatarDataBR(data) {

    return data.toLocaleDateString(
        "pt-BR",
        {
            weekday: "long",
            day: "2-digit",
            month: "long",
            year: "numeric"
        }
    );
}


/* =========================================================
   CHAVE DO MÊS
========================================================= */

function obterChaveMes(data) {

    const ano =
        data.getFullYear();

    const mes =
        String(
            data.getMonth() + 1
        ).padStart(2, "0");


    return `treinos_${ano}_${mes}`;
}


/* =========================================================
   CARREGAR DADOS
========================================================= */

function carregarDadosMes() {

    const chave =
        obterChaveMes(
            dataAtual
        );


    const dados =
        localStorage.getItem(
            chave
        );


    if (!dados) {

        return {};
    }


    try {

        return JSON.parse(
            dados
        );

    } catch {

        return {};
    }
}


/* =========================================================
   SALVAR DADOS
========================================================= */

function salvarDadosMes(dados) {

    const chave =
        obterChaveMes(
            dataAtual
        );


    localStorage.setItem(
        chave,
        JSON.stringify(dados)
    );
}


/* =========================================================
   VERIFICAR HOJE
========================================================= */

function ehHoje(data) {

    const hoje =
        new Date();


    return (
        hoje.getFullYear() ===
            data.getFullYear() &&

        hoje.getMonth() ===
            data.getMonth() &&

        hoje.getDate() ===
            data.getDate()
    );
}


/* =========================================================
   MOSTRAR MÊS
========================================================= */

function atualizarNomeMes() {

    mesAtual.textContent =
        dataAtual.toLocaleDateString(
            "pt-BR",
            {
                month: "long",
                year: "numeric"
            }
        );
}


/* =========================================================
   BOTÕES SEGUNDA/TERÇA...
========================================================= */

function atualizarBotoesSemana() {

    const botoes =
        document.querySelectorAll(
            ".btn-dia"
        );


    botoes.forEach(
        botao => {

            const dia =
                parseInt(
                    botao.dataset.dia
                );


            botao.classList.toggle(
                "ativo",
                dia === diaSelecionado
            );

        }
    );
}


/* =========================================================
   GERAR DATAS DO DIA SELECIONADO
========================================================= */

function gerarDatasDoDia() {

    datasTreino.innerHTML = "";


    const ano =
        dataAtual.getFullYear();

    const mes =
        dataAtual.getMonth();


    const ultimoDia =
        new Date(
            ano,
            mes + 1,
            0
        ).getDate();


    for (
        let dia = 1;
        dia <= ultimoDia;
        dia++
    ) {

        const data =
            new Date(
                ano,
                mes,
                dia
            );


        if (
            data.getDay() !==
            diaSelecionado
        ) {

            continue;
        }


        const botao =
            document.createElement(
                "button"
            );


        botao.className =
            "btn-data";


        botao.textContent =
            data.toLocaleDateString(
                "pt-BR",
                {
                    day: "2-digit",
                    month: "2-digit"
                }
            );


        if (
            ehHoje(data)
        ) {

            botao.classList.add(
                "hoje"
            );
        }


        if (
            formatarData(data) ===
            formatarData(dataSelecionada)
        ) {

            botao.classList.add(
                "ativo"
            );
        }


        botao.addEventListener(
            "click",
            function () {

                dataSelecionada =
                    new Date(data);

                renderizarTudoDoDia();

            }
        );


        datasTreino.appendChild(
            botao
        );
    }


    /* Se não houver data selecionada
       para este dia, seleciona a primeira */

    const datas =
        datasTreino.querySelectorAll(
            ".btn-data"
        );


    if (
        datas.length > 0 &&
        !Array.from(datas)
            .some(
                botao =>
                    botao.classList.contains(
                        "ativo"
                    )
            )
    ) {

        const primeiroDia =
            new Date(
                ano,
                mes,
                1
            );


        while (
            primeiroDia.getDay() !==
            diaSelecionado
        ) {

            primeiroDia.setDate(
                primeiroDia.getDate() + 1
            );
        }


        dataSelecionada =
            primeiroDia;


        gerarDatasDoDia();

        renderizarTreino();
    }
}


/* =========================================================
   RENDERIZAR TREINO
========================================================= */

function renderizarTreino() {

    const diaSemana =
        dataSelecionada.getDay();


    const treino =
        treinos[diaSemana];


    if (!treino) {

        nomeTreino.textContent =
            "Descanso";

        listaExercicios.innerHTML = "";

        return;
    }


    nomeTreino.textContent =
        treino.nome;


    dataSelecionadaElemento.textContent =
        formatarDataBR(
            dataSelecionada
        );


    const dados =
        carregarDadosMes();


    const data =
        formatarData(
            dataSelecionada
        );


    const registros =
        dados[data] || {};


    listaExercicios.innerHTML = "";


    treino.exercicios.forEach(
        exercicio => {

            const registro =
                registros[
                    exercicio.id
                ] || {};


            const tr =
                document.createElement(
                    "tr"
                );


            tr.innerHTML = `

                <td>

                    <div class="nome-exercicio">

                        ${exercicio.nome}

                    </div>

                </td>


                <td>

                    <input

                        type="number"

                        min="0"

                        step="0.5"

                        class="input-peso"

                        placeholder="0"

                        value="${registro.peso || ""}"

                        data-exercicio="${exercicio.id}"

                        data-campo="peso"

                    >

                </td>


                <td>

                    <input

                        type="text"

                        class="input-repeticoes"

                        placeholder="Ex: 4 x 10"

                        value="${registro.repeticoes || ""}"

                        data-exercicio="${exercicio.id}"

                        data-campo="repeticoes"

                    >

                </td>


                <td>

                    <button

                        class="btn-limpar"

                        data-exercicio="${exercicio.id}"

                    >

                        Limpar

                    </button>

                </td>

            `;


            listaExercicios.appendChild(
                tr
            );
        }
    );


    adicionarEventos();
}


/* =========================================================
   EVENTOS DOS CAMPOS
========================================================= */

function adicionarEventos() {

    const inputs =
        document.querySelectorAll(
            "[data-campo]"
        );


    inputs.forEach(
        input => {

            input.addEventListener(
                "input",
                function () {

                    salvarCampo(
                        this.dataset.exercicio,
                        this.dataset.campo,
                        this.value
                    );

                }
            );

        }
    );


    const botoes =
        document.querySelectorAll(
            ".btn-limpar"
        );


    botoes.forEach(
        botao => {

            botao.addEventListener(
                "click",
                function () {

                    limparExercicio(
                        this.dataset.exercicio
                    );

                }
            );

        }
    );
}


/* =========================================================
   SALVAR CAMPO
========================================================= */

function salvarCampo(
    exercicioId,
    campo,
    valor
) {

    const dados =
        carregarDadosMes();


    const data =
        formatarData(
            dataSelecionada
        );


    if (
        !dados[data]
    ) {

        dados[data] = {};
    }


    if (
        !dados[data][exercicioId]
    ) {

        dados[data][exercicioId] = {};
    }


    dados[data][exercicioId][campo] =
        valor;


    salvarDadosMes(
        dados
    );


    atualizarResumo();

    atualizarHistorico();

    atualizarExercicios();

    atualizarGrafico();

    /* Atualiza somente a aparência das datas */

    gerarDatasDoDia();
}


/* =========================================================
   LIMPAR EXERCÍCIO
========================================================= */

function limparExercicio(
    exercicioId
) {

    const dados =
        carregarDadosMes();


    const data =
        formatarData(
            dataSelecionada
        );


    if (
        dados[data] &&
        dados[data][exercicioId]
    ) {

        delete dados[data][
            exercicioId
        ];
    }


    if (
        dados[data] &&
        Object.keys(
            dados[data]
        ).length === 0
    ) {

        delete dados[data];
    }


    salvarDadosMes(
        dados
    );


    renderizarTreino();

    atualizarResumo();

    atualizarHistorico();

    atualizarExercicios();

    atualizarGrafico();
}


/* =========================================================
   LIMPAR TREINO COMPLETO
========================================================= */

document
    .getElementById(
        "btnLimparTreino"
    )
    .addEventListener(
        "click",
        function () {

            const dados =
                carregarDadosMes();


            const data =
                formatarData(
                    dataSelecionada
                );


            if (
                dados[data]
            ) {

                delete dados[data];
            }


            salvarDadosMes(
                dados
            );


            renderizarTreino();

            atualizarResumo();

            atualizarHistorico();

            atualizarExercicios();

            atualizarGrafico();

            gerarDatasDoDia();

        }
    );


/* =========================================================
   SELEÇÃO DOS DIAS DA SEMANA
========================================================= */

document
    .querySelectorAll(
        ".btn-dia"
    )
    .forEach(
        botao => {

            botao.addEventListener(
                "click",
                function () {

                    diaSelecionado =
                        parseInt(
                            this.dataset.dia
                        );


                    /* Encontrar primeira ocorrência */

                    const ano =
                        dataAtual.getFullYear();

                    const mes =
                        dataAtual.getMonth();


                    let data =
                        new Date(
                            ano,
                            mes,
                            1
                        );


                    while (
                        data.getDay() !==
                        diaSelecionado
                    ) {

                        data.setDate(
                            data.getDate() + 1
                        );
                    }


                    dataSelecionada =
                        data;


                    renderizarTudoDoDia();

                }
            );

        }
    );


/* =========================================================
   MUDAR MÊS
========================================================= */

document
    .getElementById(
        "btnMesAnterior"
    )
    .addEventListener(
        "click",
        function () {

            dataAtual.setMonth(
                dataAtual.getMonth() - 1
            );


            selecionarPrimeiraData();

            atualizarTudo();

        }
    );


document
    .getElementById(
        "btnMesProximo"
    )
    .addEventListener(
        "click",
        function () {

            dataAtual.setMonth(
                dataAtual.getMonth() + 1
            );


            selecionarPrimeiraData();

            atualizarTudo();

        }
    );


/* =========================================================
   PRIMEIRA DATA DO MÊS
========================================================= */

function selecionarPrimeiraData() {

    const ano =
        dataAtual.getFullYear();

    const mes =
        dataAtual.getMonth();


    let data =
        new Date(
            ano,
            mes,
            1
        );


    while (
        data.getDay() !==
        diaSelecionado
    ) {

        data.setDate(
            data.getDate() + 1
        );
    }


    dataSelecionada =
        data;
}


/* =========================================================
   RESUMO
========================================================= */

function atualizarResumo() {

    const dados =
        carregarDadosMes();


    let quantidadeTreinos = 0;

    let quantidadeExercicios = 0;

    let maior = 0;


    Object.values(
        dados
    ).forEach(
        dia => {

            let possuiPeso =
                false;


            Object.values(
                dia
            ).forEach(
                registro => {

                    if (
                        registro.peso !==
                            undefined &&
                        registro.peso !== ""
                    ) {

                        possuiPeso =
                            true;


                        quantidadeExercicios++;


                        const peso =
                            parseFloat(
                                registro.peso
                            );


                        if (
                            !isNaN(peso) &&
                            peso > maior
                        ) {

                            maior =
                                peso;
                        }
                    }
                }
            );


            if (
                possuiPeso
            ) {

                quantidadeTreinos++;
            }
        }
    );


    totalTreinos.textContent =
        quantidadeTreinos;


    totalExercicios.textContent =
        quantidadeExercicios;


    maiorPeso.textContent =
        `${maior} kg`;
}


/* =========================================================
   TODOS OS EXERCÍCIOS
========================================================= */

function obterTodosExercicios() {

    const mapa =
        new Map();


    Object.values(
        treinos
    ).forEach(
        treino => {

            treino.exercicios.forEach(
                exercicio => {

                    if (
                        !mapa.has(
                            exercicio.id
                        )
                    ) {

                        mapa.set(
                            exercicio.id,
                            exercicio
                        );
                    }
                }
            );
        }
    );


    return Array.from(
        mapa.values()
    );
}


/* =========================================================
   SELECT DE EXERCÍCIOS
========================================================= */

function atualizarExercicios() {

    const valorAtual =
        selectExercicio.value;


    const exercicios =
        obterTodosExercicios();


    selectExercicio.innerHTML = `

        <option value="">
            Selecione um exercício
        </option>

    `;


    exercicios.forEach(
        exercicio => {

            const option =
                document.createElement(
                    "option"
                );


            option.value =
                exercicio.id;


            option.textContent =
                exercicio.nome;


            selectExercicio.appendChild(
                option
            );
        }
    );


    if (
        exercicios.some(
            exercicio =>
                exercicio.id ===
                valorAtual
        )
    ) {

        selectExercicio.value =
            valorAtual;
    }
}


/* =========================================================
   TODOS OS REGISTROS
========================================================= */

function obterTodosRegistros() {

    const registros = [];


    for (
        let i = 0;
        i < localStorage.length;
        i++
    ) {

        const chave =
            localStorage.key(i);


        if (
            !chave ||
            !chave.startsWith(
                "treinos_"
            )
        ) {

            continue;
        }


        try {

            const dados =
                JSON.parse(
                    localStorage.getItem(
                        chave
                    )
                );


            Object.entries(
                dados
            ).forEach(
                ([data, exercicios]) => {

                    Object.entries(
                        exercicios
                    ).forEach(
                        ([exercicioId, registro]) => {

                            if (
                                registro.peso !==
                                    undefined &&
                                registro.peso !== ""
                            ) {

                                const peso =
                                    parseFloat(
                                        registro.peso
                                    );


                                if (
                                    !isNaN(peso)
                                ) {

                                    registros.push({

                                        data,

                                        exercicioId,

                                        peso

                                    });

                                }

                            }

                        }
                    );

                }
            );


        } catch {

            console.log(
                "Erro ao ler histórico."
            );
        }
    }


    return registros;
}


/* =========================================================
   GRÁFICO
========================================================= */

selectExercicio.addEventListener(
    "change",
    atualizarGrafico
);


function atualizarGrafico() {

    if (
        grafico
    ) {

        grafico.destroy();

        grafico = null;
    }


    const exercicioId =
        selectExercicio.value;


    if (
        !exercicioId
    ) {

        limparEstatisticas();

        return;
    }


    const registros =
        obterTodosRegistros()
            .filter(
                registro =>
                    registro.exercicioId ===
                    exercicioId
            )
            .sort(
                (a, b) =>
                    a.data.localeCompare(
                        b.data
                    )
            );


    if (
        registros.length === 0
    ) {

        limparEstatisticas();

        return;
    }


    const valores =
        registros.map(
            registro =>
                registro.peso
        );


    const labels =
        registros.map(
            registro => {

                const partes =
                    registro.data.split("-");


                return `${partes[2]}/${partes[1]}/${partes[0]}`;
            }
        );


    const primeiro =
        valores[0];


    const ultimo =
        valores[
            valores.length - 1
        ];


    const diferenca =
        ultimo - primeiro;


    primeiroPeso.textContent =
        `${primeiro} kg`;


    ultimoPeso.textContent =
        `${ultimo} kg`;


    if (
        diferenca > 0
    ) {

        evolucaoPeso.textContent =
            `+${diferenca} kg`;

    } else {

        evolucaoPeso.textContent =
            `${diferenca} kg`;
    }


    const canvas =
        document.getElementById(
            "graficoEvolucao"
        );


    grafico =
        new Chart(
            canvas,
            {

                type: "line",

                data: {

                    labels,

                    datasets: [

                        {

                            label:
                                "Peso (kg)",

                            data:
                                valores,

                            tension:
                                0.3,

                            fill:
                                false

                        }

                    ]

                },


                options: {

                    responsive: true,

                    maintainAspectRatio:
                        false,

                    scales: {

                        y: {

                            title: {

                                display:
                                    true,

                                text:
                                    "Peso (kg)"

                            }

                        }

                    }

                }

            }
        );
}


/* =========================================================
   LIMPAR ESTATÍSTICAS
========================================================= */

function limparEstatisticas() {

    primeiroPeso.textContent =
        "-";

    ultimoPeso.textContent =
        "-";

    evolucaoPeso.textContent =
        "-";
}


/* =========================================================
   HISTÓRICO
========================================================= */

function atualizarHistorico() {

    historico.innerHTML = "";


    const meses = [];


    for (
        let i = 0;
        i < localStorage.length;
        i++
    ) {

        const chave =
            localStorage.key(i);


        if (
            !chave ||
            !chave.startsWith(
                "treinos_"
            )
        ) {

            continue;
        }


        const partes =
            chave.split("_");


        if (
            partes.length !== 3
        ) {

            continue;
        }


        const ano =
            parseInt(
                partes[1]
            );


        const mes =
            parseInt(
                partes[2]
            );


        try {

            const dados =
                JSON.parse(
                    localStorage.getItem(
                        chave
                    )
                );


            const quantidadeDias =
                Object.keys(
                    dados
                ).length;


            if (
                quantidadeDias === 0
            ) {

                continue;
            }


            meses.push({

                ano,

                mes,

                dias:
                    quantidadeDias

            });


        } catch {

            continue;
        }
    }


    meses.sort(
        (a, b) => {

            if (
                a.ano !== b.ano
            ) {

                return b.ano - a.ano;
            }


            return b.mes - a.mes;
        }
    );


    if (
        meses.length === 0
    ) {

        historico.innerHTML = `

            <p>
                Nenhum treino registrado ainda.
            </p>

        `;

        return;
    }


    meses.forEach(
        item => {

            const data =
                new Date(
                    item.ano,
                    item.mes - 1,
                    1
                );


            const nome =
                data.toLocaleDateString(
                    "pt-BR",
                    {
                        month:
                            "long",

                        year:
                            "numeric"
                    }
                );


            const div =
                document.createElement(
                    "div"
                );


            div.className =
                "historico-item";


            div.innerHTML = `

                <strong>
                    ${nome}
                </strong>

                <span>
                    ${item.dias}
                    dia(s) registrado(s)
                </span>

            `;


            historico.appendChild(
                div
            );
        }
    );
}


/* =========================================================
   RENDERIZAR TUDO
========================================================= */

function renderizarTudoDoDia() {

    atualizarBotoesSemana();

    gerarDatasDoDia();

    renderizarTreino();

    atualizarResumo();

    atualizarExercicios();

    atualizarGrafico();

    atualizarHistorico();
}


function atualizarTudo() {

    atualizarNomeMes();

    atualizarBotoesSemana();

    gerarDatasDoDia();

    renderizarTreino();

    atualizarResumo();

    atualizarExercicios();

    atualizarHistorico();

    atualizarGrafico();
}


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

atualizarTudo();