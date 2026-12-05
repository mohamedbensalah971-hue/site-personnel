// Validation du formulaire de contact
// Ce fichier vérifie les champs puis ouvre le logiciel de messagerie (mailto).

function validerContact() {
  var nom;
  var email;
  var sujet;
  var message;
  var erreur;
  var mailtoLink;

  // Récupérer les valeurs saisies par l'utilisateur
  nom = document.getElementById("nom").value;
  email = document.getElementById("email").value;
  sujet = document.getElementById("sujet").value;
  message = document.getElementById("message").value;

  // Effacer les anciens messages
  document.getElementById("erreur-contact").innerHTML = "";
  document.getElementById("succes-contact").innerHTML = "";

  // Enlever les styles d'erreur
  document.getElementById("nom").className = "";
  document.getElementById("email").className = "";
  document.getElementById("sujet").className = "";
  document.getElementById("message").className = "";

  // Vérification du nom
  if (nom === "") {
    erreur = "Veuillez saisir votre nom et prénom.";
    document.getElementById("erreur-contact").innerHTML = erreur;
    document.getElementById("nom").className = "champ-erreur";
    document.getElementById("nom").focus();
    return false;
  }

  // Vérification de l'email
  if (email === "") {
    erreur = "Veuillez saisir votre adresse email.";
    document.getElementById("erreur-contact").innerHTML = erreur;
    document.getElementById("email").className = "champ-erreur";
    document.getElementById("email").focus();
    return false;
  }

  // Vérification simple du format email
  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    erreur = "Veuillez saisir une adresse email valide (exemple : nom@email.com).";
    document.getElementById("erreur-contact").innerHTML = erreur;
    document.getElementById("email").className = "champ-erreur";
    document.getElementById("email").focus();
    return false;
  }

  // Vérification du sujet
  if (sujet === "") {
    erreur = "Veuillez saisir le sujet du message.";
    document.getElementById("erreur-contact").innerHTML = erreur;
    document.getElementById("sujet").className = "champ-erreur";
    document.getElementById("sujet").focus();
    return false;
  }

  // Vérification du message
  if (message === "") {
    erreur = "Veuillez saisir votre message.";
    document.getElementById("erreur-contact").innerHTML = erreur;
    document.getElementById("message").className = "champ-erreur";
    document.getElementById("message").focus();
    return false;
  }

  // Si tout est correct, on prépare le lien mailto
  mailtoLink = "mailto:mohamedbensalah971@gmail.com"
    + "?subject=" + encodeURIComponent(sujet)
    + "&body=" + encodeURIComponent("Nom : " + nom + "\nEmail : " + email + "\n\nMessage :\n" + message);

  // Message de succès
  document.getElementById("succes-contact").innerHTML = "Formulaire valide. Votre logiciel de messagerie va s'ouvrir.";

  // Ouvrir le logiciel de messagerie
  window.location.href = mailtoLink;

  // On retourne false pour ne pas recharger la page
  return false;
}

function effacerMessages() {
  // Effacer les messages d'erreur et de succès
  document.getElementById("erreur-contact").innerHTML = "";
  document.getElementById("succes-contact").innerHTML = "";

  // Enlever les styles d'erreur
  document.getElementById("nom").className = "";
  document.getElementById("email").className = "";
  document.getElementById("sujet").className = "";
  document.getElementById("message").className = "";
}
