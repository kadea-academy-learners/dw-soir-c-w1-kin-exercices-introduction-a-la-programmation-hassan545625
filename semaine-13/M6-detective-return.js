// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
M6 — Le détective du return (Niveau 2 — Moyen)

Objectif : distinguer return et console.log() et traquer les undefined.

Consignes : chacune des trois fonctions de la zone de travail a un bug.
Trouve-le, explique-le en commentaire, corrige-le.

Code fourni :
const doubler = (n) => { n * 2; };
console.log(doubler(4));           // undefined ?!

const calculerTva = (prix) => { console.log(prix * 0.16); };
const total = calculerTva(1000) + 500;
console.log(total);                // NaN ?!

const saluer = (prenom) => {
  return
    \`Mbote \${prenom}\`;
};
console.log(saluer('Ney'));        // undefined ?!

Résultat attendu après correction :
8, 660, Mbote Ney

Recherche (à rédiger dans RECHERCHES.md) :
Le troisième bug vient de l'« insertion automatique de point-virgule » (ASI). Explique ce mécanisme en 3 lignes.
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)
// Prédication ligne 35 (doubler) : sur la programme doubler : il ne marche pas par ce que on avait pas appéle le return les programmes s'arrête juste sur console.log.
// Prédication ligne 39 (total) : les programmes multiplie juste le 1000 * 0.16 pas le reste de 500 et pour cela les programmes s'arrête juste sur 160.
// Prédication ligne 45 (saluer) : 

const doubler = (n) => { return n * 2; n * 2; };
console.log(doubler(4));           // undefined ?!

const calculerTva = (prix) => { return(prix * 0.16); };
const total = calculerTva(1000) + 500;
console.log(total);                // NaN ?!

const saluer = (prenom) => {return  `Mbote ${prenom}`;};
console.log(saluer('Ney'));        // undefined ?!
