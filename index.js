"use strict"
const prompt = require("prompt-sync")();

function aggiungiGioco(){
    let titolo = prompt("Inserisci il titolo del gioco: ");
    let genere = prompt("Inserisci il genere del gioco: ");
    let piattaforma = prompt("Inserisci la piattaforma del gioco: ");
    let anno = prompt("Inserisci l'anno di uscita del gioco: ");
    let gioco = {
        titolo: titolo,
        genere: genere,
        piattaforma: piattaforma,
        anno: anno
    };
    return gioco;
}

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

module.exports = {
    aggiungiGioco,
    rimuoviGioco
}