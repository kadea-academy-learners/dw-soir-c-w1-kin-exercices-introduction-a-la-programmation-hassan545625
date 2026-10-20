# RECHERCHES — Semaine 13

> Pour chaque exercice : reformule avec tes mots (pas de copier-coller), ajoute un test que tu as exécuté toi-même,
> et cite une source précise (une page, pas juste « Google »). MDN en français est la référence.
> Si tu as utilisé une IA, indique ton prompt et vérifie sa réponse sur MDN.
> Ne modifie pas les titres `## F1 — …` : ils servent à l'évaluation automatique.

## F1 — Ma carte d'apprenant

**Question :** Pourquoi typeof null renvoie-t-il 'object' alors que null n'est pas un objet ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

**null n'est pas un objet: c'est une valeur primitive qui veut dire "volontairement vide" c'etait logique n'est pas une bug qui s'affiche sur le programme c'est une logique créer par les premiers programmeur qui avaient crée javascript. null était répresenté par un "pointeur null", c'est à dire une valeur faite uiquement de zéro.Du coup. Javascript lisait l'etiquette 0 et en deduisait que null était un objet. C'etait une erreur d'implémentation

**Mon test dans la console :**

```js
const ancienneFormation = null;
console.log(typeof ancienneFormation);
// Résultat obtenu : object
```

**Source :** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof

**IA utilisée ? (prompt + vérification sur MDN) :** oui, j'ai demande pourquoi typeof null renvoie object, puis j'ai vérifié sur MDN

## F2 — Le convertisseur de saisie

**Question :** Qu'est-ce que NaN, et pourquoi NaN === NaN renvoie false ? Quelle fonction utiliser pour le détecter ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :** qu'est ce que NaN veut dire Not a Number: le résultat d'un calcul impossible, comme Number('abc') que je viens d'exécuter. pourquoi NaN === NaN renvoie false par ce que NaN ne représentes pas une valeur précise : il veut dire "le résultat d'un calcul impossible". Deux calculs impossibles différents donc on ne peut pas utiliser === pour le détecter : on utilise 
Number.isNaN().

**Mon test dans la console :**

```js
  console.log(NaN === NaN);                 // Résultat obtenu : false
  console.log(Number.isNaN(Number('abc')))  // Résultat obtenu : true
```

**Source :** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isNaN

**IA utilisée ? (prompt + vérification sur MDN) :** oui, j'ai demande pourquoi NaN === NaN renvoie false, puis j'ai vérifié sur MDN

## F3 — Pair ou impair : le tirage des tickets

**Question :** Que renvoie -7 % 2 ? Déduis-en pourquoi il vaut mieux tester % 2 !== 0 plutôt que % 2 === 1 pour détecter un nombre impair.

**Ma réponse (avec mes mots, 3 à 5 lignes) :** -7 % 2 renvoie -1, et non 1. en JavaScript le reste d'une division garde le signe du nombre de départ. comme -7 est négatif et non positive.

...

**Mon test dans la console :**

```js
console.log(-7 % 2);   // Résultat obtenu : -1
```

**Source :** https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder

**IA utilisée ? (prompt + vérification sur MDN) :** oui, je l'ai demande comment -7 % 2 peut renvoie -1 mais pas 1.

## F4 — Le contrôleur du bus

**Question :** Peut-on enchaîner plusieurs ternaires ? Pourquoi est-ce souvent déconseillé ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :** oui, c'est tout à fait possible en JavaScript. On appelle cela des ternaires imbriqués. par exemple au lieu d'utiliser un grand if/else if/ else, on pourra écrire ton tarif sur une seule ligne comme ceci : 
const tarif = age < 5 ? '0 FC' : age < 18 ? '500 FC' : '1000 FC';. il est déconseillé pour la lisibilité, la maintenance et les bugs et à la fin le débogage pour n'est pas perdre du temps lorsque un autre developpeur viendra voir ton code.

...

**Mon test dans la console :**

```js
const age = 16;
const status = age >= 18 ? 'majeur' : 'mineur'
console.log(status);  // Affich 'mineur'
```

**Source :** L'opérateur conditionnel - JavaScript | MDN

https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Operators/Conditional_operator

**IA utilisée ? (prompt + vérification sur MDN) :** oui, je l'ai demande qu'est ce que le ternaires et pourquoi est-t-il déconseille.

## F5 — Ma première fonction fléchée

**Question :** Quand peut-on enlever les parenthèses autour des paramètres, et quand peut-on enlever return et les accolades ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**Nous pouvons enlever les parenthèses uniquement si la fonction a exactement un seul paramèttre.
On pourra enlever les accolades et le return uniquement si le corps de la fonction ne contient qu'une seule expression (une seule ligne de code qui produit une valeur). C'est ce qu'on appelleun retour implicite. Conclusion est que une fonction flèche peut etre écrite de facon plus courte. On peut enlevr les parenthèses autour du paramèttre quand il n'y en a qu'un : prenom =>... Elles restent obligatoire avec zéro paramèttre ou avec plusieur: () =>... et (a, b) pour returne on fera (nombre) => nombre * nombre, et la forme avec accolades { return ... } quand la fonction a plusieur ligne

...

**Mon test dans la console :**

```js
const carre = (nombre) => { nombre * nombre };
console.log(carre(7));       // Résultat obtenu : undefined
```

**Source :** Expressions de fonctions fléchées - JavaScript | MDN

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions

**IA utilisée ? (prompt + vérification sur MDN) :** oui, j'ai demandé quand on peut enlever les parenthèses et le return, puis verifiésur MDN

## F6 — Le compte à rebours

**Question :** À quoi sert le mot-clé continue ? Quelle différence avec break ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :** continue dit à la boucle: arrete ce tour-ci, et passe directement au tour suivant. Le reste du bloc de la boucle n'est pas exécuté pour ce tour, mais la boucle continue. Dans le programme quand le nombre vaut 5, continue saute le console.log. La boucle passe ensuite à 4, puis continue normalement. Pour break: break arrete toute la boucle immédiatement. plus aucun tour n'est exécuté. Si on remplacait continue par break dans le F6 la boucle s'arreterait à 5, et on n'afficherait ni 4, ni 3, ni 2, ni 1.

...

**Mon test dans la console :**

```js
// Test avec continue : 3, puis 1 (le 2 est sauté)
// Test avec break : 3, seulement (la boucle s'arrete au 2)
```

**Source :** Continuer - JavaScript | MDN

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/continue

**IA utilisée ? (prompt + vérification sur MDN) :** oui, je l'ai demandé a quoi sert continue et qu'elle est la difference entre les deux.

## M1 — FizzBuzz kinois

**Question :** Pourquoi FizzBuzz est-il célèbre dans les entretiens d'embauche de développeurs ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**FizzBuzz est un exercice très simple, mais il sert à trier rapidement les candidats. Quelqu'un qui connait les bases de la programmation le résout en quelque minutes. Quelqu'un qui ne sait pas coder ou qui bloque sur les conditions ne le résout pas. Ces avantages sont: Il teste la logique, il est rapide, il révèle les pièeges. Cette methode de donner aux candidats ces épreuve c'etait aux années 2000 des candidats n'arrive pas a traiter certain logique des programmes ce pour cela les developpeurs senior l'ont approuve comme une teste pour etre embauche.

...

**Mon test dans la console :**

```js
console.log(testerFizzBuzz(15));      // Résultat obtenu : MaleWewa
console.log(testerFizzBuzz(3));      // Résultat obtenu : Malewa
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** Oui, je l'ai demande pourquoi FizzBuzz est-il important dans l'entretiens d'embauche.

## M2 — Le distributeur automatique (DAB)

**Question :** Comment afficher 75000 sous la forme 75 000 avec toLocaleString() ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**POUr afficher 75000 sous la forme 75 000 avec toLocaleString il faut faire console.log((75000).toLocaliseString('fr-FR'));. Le nombre doit etre entre parenthèse pour pouvoir appeler une méthode dessus. .toLocaliseString('fr-FR') c'est la méthode formate le nombre semon les règles de la langue francaise ('fr-FR). Sans le fr-FR, le séparateur peut etre différent selon le navigateur ou la machine (virgule, point, espace fine insécable).

...

**Mon test dans la console :**

```js
console.log((75000).toLocaleString('fr-FR'));       // Résultat obtenu : 75 000
```

**Source :** Number.prototype.toLocaleString() - JavaScript | MDN

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString

**IA utilisée ? (prompt + vérification sur MDN) :** Oui, je l'ai demande comment mettre de l'espacement dans le montant comme 75000.

## M3 — Le détecteur de champs vides (Truthy / Falsy)

**Question :** Quelle est la liste complète des valeurs falsy en JavaScript ? (Indice : il y en a plus que dans cet exercice.)

**Ma réponse (avec mes mots, 3 à 5 lignes) :** La liste complétes des valeurs falsy en JavaScript sont : false, 0, '', null, underfined et NaN

...

**Mon test dans la console :** 

```js
console.log(Boolean(''), Boolean(0), Boolean(NaN));     // false false false
```

**Source :** Falsy - Glossaire | MDN

https://developer.mozilla.org/en-US/docs/Glossary/Falsy

**IA utilisée ? (prompt + vérification sur MDN) :** Oui, je l'ai demande ce quoi falsy sur JavaScript.

## M4 — Le score par défaut : || contre ??

**Question :** Que fait l'opérateur ?? (coalescence des nuls) et en quoi est-il différent de || ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**?? renvoie la valeur de gauche. sauf si elle vaut null ou undefined. Dans ce cas, il renvoie la valeur de droite. C'est une valeur par défaut, mais seulement pour l'absence de valeur.

...

**Mon test dans la console :**

```js
console.log(0 || 5);    // Résultat obtenu : ...
console.log(0 ?? 5);    // Résultat obtenu : ...
```

**Source :** Opérateur de fusion nul (??) - JavaScript | MDN

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing

**IA utilisée ? (prompt + vérification sur MDN) :** Oui, je l'ai demande quel est l'utilisation de l'operateur ?? .

## M5 — La vitre teintée (portée de bloc)

**Question :** Pourquoi var est-il banni du code moderne ? Cherche ce que sont la portée de fonction et le « hoisting ».

**Ma réponse (avec mes mots, 3 à 5 lignes) :** var a une portée de fonction (ou globale si elle est hors fonction). Elle ne s'arrete pas aux accolades d'un if ou d'une boucle. 
let et const ont une portée de bloc: elles restent  dans les accolades oû elles sont déclarées.

...

**Mon test dans la console :**

```js
console.log(pays);         // ce que caffiche ?
var pays = 'pays';
if (true) {
  var ville = 'kinshasa';
}
console.log(ville);    // et ici?
```

**Source :** var - JavaScript | MDN

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/var

**IA utilisée ? (prompt + vérification sur MDN) :** Oui, Je l'ai demande pourquoi var a été banni.

## M6 — Le détective du return

**Question :** Le troisième bug vient de l'« insertion automatique de point-virgule » (ASI). Explique ce mécanisme en 3 lignes.

**Ma réponse (avec mes mots, 3 à 5 lignes) :** ASI: veut dire Insertion automatique de point-virgule. En JavaScript n'existe pas toujour le ; à la fin d'une instruction : s'il manque, le moteur en ajoute un lui-même, en général à la fin de la ligne. Cette règle sert à éviter des erreurs quand on oubliele ;, mais elle peut aussi changer le sens du code 

...

**Mon test dans la console :**

```js
 function donnerNombre() {
  return
    42;
 }
 console.log(donnerNombre());
```

**Source :** return - JavaScript | MDN

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return

**IA utilisée ? (prompt + vérification sur MDN) :** Oui, je l'ai demande ce quoi une détective return.

## M7 — La tirelire numérique

**Question :** Cite tous les opérateurs d'affectation composée (+=, -=…) et donne un exemple pour chacun.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M8 — La batterie qui se décharge

**Question :** Quelle est la différence entre while et do...while ? Que donnerait l'étape 4 avec un do...while ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A1 — Kadea Express v2 : le calculateur de livraison

**Question :** Pourquoi 0.1 + 0.2 ne donne-t-il pas 0.3 en JavaScript ? Et pourquoi toFixed() est un piège si on veut continuer à calculer ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A2 — Le moteur de paie v2

**Question :** La méthode .reduce() n'a pas été vue en atelier. Explique ce qu'elle fait et réécris l'étape 2 avec elle.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A3 — L'inventaire en console

**Question :** Comment afficher seulement les colonnes nom et stock avec console.table() ? Et que renvoient .find() et .filter() quand rien ne correspond ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A4 — Le classement de la promo

**Question :** Comment classer le bulletin de la meilleure à la moins bonne moyenne avec .sort() ? Pourquoi .sort() modifie-t-il le tableau d'origine, et comment l'éviter ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A5 — Le nombre mystère

**Question :** Explique la « recherche dichotomique » et pourquoi 7 essais suffisent toujours pour trouver un nombre entre 1 et 100.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non
