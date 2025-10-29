// Criando um array com as imagens e informações do banner
const bannerItems = [
    {
        imagem:"./src/assets/messi.png",
        titulo:"Caçador de bruxas",
        descricao :"Caça bruxas com varinhas"
    },
    {
        imagem:"./src/assets/neymar.png",
        titulo:"Comedor de códigos",
        descricao:"Lancha funções com café da tarde",

    },
    // {
    //     imagem:"./src/assets/messi.png",
    //     titulo:"Coach City- Treino para a vida",
    //     descricao:"Com grandes códigos vem grandes responsabilidades"
    // },
    
];

// Declarando as variaveis e elementos com dom (document object model)
const tempo = 5000; // tempo em milissegundos
const elementoBanner= document.querySelector(".banner");
const elementoTitulo=document.querySelector(".banner-titulo");
// const elementoDescricao=document.querySelector(".banner-descricao");


let i = 0;

//Criando a função slideShow

//  Criando a função slideShow
function slideShow(){

    // ALTERA A IMAGEM DO FUNDO DO BANNER
    elementoBanner.style.backgroundImage = `url(${bannerItems[i].imagem})`;
    elementoTitulo.textContent = bannerItems[i].titulo;

    console.log(`OBJETO ATUAL ${i}`);
    console.log(`IMAGEM ${bannerItems[i].imagem}`);
    console.log(`BANNER ${bannerItems[i].titulo}`);

    i ++;

    if(i >= bannerItems.length){
        i = 0;
    }

    setTimeout(slideShow, tempo);
}

slideShow();