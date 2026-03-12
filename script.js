function gerarNumeros(){

let quantidade = document.getElementById("quantidade").value
let resultado = document.getElementById("resultado")

resultado.innerHTML = ""

for(let k=0; k<quantidade; k++){

let numeros=[]
let estrelas=[]

for(let i=0;i<5;i++){
numeros.push(Math.floor(Math.random()*50)+1)
}

for(let i=0;i<2;i++){
estrelas.push(Math.floor(Math.random()*12)+1)
}

resultado.innerHTML += `
<p class="fs-5">
Chave ${k+1}: 
${numeros.join(" - ")} ⭐ ${estrelas.join(" - ")}
</p>
`

}

}