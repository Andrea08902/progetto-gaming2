"use strict"
const prompt = require("prompt-sync")();

let giochi = []

// funzione che permette di aggiungere un gioco alla collezione con input 

function aggiungiGioco(){
    let titolo = prompt("Inserisci il titolo del gioco: ");
    let genere = prompt("Inserisci il genere del gioco: ");
    let piattaforma = prompt("Inserisci la piattaforma del gioco: ");
    let anno = prompt("Inserisci l'anno di uscita del gioco: ");
    let gioco = {titolo,genere,piattaforma,anno};
    giochi.push(gioco)

    console.log("Gioco aggiunto con successo!!!!")
}

//funzione che mostra tutti i giochi presenti

function mostraGiochi(){
    if(giochi.length === 0){
        console.log("Nessun gioco presente nella collezione")
        return
    }

    giochi.forEach((g,i) =>{
        console.log(`${i} - ${g.titolo} - (${g.piattaforma})`)
    })
}

//funzione che permette di rimuovere un gioco dalla collezione con input 

function rimuoviGioco(){
    mostraGiochi()

    const indice = prompt("Inserisci gioco da rimuovere: ")

    if(indice>=0 && indice < giochi.length){
        giochi.splice(indice,1)
        console.log("Gioco rimosso con successo!!!")
    }else{
        console.log("Indice non valido!!!")
    }
}

//funzione che permette il filtraggio dei giochi per piattaforma o genere con input

function filtraGiochi(){
    const tipo = prompt("Filtra per (piattaforma/genere): ")
    const valore = prompt("Valore: ").toLowerCase()

    const risultati = giochi.filter(g=> g[tipo].toLowerCase() === valore)

    console.log(risultati)
}

// ordinamento dei giochi per anno o titolo

function ordinGiochi(){
    const criterio = prompt("Ordina per (anno/titolo): ")

    if(criterio === "titolo"){
        giochi.sort((a,b) => a.titolo.localeCompare(b.titolo))
    }else if(criterio === "anno"){
        giochi.sort((a,b)=>a.anno - b.anno)
    }

    mostraGiochi()
}

module.exports = {
    aggiungiGioco,
    rimuoviGioco,
    mostraGiochi,
    filtraGiochi,
    ordinGiochi
}