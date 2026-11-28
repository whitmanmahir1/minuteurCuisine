const DUREE_MINUTE = 1000;

function minuteurCuisine(){
    const DUREE_TOTALE = 8;
    let minutes = 0;

    console.log("=== CUISSON DES PATES ===");
    console.log("Faites bouillir l'eau avant de commencer");
    console.log("Debut de la cuisson des pates (8 minutes)");

    const intervalle = setInterval(() => {
        minutes++;
        console.log(`${minutes} minute(s) ecoulee(s)`);

        if (minutes === DUREE_TOTALE / 2){
            console.log("Mi-cuisson des pates atteinte");
        }

        if (minutes === DUREE_TOTALE){
            clearInterval(intervalle);
            console.log("Les pates sont pretes, Bon appetit");
        }
    }, DUREE_MINUTE);
}

minuteurCuisine();