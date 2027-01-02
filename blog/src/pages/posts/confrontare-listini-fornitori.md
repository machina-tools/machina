---
layout: ../../layouts/PostLayout.astro
title: "Come confrontare due listini fornitori quando il prezzo più basso non basta"
date: "2027-01-02"
description: "Otto pezzi da comprare, due offerte e una scorta da proteggere. Prova il confronto tra prezzi e disponibilità con dati di esempio, senza caricare file."
tag: "E-commerce"
lang: "it"
readingTime: 2
ogImage: "https://machina.chat/demos/previews/listini.webp"
---

Hai venduto otto pezzi dello stesso articolo e devi riordinarli oggi. Nord chiede 6,20 € a pezzo, Sud 7 €. Scegliendo Nord spenderesti 6,40 € in meno. Ma il suo listino indica nove pezzi disponibili e risale a ieri.

[Prova a confrontare i due listini con Listini →](/demos/listini/)

## Tieni conto delle scorte che potrebbero essere già impegnate

Supponi di voler lasciare due pezzi di riserva a ciascun fornitore per assorbire eventuali vendite dopo l’ultimo aggiornamento. Vuoi anche ricevere tutti gli otto pezzi in una sola spedizione.

- **Nord** ha 9 pezzi. Tolta la riserva, puoi contarne 7. Ne manca uno.
- **Sud** ne ha 24. Te ne restano 22 utilizzabili, quindi puoi ordinare l’intero lotto a **56 €**.

Se Nord ti conferma lo stock aggiornato e decidi che basta un pezzo di riserva, tornano disponibili tutti e otto i pezzi necessari. Il totale scende a **49,60 €**. Nella demo puoi cambiare la riserva e vedere la scelta aggiornarsi. Una riserva più bassa comporta anche un rischio maggiore se la giacenza è incerta.

## Quanto margine rimane?

Con un prezzo di vendita di 12 € per pezzo, da Sud rimangono 5 € su 12, cioè il 41,67%. Da Nord restano 5,80 € su 12, cioè il 48,33%. Sono margini lordi sul prezzo di vendita, calcolati al netto dell’IVA e prima di trasporto e commissioni. Se la spedizione da Nord costa 7 € in più, il vantaggio si perde.

## Prova il controllo sui tuoi fogli

Usa una colonna di testo per il codice articolo. Il codice `0012` potrebbe essere diverso da `12`. Allinea unità di misura e prezzi, poi sottrai la riserva alla disponibilità di ogni fornitore. Escludi le offerte con pezzi insufficienti, confronta i costi rimanenti e verifica il margine minimo. Se lo stesso fornitore riporta due prezzi diversi per lo stesso codice, metti la riga in verifica prima di ordinare.

[Apri l’esempio gratuito e guarda anche le righe da verificare](/demos/listini/). Funziona con dati simulati. Non serve un account.

Stiamo valutando una versione offline per confrontare fino a otto listini CSV ed esportare il risultato. Se ti sarebbe utile, [segnala il tuo interesse a 29 € una tantum](/contact/?prodotto=listini). Puoi indicare quanti file confronti e con quale frequenza. Nessun pagamento o prenotazione. Tieni i tuoi listini sul tuo computer.
