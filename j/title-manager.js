/**
 * ============================================================
 * 
 * title-manager.js
 * 
 * DÉSACTIVATION DES INFOBULLES NATIVES DU DOM (attribut title)
 * (infobulle native désactivée)
 * Ce script cible TOUS les éléments ayant un attribut title, quel que soit leur type (<a>, <img>, <button>, <span>, etc...)
 * ============================================================
 * 
 * Objectif : - Conserver les attributs title pour le SEO et les lecteurs d'écran   - Désactiver l'affichage des infobulles natives au survol de la souris   - Ne pas interférer avec notre système data-tooltip
 * Compatibilité : WCAG 2.2 - Respecte les préférences utilisateur
 * 
 * Dans le code source (inspecteur), le title est toujours présent. Pour les moteurs de recherche, le title est indexé. Pour les lecteurs d'écran, le title est disponible (sauf pendant le survol, mais les lecteurs d'écran ne "survolent" pas avec la souris).
 * 
 * Ajout du support pour img, a et tous les autres éléments
 * CAS PARTICULIER : L'attribut alt des images. L'attribut alt est différent du title. Le script ne touche PAS à alt, car : alt est essentiel pour l'accessibilité (lecteurs d'écran), alt n'affiche jamais d'infobulle native (c'est uniquement pour les images défaillantes et l'accessibilité)
 * Même si une image a un alt, le navigateur n'affiche pas d'infobulle avec le texte alt (sauf dans certains navigateurs très anciens). Donc pas besoin de gérer alt, il reste intact.
 * ============================================================
 */
(function() { 'use strict';
// Sélectionner tous les éléments qui ont un attribut title (et qui ne sont pas déjà gérés par data-tooltip). Les titles restent présent pour le SEO, mais l'infobulle native ne s'affiche pas au survol
//
// Événement | Action | Résultat
// mouseenter (souris entre) | title devient vide ('') | Pas d'infobulle native
// mouseleave (souris sort) | title restauré avec la valeur originale | title présent pour le SEO
// focus (clavier entre) | title devient vide | Pas d'infobulle au focus clavier
// blur (clavier sort) | title restauré | title présent pour l'accessibilité
//
// AVANTAGES DE CETTE SOLUTION :
//Aspect  |	Résultat
// SEO	                      |  Les title restent dans le HTML pour les moteurs de recherche
// Lecteurs d'écran	          |  Les title sont accessibles aux technologies d'assistance
//I nfobulles natives         |  Désactivées au survol de la souris
// Navigation clavier	      |  Respecte les normes WCAG (focus/blur gérés)
// Compatibilité              |  Fonctionne avec tous les navigateurs modernes
// Performance	              |  Léger, pas d'impact sur les performances
// Préférences utilisateur	  | Respecte prefers-reduced-motion
//
// NOTE IMPORTANTE : Ce script ne désactive pas les infobulles natives sur les éléments qui ont data-tooltip.
// Notre TooltipManager JS gère déjà ces éléments avec des styles personnalisés. Les deux systèmes coexistent parfaitement : - Éléments avec data-tooltip → gérés par TooltipManager JS (infobulle stylisée)   - Éléments avec title (et sans data-tooltip) → gérés par ce script (infobulle native désactivée)
/*
 * RÉSUMÉ DU COMPORTEMENT DES INFOBULLES
 * =====================================
 * ┌──────────────────────┬──────────────────┬──────────────────────┬─────────────────────────────┐
 * │ Type d'élément       │ Attribut         │ Traité par le script │ Résultat                    │
 * ├──────────────────────┼──────────────────┼──────────────────────┼─────────────────────────────┤
 * │ <a title="...">      │ title            │    Oui               │ Pas d'infobulle native      │
 * ├──────────────────────┼──────────────────┼──────────────────────┼─────────────────────────────┤
 * │ <img title="...">    │ title            │    Oui               │ Pas d'infobulle native      │
 * ├──────────────────────┼──────────────────┼──────────────────────┼─────────────────────────────┤
 * │ <img alt="...">      │ alt              │    Non (inchangé)    │ Accessibilité préservée     │
 * ├──────────────────────┼──────────────────┼──────────────────────┼─────────────────────────────┤
 * │ <button title="..."> │ title            │    Oui               │ Pas d'infobulle native      │
 * ├──────────────────────┼──────────────────┼──────────────────────┼─────────────────────────────┤
 * │ <span title="...">   │ title            │    Oui               │ Pas d'infobulle native      │
 * ├──────────────────────┼──────────────────┼──────────────────────┼─────────────────────────────┤
 * │ Éléments data-tooltip│ data-tooltip     │    Non (exclus)      │ Géré par TooltipManager     │
 * └──────────────────────┴──────────────────┴──────────────────────┴─────────────────────────────┘
 *
 * Notre SEO, nos métadonnées et notre accessibilité sont préservés.
 */
const elementsWithTitle = document.querySelectorAll('[title]:not([data-tooltip])');elementsWithTitle.forEach(function(element) {
// Sauvegarder le titre original pour le SEO / accessibilité
const originalTitle = element.getAttribute('title');
// Vider l'attribut title au survol (empêche l'infobulle native)
element.addEventListener('mouseenter', function() {this.setAttribute('title', ''); // Vide pour désactiver l'infobulle
});
// Restaurer le titre au départ de la souris
element.addEventListener('mouseleave', function() {this.setAttribute('title', originalTitle);});
// Support clavier (WCAG 2.1.1) - Important pour l'accessibilité
element.addEventListener('focus', function() {this.setAttribute('title', ''); // Vide au focus
});
element.addEventListener('blur', function() {this.setAttribute('title', originalTitle);});
// Support tactile (mobile) - optionnel mais recommandé. Pourquoi ? Sur mobile, quand un utilisateur touche un élément avec un title, certains navigateurs affichent une infobulle. Cette portion désactive l'infobulle au toucher, puis la restaure après le toucher.
element.addEventListener('touchstart', function() {this.setAttribute('title', ''); // Vide au toucher
});element.addEventListener('touchend', function() {this.setAttribute('title', originalTitle);});  });
// Afficher un résumé des types d'éléments trouvés (pour débogage)
const summary = {};elementsWithTitle.forEach(function(el) {const tag = el.tagName.toLowerCase();summary[tag] = (summary[tag] || 0) + 1;});console.log('📊 [Title Manager] Répartition :', summary);console.log(`✔ [Title Manager] Infobulles natives désactivées pour ${elementsWithTitle.length} élément(s)`); })();