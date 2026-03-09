function gerarNumeros(){

    let numeros=[]
    let estrelas=[]

    for(let i=0; i<5; i++){

        let n = Math.floor(Math.random()*50)+1
        numeros.push(n)
    }

    for(let i=0; i<2; i++){

        let e = Math.floor(Math.random()*12)+1
        estrelas.push(e)
    }

    document.getElementById("numeros").innerHTML = numeros.join(" - ")
    document.getElementById("estrelas").innerHTML = estrelas.join(" - ")
}