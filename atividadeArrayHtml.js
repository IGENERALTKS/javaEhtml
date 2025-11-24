let macarraoBolonhesa =["macarrão","carne moída","queijo","leite","tomate"];
let estrogonoff =["peito de frango","catchup","champignom", "mostarda"];
let listas = ["macarraoBolonhesa","estrogonoff"];
let escolha = 0
console.log("Bem vindo à sua lista de compras!! \nVocê criou essas separações: ");
for(i=0;i<listas.length;i++){
    console.log(i+1,"-", listas[i]);
}

for(i=0;i<listas.length;i++){
    console.log("A separação de número ",i+1,"possui esses itens:")
    if(i+1===1){
        for(j=0;j<macarraoBolonhesa.length;j++){
            console.log("-", macarraoBolonhesa[i]);
        }
    }if(i+1===2){
        for(j=0;j<estrogonoff.length;j++){
            console.log("-", estrogonoff[i]);
        }
}
}



