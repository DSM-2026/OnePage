/* =========================================================
   Lavanderia | E lavamos nós — interações da página
   ========================================================= */

/* ---------- Utilitários ---------- */

// Transforma "R$ 15,00 / peça" em 15
function lerPreco(texto) {
    var numero = texto.replace("R$", "").replace("/ peça", "").trim().replace(",", ".");
    return parseFloat(numero);
}

// Transforma 64 em "R$ 64,00"
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

/* ---------- 02 / Simulador de peças ---------- */

var pecas = document.querySelectorAll(".peca");
var totalPecas = document.querySelector(".estimativa__total span");
var totalPreco = document.querySelector(".estimativa__total strong");

// Guarda a quantidade de cada peça (mesma ordem do HTML)
var quantidades = [];

function atualizarEstimativa() {
    var somaPecas = 0;
    var somaPreco = 0;

    pecas.forEach(function (item, index) {
        var preco = lerPreco(item.querySelector(".peca__preco").textContent);
        somaPecas += quantidades[index];
        somaPreco += quantidades[index] * preco;
    });

    totalPecas.textContent = somaPecas + (somaPecas === 1 ? " peça" : " peças");
    totalPreco.textContent = formatarPreco(somaPreco);
}

pecas.forEach(function (item, index) {
    var botoes = item.querySelectorAll(".contador button");
    var botaoMenos = botoes[0];
    var botaoMais = botoes[1];
    var visor = item.querySelector(".contador span");

    quantidades[index] = 0;
    visor.textContent = "0";

    botaoMais.addEventListener("click", function () {
        quantidades[index]++;
        visor.textContent = quantidades[index];
        atualizarEstimativa();
    });

    botaoMenos.addEventListener("click", function () {
        if (quantidades[index] > 0) {
            quantidades[index]--;
            visor.textContent = quantidades[index];
            atualizarEstimativa();
        }
    });
});

atualizarEstimativa();

/* ---------- Abas: Dia a dia / Cama e banho ---------- */

var abas = document.querySelectorAll(".aba");

function mostrarCategoria(categoria) {
    pecas.forEach(function (item) {
        var visivel = item.dataset.categoria === categoria;
        item.hidden = !visivel;

        // Esconde também a linha divisória que vem depois da peça
        var divisor = item.nextElementSibling;
        if (divisor && divisor.classList.contains("divisor")) {
            divisor.hidden = !visivel;
        }
    });
}

abas.forEach(function (aba) {
    aba.addEventListener("click", function () {
        abas.forEach(function (outra) {
            outra.classList.remove("aba--ativa");
        });
        aba.classList.add("aba--ativa");
        mostrarCategoria(aba.dataset.categoria);
    });
});

// Começa mostrando a aba que já vem ativa no HTML
mostrarCategoria(document.querySelector(".aba--ativa").dataset.categoria);

/* ---------- Máscara e consulta de CEP ---------- */

var campoCep = document.querySelector(".cep input");
var botaoCep = document.querySelector(".cep button");
var mensagemCep = document.querySelector(".cep").nextElementSibling;

campoCep.addEventListener("input", function () {
    var numeros = campoCep.value.replace(/\D/g, "").slice(0, 8);
    if (numeros.length > 5) {
        numeros = numeros.slice(0, 5) + "-" + numeros.slice(5);
    }
    campoCep.value = numeros;
});

botaoCep.addEventListener("click", function () {
    var numeros = campoCep.value.replace(/\D/g, "");
    if (numeros.length !== 8) {
        mensagemCep.textContent = "Digite um CEP válido com 8 números.";
        campoCep.focus();
        return;
    }
    mensagemCep.textContent = "CEP " + campoCep.value + " recebido. Vamos confirmar cobertura, taxa e prazo no agendamento.";
});

/* ---------- 04 / Dúvidas (acordeão) ---------- */

var itensFaq = document.querySelectorAll(".faq__item");

itensFaq.forEach(function (item) {
    var pergunta = item.querySelector(".faq__pergunta");
    var icone = item.querySelector(".faq__icone");

    pergunta.addEventListener("click", function () {
        var abrir = !item.classList.contains("faq__item--aberto");

        // Fecha todos antes de abrir o clicado
        itensFaq.forEach(function (outro) {
            outro.classList.remove("faq__item--aberto");
            outro.querySelector(".faq__icone").textContent = "+";
        });

        if (abrir) {
            item.classList.add("faq__item--aberto");
            icone.textContent = "−";
        }
    });
});

/* ---------- 06 / Formulário de contato ---------- */

var campoWhatsapp = document.querySelector("#whatsapp");

// Máscara (00) 00000-0000
campoWhatsapp.addEventListener("input", function () {
    var n = campoWhatsapp.value.replace(/\D/g, "").slice(0, 11);
    var formatado = n;
    if (n.length > 2) formatado = "(" + n.slice(0, 2) + ") " + n.slice(2);
    if (n.length > 7) formatado = "(" + n.slice(0, 2) + ") " + n.slice(2, 7) + "-" + n.slice(7);
    campoWhatsapp.value = formatado;
});

var formulario = document.querySelector(".formulario");
var avisoFormulario = document.querySelector(".formulario__aviso");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    var nome = document.querySelector("#nome").value.trim();
    avisoFormulario.textContent = "Obrigado, " + nome + "! Recebemos sua mensagem e vamos responder pelo WhatsApp.";
    formulario.reset();
});
