// Elementos do DOM
const inputAlimento = document.getElementById('alimento');
const inputQuantidade = document.getElementById('quantidade');
const btnCalcular = document.getElementById('btnCalcular');
const btnLimpar = document.getElementById('btnLimpar');
const btnTemas = document.getElementById('btnTemas');
const btnAutores = document.getElementById('btnAutores');
const btnCardapioTop = document.getElementById('btnCardapioTop');
const btnAdicionarCardapio = document.getElementById('btnAdicionarCardapio');
const btnPorcentagemCardapio = document.getElementById('btnPorcentagemCardapio');
const autocompleteLista = document.getElementById('autocompleteLista');
const resultadoContainer = document.getElementById('resultadoContainer');
const secaoCardapio = document.getElementById('secaoCardapio');
const cardapioBody = document.getElementById('cardapioBody');
const cardapioResumo = document.getElementById('cardapioResumo');
const resumoCarboidratos = document.getElementById('resumoCarboidratos');
const resumoProteinas = document.getElementById('resumoProteinas');
const resumoLipidios = document.getElementById('resumoLipidios');
const resumoTotalEnergetico = document.getElementById('resumoTotalEnergetico');
const resumoCarboidratosKcal = document.getElementById('resumoCarboidratosKcal');
const resumoProteinasKcal = document.getElementById('resumoProteinasKcal');
const resumoLipidiosKcal = document.getElementById('resumoLipidiosKcal');
const formCalculo = document.getElementById('formCalculo');

// Debug
console.log('✓ Elementos carregados');
console.log('✓ Total de alimentos:', typeof alimentosDatabase !== 'undefined' ? alimentosDatabase.length : 'ERRO - alimentosDatabase não definido');

const normalizarTexto = (texto) =>
    texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();

const MAX_SUGESTOES = 12;
let sugestoesAtuais = [];
let indiceSelecionado = -1;
let ultimoCalculo = null;
const ordemTemas = ['padrao', 'floresta', 'azul-marinho', 'vinho'];

const obterFUPPorAlimento = (alimento) => {
    const grupo = alimento.grupo || '';
    const nome = normalizarTexto(alimento.nome);

    const contemAlgum = (lista) => lista.some((termo) => nome.includes(termo));

    const peixeFrutosMar = [
        'salmao', 'tilapia', 'atum', 'sardinha', 'merluza', 'bacalhau', 'corvina', 'lambari',
        'pescada', 'pintado', 'tambaqui', 'tambacu', 'dourado', 'robalo', 'namorado',
        'anchova', 'cacao', 'linguado', 'truta', 'cavalinha', 'manjuba', 'pirarucu',
        'piau', 'curimbata', 'pacu', 'camarao', 'lula', 'polvo'
    ];

    const laticinios = ['leite', 'iogurte', 'queijo', 'ricota', 'cottage'];
    const leguminosas = ['feijao', 'lentilha', 'grao-de-bico', 'ervilha', 'soja', 'edamame'];
    const hortifruti = [
        'banana', 'maca', 'pera', 'mamão', 'mamao', 'manga', 'abacaxi', 'melancia', 'melao',
        'morango', 'uva', 'laranja', 'tangerina', 'kiwi', 'abacate', 'goiaba', 'acerola',
        'caju', 'coco', 'figo', 'cenoura', 'beterraba', 'abobrinha', 'berinjela', 'chuchu',
        'quiabo', 'vagem', 'brocolis', 'couve', 'espinafre', 'alface', 'repolho', 'tomate',
        'pimentao', 'cebola'
    ];
    const cereaisTuberculos = [
        'arroz', 'aveia', 'quinoa', 'cevada', 'milho', 'canjica', 'fuba', 'fubá', 'cuscuz',
        'amaranto', 'trigo', 'macarrao', 'macarrão', 'polenta', 'pipoca', 'pao', 'pão',
        'farinha', 'tapioca', 'batata', 'mandioca', 'inhame'
    ];

    if (grupo === 'animal') {
        if (contemAlgum(peixeFrutosMar)) {
            return 0.95;
        }
        if (contemAlgum(laticinios)) {
            return 0.85;
        }
        return 0.9;
    }

    if (grupo === 'oleaginosa') {
        return 0.7;
    }

    if (grupo === 'vegetal') {
        if (contemAlgum(leguminosas)) {
            return 0.75;
        }
        if (contemAlgum(hortifruti)) {
            return 0.5;
        }
        if (contemAlgum(cereaisTuberculos)) {
            return 0.6;
        }
        return 0.6;
    }

    return 0.7;
};

const aplicarTema = (tema) => {
    document.body.classList.remove('tema-floresta', 'tema-azul-marinho', 'tema-vinho');

    if (tema === 'floresta') {
        document.body.classList.add('tema-floresta');
    } else if (tema === 'azul-marinho') {
        document.body.classList.add('tema-azul-marinho');
    } else if (tema === 'vinho') {
        document.body.classList.add('tema-vinho');
    }

    localStorage.setItem('tema', tema);
};

const ocultarAutocomplete = () => {
    autocompleteLista.innerHTML = '';
    autocompleteLista.style.display = 'none';
    sugestoesAtuais = [];
    indiceSelecionado = -1;
};

const selecionarSugestao = (alimento) => {
    inputAlimento.value = alimento.nome;
    ocultarAutocomplete();
    inputQuantidade.focus();
};

const renderizarAutocomplete = () => {
    autocompleteLista.innerHTML = '';

    if (sugestoesAtuais.length === 0) {
        autocompleteLista.style.display = 'none';
        return;
    }

    sugestoesAtuais.forEach((alimento, index) => {
        const li = document.createElement('li');
        li.textContent = alimento.nome;
        if (index === indiceSelecionado) {
            li.classList.add('selected');
        }
        li.addEventListener('mousedown', function (event) {
            event.preventDefault();
            selecionarSugestao(alimento);
        });
        autocompleteLista.appendChild(li);
    });

    autocompleteLista.style.display = 'block';
};

const atualizarAutocomplete = () => {
    const termo = normalizarTexto(inputAlimento.value);

    if (termo.length === 0 || typeof alimentosDatabase === 'undefined') {
        ocultarAutocomplete();
        return;
    }

    const comeco = [];
    const trecho = [];

    for (const alimento of alimentosDatabase) {
        const nomeNormalizado = normalizarTexto(alimento.nome);
        if (nomeNormalizado.startsWith(termo)) {
            comeco.push(alimento);
        } else if (nomeNormalizado.includes(termo)) {
            trecho.push(alimento);
        }

        if (comeco.length + trecho.length >= MAX_SUGESTOES) {
            break;
        }
    }

    sugestoesAtuais = comeco.concat(trecho).slice(0, MAX_SUGESTOES);
    indiceSelecionado = -1;
    renderizarAutocomplete();
};

// Evento de Autocomplete
inputAlimento.addEventListener('input', atualizarAutocomplete);

inputAlimento.addEventListener('keydown', function (event) {
    if (autocompleteLista.style.display === 'none' || sugestoesAtuais.length === 0) {
        return;
    }

    if (event.key === 'ArrowDown') {
        event.preventDefault();
        indiceSelecionado = (indiceSelecionado + 1) % sugestoesAtuais.length;
        renderizarAutocomplete();
    } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        indiceSelecionado = (indiceSelecionado - 1 + sugestoesAtuais.length) % sugestoesAtuais.length;
        renderizarAutocomplete();
    } else if (event.key === 'Enter') {
        if (indiceSelecionado >= 0) {
            event.preventDefault();
            selecionarSugestao(sugestoesAtuais[indiceSelecionado]);
        }
    } else if (event.key === 'Escape') {
        ocultarAutocomplete();
    }
});

// Fechar autocomplete ao clicar fora
document.addEventListener('click', function(event) {
    const searchContainer = inputAlimento.closest('.search-container');
    if (searchContainer && !searchContainer.contains(event.target)) {
        ocultarAutocomplete();
    }
});

// Evento do Botão Calcular
btnCalcular.addEventListener('click', function() {
    const nomeAlimento = normalizarTexto(inputAlimento.value);
    const quantidade = parseFloat(inputQuantidade.value);

    // Validação
    if (nomeAlimento === '') {
        alert('Por favor, selecione um alimento!');
        inputAlimento.focus();
        return;
    }

    if (isNaN(quantidade) || quantidade <= 0) {
        alert('Por favor, insira uma quantidade válida em gramas!');
        inputQuantidade.focus();
        return;
    }

    // Procurar alimento no banco de dados
    if (typeof alimentosDatabase === 'undefined' || !Array.isArray(alimentosDatabase) || alimentosDatabase.length === 0) {
        alert('Banco de alimentos indisponivel no momento. Recarregue a pagina.');
        return;
    }

    const alimento = alimentosDatabase.find((a) => normalizarTexto(a.nome) === nomeAlimento);

    if (!alimento) {
        alert('Alimento não encontrado! Selecione da lista de sugestões.');
        inputAlimento.focus();
        return;
    }

    // Calcular valores nutricionais
    const fator = quantidade / 100;

    const carboidratosConsumidos = (alimento.carboidratos * fator).toFixed(2);
    const proteinasConsumidas = (alimento.proteinas * fator).toFixed(2);
    const lipidiosConsumidos = (alimento.lipidios * fator).toFixed(2);

    // Cálculo do VET (Valor Energético Total)
    const vet = (
        (parseFloat(carboidratosConsumidos) * 4) +
        (parseFloat(proteinasConsumidas) * 4) +
        (parseFloat(lipidiosConsumidos) * 9)
    ).toFixed(2);

    const fup = obterFUPPorAlimento(alimento);
    const proteinaLiquida = (parseFloat(proteinasConsumidas) * fup).toFixed(2);

    // Exibir resultado
    document.getElementById('resultCarboidratos').textContent = carboidratosConsumidos + 'g';
    document.getElementById('resultProteina').textContent = proteinasConsumidas + 'g';
    document.getElementById('resultLipidios').textContent = lipidiosConsumidos + 'g';
    document.getElementById('resultFUP').textContent = fup.toFixed(2);
    document.getElementById('resultProteinaLiquida').textContent = proteinaLiquida + 'g';
    document.getElementById('resultVET').textContent = vet + ' kcal';

    ultimoCalculo = {
        ingrediente: alimento.nome,
        percapita: quantidade.toFixed(2),
        calorias: vet,
        proteinaBruta: parseFloat(proteinasConsumidas).toFixed(2),
        fup: fup.toFixed(2),
        proteinaLiquida,
        lipidios: parseFloat(lipidiosConsumidos).toFixed(2),
        carboidratos: parseFloat(carboidratosConsumidos).toFixed(2)
    };

    btnAdicionarCardapio.style.display = 'inline-flex';
    resultadoContainer.style.display = 'block';

    // Scroll para o resultado
    setTimeout(() => {
        resultadoContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
});

// Evento do Botão Limpar
btnLimpar.addEventListener('click', function() {
    inputAlimento.value = '';
    inputQuantidade.value = '';
    resultadoContainer.style.display = 'none';
    btnAdicionarCardapio.style.display = 'none';
    ultimoCalculo = null;
    cardapioResumo.style.display = 'none';
    ocultarAutocomplete();
    inputAlimento.focus();
});

btnAdicionarCardapio.addEventListener('click', function () {
    if (!ultimoCalculo) {
        return;
    }

    const tr = document.createElement('tr');
    tr.innerHTML = `
        <td>${ultimoCalculo.ingrediente}</td>
        <td>${ultimoCalculo.percapita} g</td>
        <td>${ultimoCalculo.calorias} kcal</td>
        <td>${ultimoCalculo.proteinaBruta} g</td>
        <td>${ultimoCalculo.fup}</td>
        <td>${ultimoCalculo.proteinaLiquida} g</td>
        <td>${ultimoCalculo.lipidios} g</td>
        <td>${ultimoCalculo.carboidratos} g</td>
    `;

    cardapioBody.appendChild(tr);
    secaoCardapio.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

const extrairNumero = (texto) => {
    const numero = parseFloat(String(texto).replace(',', '.').replace(/[^0-9.-]/g, ''));
    return Number.isFinite(numero) ? numero : 0;
};

btnPorcentagemCardapio.addEventListener('click', function () {
    const linhas = Array.from(cardapioBody.querySelectorAll('tr'));

    if (linhas.length === 0) {
        alert('Adicione pelo menos um ingrediente ao cardápio antes de calcular a porcentagem.');
        return;
    }

    const totais = linhas.reduce((accumulator, linha) => {
        const celulas = linha.querySelectorAll('td');
        const carboidratos = linha.dataset.carboidratos
            ? extrairNumero(linha.dataset.carboidratos)
            : extrairNumero(celulas[7]?.textContent);
        const proteinas = linha.dataset.proteinas
            ? extrairNumero(linha.dataset.proteinas)
            : extrairNumero(celulas[3]?.textContent);
        const lipidios = linha.dataset.lipidios
            ? extrairNumero(linha.dataset.lipidios)
            : extrairNumero(celulas[6]?.textContent);

        accumulator.carboidratos += carboidratos;
        accumulator.proteinas += proteinas;
        accumulator.lipidios += lipidios;
        return accumulator;
    }, { carboidratos: 0, proteinas: 0, lipidios: 0 });

    const energiaCarboidratos = totais.carboidratos * 4;
    const energiaProteinas = totais.proteinas * 4;
    const energiaLipidios = totais.lipidios * 9;
    const totalEnergetico = energiaCarboidratos + energiaProteinas + energiaLipidios;

    if (totalEnergetico <= 0) {
        alert('Não foi possível calcular a porcentagem com os dados atuais do cardápio.');
        return;
    }

    resumoCarboidratos.textContent = `${((energiaCarboidratos / totalEnergetico) * 100).toFixed(2)}%`;
    resumoProteinas.textContent = `${((energiaProteinas / totalEnergetico) * 100).toFixed(2)}%`;
    resumoLipidios.textContent = `${((energiaLipidios / totalEnergetico) * 100).toFixed(2)}%`;
    resumoCarboidratosKcal.textContent = `(${energiaCarboidratos.toFixed(2)} kcal)`;
    resumoProteinasKcal.textContent = `(${energiaProteinas.toFixed(2)} kcal)`;
    resumoLipidiosKcal.textContent = `(${energiaLipidios.toFixed(2)} kcal)`;
    resumoTotalEnergetico.textContent = `${totalEnergetico.toFixed(2)} kcal`;
    cardapioResumo.style.display = 'block';
    cardapioResumo.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Permitir calcular com Enter
inputQuantidade.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        btnCalcular.click();
    }
});

// Evento do Botão Temas
btnTemas.addEventListener('click', function() {
    const temaAtual = localStorage.getItem('tema') || 'padrao';
    const indiceAtual = ordemTemas.indexOf(temaAtual);
    const proximoIndice = (indiceAtual + 1) % ordemTemas.length;
    aplicarTema(ordemTemas[proximoIndice]);
});

// Evento do Botão Autores
btnAutores.addEventListener('click', function() {
    const autoresInfo = document.getElementById('autoresInfo');
    if (autoresInfo.style.display === 'none') {
        autoresInfo.style.display = 'block';
    } else {
        autoresInfo.style.display = 'none';
    }
});

btnCardapioTop.addEventListener('click', function () {
    secaoCardapio.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Carregar tema salvo
window.addEventListener('load', function() {
    const temaSalvo = localStorage.getItem('tema');
    aplicarTema(ordemTemas.includes(temaSalvo) ? temaSalvo : 'padrao');
});
