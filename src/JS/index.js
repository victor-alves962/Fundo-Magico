document.addEventListener("DOMContentLoaded", function(){ /**o addeventlistener -> SIGNIFICA ADICIONAR UM EVENTO DE ESCUTA */ 
    console.log("Documento carregado ")                  /**O DOM -> TBM É O DOCUMENT, CONTENTLOADED -> SIGNICA QUE QNDO ELE TERMINAR DE CARREGAR O CONTEÚDO DO HTML ELE VAI DISPARAR UMA FUNÇÃO -> FUNCTION*/


// Objetivo:
// Enviar um texto de um formulário para uma API do n8n e exibir o resultado o código html, css e colocar a animação no fundo da tela do site.

// Passos:
// 1. No JavaScript, pegar o evento de submit do formulário para evitar o recarregamento da página.
const formulario = document.querySelector(".form-group"); /** o ponto antes do nome é pq é uma classe */ /**aqui pegamos o formulário */
const descricaoInput = document.getElementById("description");
const codigoHtml = document.getElementById("html-code");
const codigoCss = document.getElementById("css-code");
const secaoPreview = document.getElementById("preview-section");
/**agora impedir o envio do formulário */
formulario.addEventListener("submit", async function (evento){
    evento.preventDefault(); // evita o carregamento da página

    // 2. Obter o valor digitado pelo usuário no campo de texto.
    const descricao = descricaoInput.value.trim();//value-> pegarmos o valor digitado pelo usuario, trim -> tira os espaços em branco do começo e do fim do valor do campo

    if(!descricao){ // se não vier nenhuma descrição, vamos fazer um return, ou seja, vamos parar o código, pq n tem nada p enviar.
        return;
    }
    
    // 3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
    mostrarCarregamento(true); //invocamos o método passando um parâmetro pra ele que no caso é o true


    // 4. Fazer uma requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição em formato JSON.

    try{ // vai tentar executar o código que está dentro dele, se funcionar blz, senão vai para o catch, serve p pegar algum dado
        const resposta = await fetch("https://allan043.app.n8n.cloud/webhook/fundo-magico", { //await explicado no caderno, isso é uma função assíncrona
            method: "POST", /*método que iremos usar, q seria o post*/
            headers: { //cabeçalhos, que tbm serão objetos, tipo do conteúdo, q no caso é uma aplication/json
                "Content-Type": "application/json"
            },
            body: JSON.stringify({descricao}) //corpo/ body -> q é a descrição ou texto que iremos mandar
        }) 
        const dados = await resposta.json();

        codigoHtml.textContent = dados.html || ""; //aqui é o código que vai sair e aparecer na barra hmlt, e abaixo o css
        codigoCss.textContent = dados.css || "";

        secaoPreview.style.display = "block";
        secaoPreview.innerHTML = dados.html || "";



        //aqui é para aparecer o background que solicitamos no nosso sistema para aparecer nele, tipo, o fundo q escolhermos aparecer para vermos 
        let tagEstilo = document.getElementById("estilo-dinamico");
        //se essa tag ja existir, remover ela antes de criar uma nova
        if(tagEstilo){
            tagEstilo.remove();
        }

        if(dados.css){
            tagEstilo = document.createElement("style");
            tagEstilo.id = "estilo-dinamico";
            tagEstilo.textContent = dados.css;
            document.head.appendChild(tagEstilo);
        }

    }catch(error){
        console.log("Erro ao enviar a requisição:", error); // aí no parametro error vai aparecer o que colocamos entre aspas duplas
        codigoHtml.textContent = "Não consegui gerar o HTML, tente novamente.";
		codigoCss.textContent = "Não consegui gerar o CSS, tente novamente.";
		secaoPreview.innerHTML = "";
    }finally{ // aqui é o finalmente, assim q terminar e der tudo certo cai aqui, se der erro tbm cai aqui
        mostrarCarregamento(false); 
    }
});

function mostrarCarregamento(estaCarregando){ //aqui vai ser para mudar o que aparecerá no botão ao clicarmos no mesmo
    const botaoEnviar = document.getElementById("generate-btn");
    if(estaCarregando){
        botaoEnviar.textContent = "Carregando Background..."; //caso seja verdadeiro aparecerá isso no botão após clicarmos nele
    }else{
        botaoEnviar.textContent = "Gerar Background Mágico";// se falso aparecerá esse texto
    }
}    


// 5. Receber a resposta da API do n8n (esperando um JSON com o código HTML/CSS do background).
// 6. Se a resposta for válida, exibir o código HTML/CSS retornado na tela:
//    - Mostrar o HTML e CSS gerado em uma área de preview.
//    - Inserir o CSS retornado dinamicamente na página para aplicar o background.
// 7. Remover o indicador de carregamento após o recebimento da resposta.`

});