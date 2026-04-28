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
    }
}

//funzione che permette di rimuovere un gioco dalla collezione con input 

function rimuoviGioco(){
    const titolo = prompt("Inserisci gioco da rimuovere: ");
    const lunghezzaPrima = giochi.lenght;
    giochi = giochi.filter(g=>g.titolo.toLowerCase() !== titolo)

    if(giochi.lenght < lunghezzaPrima){
        console.log("Gioco rimosso con successo");
    } else{
        console.log("Gioco non trovato");
    }
}

function visualizzaCollezione(){
    giochi.forEach((g,i) => {
        console.log(`${i} - ${g.titolo} - (${g.piattaforma})`);
    })
}    

module.exports = {
    aggiungiGioco,
    rimuoviGioco,
    visualizzaCollezione
}