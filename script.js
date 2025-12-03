// mon tableau de questions
let questions = ["qui est le roi des animaux ?", "quel est l'animal qui court le plus vite ?"];

//mon tableau de réponses
let reponses = ["lion","guepard"];


//le prompt aka tellement facile que c dur
let rep = prompt

//un reponse une question non l'inverse plutot
//d'apres NICO la position de la question donnera la position de la reponse(merci nico!)



let compteur=0;
questions.forEach(question => {
 
    console.log(question)
    const maReponse = prompt(question);
 
    if(maReponse===reponses[compteur]){
alert("bien joué")
}else {
 alert("c'est loupé")
}
compteur=compteur+1;
});
