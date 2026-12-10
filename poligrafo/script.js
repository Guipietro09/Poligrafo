function analisar() {

    let respostasSim = 0;

    for(let i = 1; i <= 10; i++){

        let resposta = document.querySelector(
            `input[name="q${i}"]:checked`
        );

        if(resposta && resposta.value === "sim"){
            respostasSim++;
        }

    }

    let classificacao = "";
    let mensagem = "";

    if(respostasSim < 5){

        classificacao = "Inocente";
        mensagem =
        "As evidências apresentadas não indicam envolvimento significativo na ocorrência.";

    }
    else if(respostasSim === 5){

        classificacao = "Suspeita";
        mensagem =
        "Foram encontrados indícios que justificam investigação adicional.";

    }
    else if(respostasSim >= 6 && respostasSim <= 8){

        classificacao = "Cúmplice";
        mensagem =
        "A quantidade de evidências sugere possível participação indireta no crime.";

    }
    else{

        classificacao = "Culpada";
        mensagem =
        "O nível de envolvimento indicado pelas respostas é extremamente alto.";

    }

    document.getElementById("resultado").innerHTML = `
        <h2>Resultado da Investigação</h2>
        <p><strong>Respostas SIM:</strong> ${respostasSim}</p>
        <p><strong>Classificação:</strong> ${classificacao}</p>
        <p>${mensagem}</p>
    `;
}