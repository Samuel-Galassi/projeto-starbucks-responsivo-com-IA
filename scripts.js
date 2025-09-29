










let circulo=document.querySelector(".circulo")
let imagemCopo = document.querySelector(".imagem-copo")

function mudarCor(cor){
    console.log(cor)

    circulo.style.backgroundColor=cor
}

 function trocaImagem(imagem){
  imagemCopo.src = "./img/" + imagem
 }



