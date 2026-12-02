function alternarResposta(elemento) {
    const card = elemento.closest('.card-perguntas');
    const resposta = card.querySelector('.resposta');

    const estaAberta = resposta.classList.toggle('aberta');

    elemento.textContent = estaAberta ? '-' : '+';
}

function alterarQtd(botao, delta) {
    const container = botao.closest('.container-quantidade');
    const input = container.querySelector('.qtd-item');
    
    let valorAtual = parseInt(input.value) || 1;
    let novoValor = valorAtual + delta;

    if (novoValor >= 1 && novoValor <= 10) {
        input.value = novoValor;
        atualizarEstimativa();
    }
}

function adicionarItem() {
    const lista = document.getElementById('itens-selecionados');
    const totalCards = lista.querySelectorAll('.card-item').length;
    const botaoAdd = document.getElementById('botao-add');

    if (totalCards >= 10) return;

    const primeiroCard = lista.querySelector('.card-item');
    const novoCard = primeiroCard.cloneNode(true);

    novoCard.querySelector('.nome-item').selectedIndex = 0;
    novoCard.querySelector('.qtd-item').value = 1;

    lista.appendChild(novoCard);

    if (lista.querySelectorAll('.card-item').length >= 10) {
        botaoAdd.disabled = true;
        botaoAdd.value = 'Limite de 10 itens atingido';
    }
}

function atualizarEstimativa() {
    const cards = document.querySelectorAll('.card-item');
    let totalPecas = 0;
    let valorTotal = 0;

    cards.forEach(card => {
        const select = card.querySelector('.nome-item');
        const opcao = select.options[select.selectedIndex];
        const preco = parseFloat(opcao.getAttribute('data-preco')) || 0;
        const inputQtd = card.querySelector('.qtd-item');
        
        let qtd = parseInt(inputQtd.value) || 1;
        if (qtd < 1) { qtd = 1; inputQtd.value = 1; }
        if (qtd > 10) { qtd = 10; inputQtd.value = 10; }

        if (select.value !== '') {
            totalPecas += qtd;
            valorTotal += preco * qtd;
        }
    });

    const elTotalPecas = document.getElementById('total-pecas');
    if (totalPecas === 0) {
        elTotalPecas.textContent = 'Nenhuma peça adicionada';
    } else if (totalPecas === 1) {
        elTotalPecas.textContent = '1 peça adicionada';
    } else {
        elTotalPecas.textContent = `${totalPecas} peças adicionadas`;
    }

    const elValorTotal = document.getElementById('valor-total');
    elValorTotal.textContent = valorTotal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

function formatarTelefone(input) {
    let numeros = input.value.replace(/\D/g, '');

    numeros = numeros.slice(0, 11);

    if (numeros.length > 10) {
        numeros = numeros.replace(/^(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (numeros.length > 6) {
        numeros = numeros.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else if (numeros.length > 2) {
        numeros = numeros.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (numeros.length > 0) {
        numeros = numeros.replace(/^(\d{0,2})/, '($1');
    }

    input.value = numeros;
}