const prompt = require("prompt-sync")();
const d = require("./index")

function main(){
    let scelta 

    do{
            console.log("-----MENU-----")
            console.log("1 - Aggiungi gioco")
            console.log("2 - Mostra giochi")
            console.log("3 - Rimuovi gioco")
            console.log("4 - Cerca gioco")
            console.log("5 - Filtra giochi")
            console.log("5 - Ordina giochi")
            console.log("0 - Esci")

            scelta = prompt("scelta: ")

            switch(scelta){
                case 1:
                    d.aggiungiGioco()
                    break;
                case 2:
                    d.mostraGiochi()
                    break;  
                case 3:
                    d.rimuoviGioco()
                    break;
                case 4:
                    d.cercaGioco()
                    break;
                case 5:
                    d.filtraGiochi()
                    break;  
                case 6:
                    d.ordinGiochi()
                    break;  
            }
    }while(scelta !== "0")
}