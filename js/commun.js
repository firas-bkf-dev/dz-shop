// =============================================================
// commun.js — les outils utilisés par TOUTES les pages de DZShop
// -------------------------------------------------------------
// Ce fichier est chargé EN PREMIER, avant panier.js et avant le
// script de la page (catalogue.js, fiche-produit.js, page-panier.js).
// =============================================================

// ---------- Les produits, lus dans produits.json ----------
// Au début, le tableau est vide. chargerProduits() le remplit.
let produits = [];

// Lit le fichier produits.json, puis range son contenu dans « produits ».
// « async » : cette fonction prend du temps (on doit attendre le fichier).
async function chargerProduits() {
  const reponse = await fetch('produits.json');   // 1. on demande le fichier, on ATTEND la réponse
  if (!reponse.ok) {
    throw new Error('produits.json introuvable');
  }
  produits = await reponse.json();                // 2. le texte JSON devient un tableau
}

// Pour afficher un joli nom à la place du code de la catégorie
const nomsCategories = {
  gaming: 'Gaming',
  audio: 'Audio',
  informatique: 'Informatique',
  telephonie: 'Téléphonie',
  maison: 'Maison connectée'
};

// 5500 → "5 500 DA"
function formaterPrix(prix) {
  return prix.toLocaleString('fr-FR') + ' DA';
}

// Retrouve un produit du catalogue grâce à son id : 'p3' → l'objet du clavier.
// Si aucun produit n'a cet id, la fonction renvoie undefined.
function trouverProduit(id) {
  return produits.find(function (produit) {
    // String(...) des deux côtés : l'id lu dans l'adresse est TOUJOURS un texte ("3"),
    // alors que dans le catalogue il peut être un texte ("p3") ou un nombre (3).
    return String(produit.id) === String(id);
  });
}

// Affiche un petit message en bas de l'écran, qui disparaît tout seul
function afficherMessage(texte) {
  // S'il y a déjà un message affiché, on l'enlève d'abord
  const ancien = document.querySelector('.message-flash');
  if (ancien !== null) {
    ancien.remove();
  }

  const message = document.createElement('div');
  message.className = 'message-flash';
  message.textContent = texte;
  document.body.appendChild(message);

  // Dans 2500 millisecondes (2,5 secondes), on le retire de la page
  setTimeout(function () {
    message.remove();
  }, 2500);
}
