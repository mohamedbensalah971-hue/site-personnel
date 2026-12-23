// Quiz sur le développement web
// Ce fichier corrige le quiz et affiche la note + les bonnes réponses.

function corrigerQuiz() {
  // Tableau des bonnes réponses (une pour chaque question)
  var bonnesReponses = ["a", "b", "b", "a", "b", "a", "b", "a", "c", "b", "a", "b"];

  // Tableau des textes des bonnes réponses (pour l'affichage)
  var textesReponses = [
    "HyperText Markup Language",
    "<a>",
    "À styliser et mettre en forme la page",
    "<img>",
    "color",
    "À rendre la page interactive",
    "<nav>",
    "Dans la balise <head>",
    "src",
    "# (dièse)",
    "document.getElementById()",
    "<form>"
  ];

  var score = 0;
  var total = bonnesReponses.length;
  var i;
  var choixUtilisateur;
  var options;
  var j;
  var listeCorrections;
  var elementLi;
  var texteCorrection;

  // On récupère la zone où afficher les corrections
  listeCorrections = document.getElementById("liste-corrections");
  listeCorrections.innerHTML = "";

  // Boucle sur toutes les questions
  for (i = 0; i < total; i++) {
    // Nom de la question : q1, q2, q3, ...
    var nomQuestion = "q" + (i + 1);
    choixUtilisateur = "";

    // On récupère tous les boutons radio de cette question
    options = document.getElementsByName(nomQuestion);

    // On cherche l'option cochée
    for (j = 0; j < options.length; j++) {
      if (options[j].checked) {
        choixUtilisateur = options[j].value;
      }
    }

    // On compare la réponse de l'utilisateur avec la bonne réponse
    if (choixUtilisateur === bonnesReponses[i]) {
      score = score + 1;
      texteCorrection = "Question " + (i + 1) + " : Correct. Bonne réponse : " + textesReponses[i];
    } else {
      if (choixUtilisateur === "") {
        texteCorrection = "Question " + (i + 1) + " : Pas de réponse. Bonne réponse : " + textesReponses[i];
      } else {
        texteCorrection = "Question " + (i + 1) + " : Incorrect. Bonne réponse : " + textesReponses[i];
      }
    }

    // On ajoute la correction dans la liste
    elementLi = document.createElement("li");
    elementLi.textContent = texteCorrection;

    // Couleur selon correct ou incorrect
    if (choixUtilisateur === bonnesReponses[i]) {
      elementLi.className = "reponse-juste";
    } else {
      elementLi.className = "reponse-fausse";
    }

    listeCorrections.appendChild(elementLi);
  }

  // Affichage du score
  document.getElementById("score-quiz").innerHTML = "Votre note : " + score + " / " + total;

  // Message selon le score
  var message;
  if (score === total) {
    message = "Excellent ! Vous maîtrisez très bien les bases du web.";
  } else if (score >= 8) {
    message = "Très bien ! Vous avez de bonnes connaissances en développement web.";
  } else if (score >= 5) {
    message = "Correct. Continuez à réviser les bases du HTML, CSS et JavaScript.";
  } else {
    message = "Courage ! Revoyez les notions de base et réessayez.";
  }
  document.getElementById("message-quiz").innerHTML = message;

  // Afficher le bloc résultat
  document.getElementById("resultat-quiz").style.display = "block";

  // Remonter vers le résultat
  document.getElementById("resultat-quiz").scrollIntoView();
}

function effacerResultat() {
  // Cette fonction cache le résultat quand on clique sur Réinitialiser
  document.getElementById("resultat-quiz").style.display = "none";
  document.getElementById("score-quiz").innerHTML = "";
  document.getElementById("message-quiz").innerHTML = "";
  document.getElementById("liste-corrections").innerHTML = "";
}
