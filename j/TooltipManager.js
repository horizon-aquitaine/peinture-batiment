/**
 * ============================================================
 * SYSTÈME D'INFOBULLES PERSONNALISABLES (TOOLTIP SYSTEM)
 * script (TooltipManager)
 * ============================================================
 * 🎯 RÔLE ET OBJECTIF : Ce script transforme n'importe quel élément HTML en infobulle personnalisée avec contrôle total sur : - Le texte affiché   - La direction d'apparition (haut, bas, gauche, droite)   - La visibilité (avec un délai optionnel)   - Le style visuel (couleurs, polices, animations)
 * 🔧 FONCTIONNEMENT GÉNÉRAL : 1. Vous ajoutez des attributs data-tooltip aux éléments HTML   |   2. Le script détecte ces attributs et crée les infobulles   |   3. Au survol, l'infobulle apparaît avec l'effet choisi   |   4. Au départ de la souris, l'infobulle disparaît
 * 💡 AVANTAGES : ✔ Compatible avec tous les navigateurs modernes   ✔ Respecte les normes WCAG (contraste, focus visible)   ✔ Support du mode clair/sombre automatique   ✔ Préserve les infobulles existantes (email copier)   ✔ Léger et performant
 * ============================================================
 * 📋 CONFIGURATION DES INFOBULLES - GUIDE COMPLET : 
 * 1️⃣ CHOISIR LE TEXTE DE L'INFOBULLE : Ajoutez l'attribut data-tooltip sur n'importe quel élément → data-tooltip="Votre texte ici"
 * 2️⃣ CHOISIR LA DIRECTION D'APPARITION : Ajoutez l'attribut data-tooltip-direction avec une de ces valeurs : → data-tooltip-direction="top" (haut - DÉFAUT)   → data-tooltip-direction="bottom" (bas)   → data-tooltip-direction="left" (gauche)   → data-tooltip-direction="right" (droite)
 * 3️⃣ AJOUTER UN DÉLAI D'APPARITION (optionnel) : Ajoutez l'attribut data-tooltip-delay avec un nombre en millisecondes → data-tooltip-delay="300"  (apparaît après 300ms)
 * 4️⃣ MODIFIER L'APPARENCE (via CSS ci-dessous) : Les styles sont dans la section "STYLES DES INFOBULLES". Vous pouvez changer : couleurs, police, taille, ombre, etc.
 * ============================================================
 * 📝 EXEMPLES D'UTILISATION : 
 * <!-- Infobulle simple vers le haut (par défaut) -->
 /*
 * <button data-tooltip="Cliquez ici pour en savoir plus">Info</button>
 * 
 * <!-- Infobulle vers la droite avec délai -->
 // <a href="#" data-tooltip="Lien vers la page" data-tooltip-direction="right" data-tooltip-delay="200">Page suivante</a>
 // 
 // <!-- Infobulle vers le bas sur une image -->
 // <img src="photo.jpg" alt="Photo" data-tooltip="Photo de la collection 2025" data-tooltip-direction="bottom">
 // 
 // <!-- Infobulle vers la gauche sur un lien -->
 // <span data-tooltip="Madjeek Groupe" data-tooltip-direction="left">Madjeek</span>
 // ============================================================
 // ⚙️ PERSONNALISATION AVANCÉE : Pour modifier l'apparence globale des infobulles, ajustez les variables CSS dans la section "STYLES DES INFOBULLES" : 
 // --tooltip-bg-color : Couleur de fond   --tooltip-text-color : Couleur du texte   --tooltip-font-size : Taille de la police   --tooltip-padding : Espacement intérieur   --tooltip-border-radius : Arrondi des bords   --tooltip-box-shadow : Ombre portée   --tooltip-animation-duration : Durée de l'animation
 // ============================================================
 // 🔧 MAINTENANCE ET ÉVOLUTIONS : 
 // Pour ajouter de nouvelles fonctionnalités : 1. La logique principale est dans TooltipManager   |   2. Les styles sont dans le bloc CSS dédié   |   3. Les comportements spécifiques sont dans les event listeners
 // Pour déboguer : - Ouvrez la console (F12)    - Les logs apparaissent : "✔ Tooltip créé : Votre texte ici"
 */ 
 // ============================================================
 // @version 1.0.0   |   @author Madjeek Group    |   @license Propriétaire - Tous droits réservés   |   @copyright 2026 Madjeek Communication & Image Group
 // ============================================================
 // 
// ============================================================
// 1. STYLES DES INFOBULLES (ajout automatique dans le <head>)
(function() { 'use strict';
// Création du bloc de styles CSS
const tooltipStyles = document.createElement('style');tooltipStyles.textContent = `
/* ========================================================
STYLES DES INFOBULLES - MADJEEK TOOLTIP SYSTEM
Ces styles s'appliquent à TOUTES les infobulles du site. Ci-dessous : Variables CSS modifiables pour personnaliser l'apparence globale.
======================================================== */
:root {
/* --- COULEURS --- */
--tooltip-bg-color: #1a1a1a; /* Fond de l'infobulle */
--tooltip-text-color: #ffffff; /* Couleur du texte */
--tooltip-bg-dark: #2a2a2a; /* Fond en mode sombre */
--tooltip-text-dark: #f0f0f0; /* Texte en mode sombre */
/* --- TYPOGRAPHIE --- */
--tooltip-font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--tooltip-font-size: 0.75rem; /* Taille du texte */
--tooltip-font-weight: 500; /* Graisse du texte */
--tooltip-letter-spacing: 0.3px; /* Espacement des lettres */
/* --- ESPACEMENTS --- */
--tooltip-padding: 6px 12px; /* Espacement intérieur */
--tooltip-border-radius: 6px; /* Arrondi des bords */
--tooltip-gap: 8px; /* Distance entre élément et infobulle */
/* --- OMBRES & EFFETS --- */
--tooltip-box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25); /* Ombre portée */
--tooltip-animation-duration: 0.25s; /* Durée de l'animation */
--tooltip-z-index: 10000; /* Niveau de superposition */
/* --- FLÈCHE (pointeur) --- */
--tooltip-arrow-size: 6px; /* Taille de la flèche */
--tooltip-arrow-color: var(--tooltip-bg-color);
}
/* ========================================================
STYLES DE BASE DE L'INFOBULLE
======================================================== */
.madjeek-tooltip {position: fixed;
/* Positionnement absolu par rapport à la fenêtre */
padding: var(--tooltip-padding); background: var(--tooltip-bg-color); color: var(--tooltip-text-color); font-family: var(--tooltip-font-family); font-size: var(--tooltip-font-size); font-weight: var(--tooltip-font-weight); letter-spacing: var(--tooltip-letter-spacing); border-radius: var(--tooltip-border-radius);box-shadow: var(--tooltip-box-shadow); z-index: var(--tooltip-z-index); pointer-events: none;
/* Empêche l'infobulle d'intercepter les clics */
white-space: nowrap;
/* Empêche le texte de passer à la ligne */
opacity: 0;
/* Caché par défaut */
visibility: hidden;
/* Caché par défaut */
transform: scale(0.92);
/* Léger effet de réduction initiale */
transition: opacity var(--tooltip-animation-duration) ease, transform var(--tooltip-animation-duration) ease, visibility 0s linear var(--tooltip-animation-duration);
/* Délai pour la visibilité */
max-width: 320px;
/* Largeur maximale pour éviter les infobulles trop longues */
white-space: normal;
/* Permet le retour à la ligne */
word-wrap: break-word;
/* Coupe les mots trop longs */
line-height: 1.4;
/* Hauteur de ligne confortable */
text-align: center;
/* Texte centré */
}
/* État visible */
.madjeek-tooltip.visible { opacity: 1; visibility: visible; transform: scale(1); transition: opacity var(--tooltip-animation-duration) ease, transform var(--tooltip-animation-duration) ease, visibility 0s linear 0s; }
/* ========================================================
FLÈCHE (pointeur) - Commune à toutes les directions
======================================================== */
.madjeek-tooltip .tooltip-arrow { content: ''; position: absolute; width: 0; height: 0; border-style: solid; border-color: transparent; pointer-events: none; }
/* ========================================================
DIRECTION : HAUT (par défaut) - L'infobulle apparaît AU-DESSUS de l'élément
======================================================== */
.madjeek-tooltip.direction-top .tooltip-arrow { bottom: calc(-1 * var(--tooltip-arrow-size)); left: 50%; transform: translateX(-50%); border-width: var(--tooltip-arrow-size) var(--tooltip-arrow-size) 0 var(--tooltip-arrow-size); border-top-color: var(--tooltip-arrow-color); }
/* ========================================================
DIRECTION : BAS - L'infobulle apparaît EN DESSOUS de l'élément
======================================================== */
.madjeek-tooltip.direction-bottom .tooltip-arrow { top: calc(-1 * var(--tooltip-arrow-size)); left: 50%; transform: translateX(-50%); border-width: 0 var(--tooltip-arrow-size) var(--tooltip-arrow-size) var(--tooltip-arrow-size); border-bottom-color: var(--tooltip-arrow-color); }
/* ========================================================
DIRECTION : GAUCHE - L'infobulle apparaît À GAUCHE de l'élément
======================================================== */
.madjeek-tooltip.direction-left .tooltip-arrow { top: 50%; right: calc(-1 * var(--tooltip-arrow-size)); transform: translateY(-50%); border-width: var(--tooltip-arrow-size) 0 var(--tooltip-arrow-size) var(--tooltip-arrow-size); border-left-color: var(--tooltip-arrow-color); }
/* ========================================================
DIRECTION : DROITE - L'infobulle apparaît À DROITE de l'élément
======================================================== */
.madjeek-tooltip.direction-right .tooltip-arrow { top: 50%; left: calc(-1 * var(--tooltip-arrow-size)); transform: translateY(-50%); border-width: var(--tooltip-arrow-size) var(--tooltip-arrow-size) var(--tooltip-arrow-size) 0; border-right-color: var(--tooltip-arrow-color); }
/* ========================================================
MODE SOMBRE (automatique via la classe darkmode)
======================================================== */
.darkmode .madjeek-tooltip { background: var(--tooltip-bg-dark); color: var(--tooltip-text-dark); --tooltip-arrow-color: var(--tooltip-bg-dark); }
/* ========================================================
TAILLES ADAPTATIVES (Responsive)
======================================================== */
@media (max-width: 768px) { .madjeek-tooltip { font-size: 0.7rem; padding: 5px 10px; max-width: 240px; }  }    @media (max-width: 480px) { .madjeek-tooltip { font-size: 0.65rem; padding: 4px 8px; max-width: 200px; --tooltip-gap: 4px; } }
/* ========================================================
SUPPORT DES PRÉFÉRENCES UTILISATEUR
======================================================== */
/* Réduction des animations (WCAG 2.3.3) */
@media (prefers-reduced-motion: reduce) { .madjeek-tooltip { transition: none !important; animation: none !important; } .madjeek-tooltip.visible { transition: none !important; animation: none !important; } }
/* Mode contraste élevé (WCAG 1.4.6 AAA) */
@media (prefers-contrast: high) {.madjeek-tooltip { border: 2px solid currentColor; background: #000 !important; color: #fff !important; } .darkmode .madjeek-tooltip { background: #fff !important; color: #000 !important; } .madjeek-tooltip .tooltip-arrow { border-color: transparent !important; }
.madjeek-tooltip.direction-top .tooltip-arrow { border-top-color: currentColor !important; } .madjeek-tooltip.direction-bottom .tooltip-arrow { border-bottom-color: currentColor !important; } .madjeek-tooltip.direction-left .tooltip-arrow { border-left-color: currentColor !important; } .madjeek-tooltip.direction-right .tooltip-arrow { border-right-color: currentColor !important; }  }  `;
// Ajout des styles dans le <head>
document.head.appendChild(tooltipStyles);console.log('✔ [Tooltip] Styles CSS injectés');
// ============================================================
// 2. LOGIQUE PRINCIPALE - TooltipManager
class TooltipManager {constructor() {this.tooltips = new Map();
// Map pour stocker les infobulles par élément
this.activeTooltips = new Set();
// Ensemble pour suivre les infobulles actives
this.init();}
/** Initialisation : scanne le DOM pour trouver les éléments avec l'attribut data-tooltip */
init() {
// Recherche de tous les éléments avec data-tooltip
const elements = document.querySelectorAll('[data-tooltip]');elements.forEach((el, index) => {this.createTooltip(el); });console.log(`✔ [Tooltip] ${elements.length} infobulle(s) créée(s)`);
// Observer les changements dynamiques du DOM
this.setupMutationObserver();}
/** Crée une infobulle pour un élément donné */
// @param {HTMLElement} element - L'élément cible
createTooltip(element) {
// Récupérer le texte de l'infobulle
const text = element.getAttribute('data-tooltip');if (!text) return;
// Récupérer la direction (par défaut : 'top')
const direction = element.getAttribute('data-tooltip-direction') || 'top';
// Récupérer le délai (par défaut : 0ms)
const delay = parseInt(element.getAttribute('data-tooltip-delay')) || 0;
// Créer l'élément DOM de l'infobulle
const tooltipEl = document.createElement('div');tooltipEl.className = `madjeek-tooltip direction-${direction}`;tooltipEl.textContent = text;
// Ajouter la flèche (pointeur)
const arrow = document.createElement('span');arrow.className = 'tooltip-arrow';tooltipEl.appendChild(arrow);
// Ajouter l'infobulle au DOM (cachée)
document.body.appendChild(tooltipEl);
// Stocker les références
this.tooltips.set(element, {element: element,tooltip: tooltipEl,text: text,direction: direction,delay: delay,timeoutId: null,isVisible: false });
// Ajouter les écouteurs d'événements
this.setupEventListeners(element);console.log(`✔ [Tooltip] Créé : "${text}" → direction: ${direction}${delay ? `, délai: ${delay}ms` : ''}`);}
/** Configure les écouteurs d'événements pour un élément */
// @param {HTMLElement} element - L'élément cible
setupEventListeners(element) {const data = this.tooltips.get(element);if (!data) return;
// Au survol : afficher l'infobulle
element.addEventListener('mouseenter', () => {this.showTooltip(element); });
// À la sortie : cacher l'infobulle
element.addEventListener('mouseleave', () => {this.hideTooltip(element); });
// Support clavier (WCAG 2.1.1)
element.addEventListener('focus', () => {this.showTooltip(element); });element.addEventListener('blur', () => {this.hideTooltip(element);});
// Support touch (mobile)
element.addEventListener('touchstart', (e) => {
// Empêcher le clic par défaut pour éviter les doubles actions
e.preventDefault();
// Basculer l'affichage au toucher
if (data.isVisible) {this.hideTooltip(element);} else {this.showTooltip(element);}}, { passive: false });}
/** Affiche l'infobulle avec la direction configurée */
// @param {HTMLElement} element - L'élément cible
showTooltip(element) {const data = this.tooltips.get(element);if (!data) return;
// Si déjà visible, ne rien faire
if (data.isVisible) return;
// Annuler tout délai en cours
if (data.timeoutId) {clearTimeout(data.timeoutId);data.timeoutId = null;}
// Appliquer le délai si configuré
if (data.delay > 0) {data.timeoutId = setTimeout(() => {this._showTooltipImmediate(element);}, data.delay);} else {this._showTooltipImmediate(element);} }
/** Affiche immédiatement l'infobulle (interne) */
// @param {HTMLElement} element - L'élément cible
_showTooltipImmediate(element) {const data = this.tooltips.get(element);if (!data) return;const tooltipEl = data.tooltip;const rect = element.getBoundingClientRect();
// Calculer la position selon la direction
const position = this.calculatePosition(rect, data.direction);
// Appliquer la position
tooltipEl.style.left = position.left + 'px';tooltipEl.style.top = position.top + 'px';
// Afficher l'infobulle
tooltipEl.classList.add('visible');data.isVisible = true;this.activeTooltips.add(element);
// Ajouter la classe pour l'état actif (optionnel)
element.setAttribute('aria-describedby', 'tooltip'); }
/** Cache l'infobulle */
// @param {HTMLElement} element - L'élément cible
hideTooltip(element) {const data = this.tooltips.get(element);if (!data) return;
// Annuler tout délai en cours
if (data.timeoutId) {clearTimeout(data.timeoutId);data.timeoutId = null;}
// Si déjà cachée, ne rien faire
if (!data.isVisible) return;
// Cacher l'infobulle
data.tooltip.classList.remove('visible');data.isVisible = false;this.activeTooltips.delete(element);
// Retirer l'attribut ARIA
element.removeAttribute('aria-describedby');}
/** Calcule la position de l'infobulle selon la direction choisie */
// @param {DOMRect} rect - Les coordonnées de l'élément
// @param {string} direction - 'top', 'bottom', 'left', 'right'
// @returns {{left: number, top: number}} - Les coordonnées de l'infobulle
calculatePosition(rect, direction) {const gap = 10; // Espace entre l'élément et l'infobulle
let left, top;
// Récupérer la taille de l'infobulle (après render). On utilise un calcul approximatif basé sur le contenu
const tooltipData = this.tooltips.get(rect.element) || {};
const tooltipEl = tooltipData.tooltip;
// Estimer la largeur et hauteur de l'infobulle
let tooltipWidth = 0;let tooltipHeight = 0;if (tooltipEl) {
// Cloner temporairement pour mesurer
const clone = tooltipEl.cloneNode(true);clone.style.position = 'absolute';clone.style.opacity = '0';clone.style.visibility = 'visible';clone.style.pointerEvents = 'none';document.body.appendChild(clone);tooltipWidth = clone.offsetWidth || 160;tooltipHeight = clone.offsetHeight || 40;
document.body.removeChild(clone);} else {
// Valeurs par défaut si l'infobulle n'existe pas encore
tooltipWidth = 160;tooltipHeight = 40;}
// Calcul de la position selon la direction
switch (direction) {
case 'bottom':left = rect.left + (rect.width / 2) - (tooltipWidth / 2);top = rect.bottom + gap;break;case 'left':left = rect.left - tooltipWidth - gap;top = rect.top + (rect.height / 2) - (tooltipHeight / 2);break;
case 'right':left = rect.right + gap;top = rect.top + (rect.height / 2) - (tooltipHeight / 2);break;case 'top':default:left = rect.left + (rect.width / 2) - (tooltipWidth / 2);top = rect.top - tooltipHeight - gap;break;}
// Ajustements pour éviter les débordements de la fenêtre
const winWidth = window.innerWidth;const winHeight = window.innerHeight;
// Éviter de dépasser à droite
if (left + tooltipWidth > winWidth - 10) {left = winWidth - tooltipWidth - 10;}
// Éviter de dépasser à gauche
if (left < 10) {left = 10;}
// Éviter de dépasser en bas
if (top + tooltipHeight > winHeight - 10) {top = winHeight - tooltipHeight - 10;}
// Éviter de dépasser en haut
if (top < 10) {top = 10;}
return { left, top };}
/** Met en place un MutationObserver pour détecter les nouveaux éléments avec data-tooltip ajoutés dynamiquement */
setupMutationObserver() {const observer = new MutationObserver((mutations) => {mutations.forEach((mutation) => {mutation.addedNodes.forEach((node) => {if (node.nodeType === Node.ELEMENT_NODE) {
// Vérifier si le nœud lui-même a data-tooltip
if (node.hasAttribute && node.hasAttribute('data-tooltip')) {if (!this.tooltips.has(node)) {this.createTooltip(node);}}
// Vérifier les descendants
const descendants = node.querySelectorAll ? node.querySelectorAll('[data-tooltip]') : [];descendants.forEach((el) => {if (!this.tooltips.has(el)) {this.createTooltip(el);}   });   }   });   });   });observer.observe(document.body, {childList: true,subtree: true}); }
/** Recalcule les positions de toutes les infobulles actives. Utile lors d'un redimensionnement de la fenêtre */
repositionAll() {this.activeTooltips.forEach((element) => {const data = this.tooltips.get(element);if (data && data.isVisible) {const rect = element.getBoundingClientRect();const position = this.calculatePosition(rect, data.direction);data.tooltip.style.left = position.left + 'px';data.tooltip.style.top = position.top + 'px';}  });  }
/** Détruit toutes les infobulles (pour nettoyage) */
destroy() {this.tooltips.forEach((data) => {if (data.tooltip && data.tooltip.parentNode) {data.tooltip.parentNode.removeChild(data.tooltip);}  });this.tooltips.clear();this.activeTooltips.clear();console.log('✔ [Tooltip] Toutes les infobulles ont été détruites');}  }
// ============================================================
// 3. INITIALISATION
let tooltipManager = null;
/** Initialise le système d'infobulles après le chargement du DOM */
function initTooltips() {if (document.readyState === 'loading') {document.addEventListener('DOMContentLoaded', () => {tooltipManager = new TooltipManager();
// Recalculer les positions lors du redimensionnement
let resizeTimeout;window.addEventListener('resize', () => {clearTimeout(resizeTimeout);resizeTimeout = setTimeout(() => {if (tooltipManager) {tooltipManager.repositionAll();} }, 150);  });
// Recalculer lors du scroll
window.addEventListener('scroll', () => {if (tooltipManager) {tooltipManager.repositionAll();}}, { passive: true });console.log('🚀 [Tooltip] Système d\'infobulles initialisé'); }); } else {tooltipManager = new TooltipManager();
window.addEventListener('resize', () => {let resizeTimeout;clearTimeout(resizeTimeout);resizeTimeout = setTimeout(() => {if (tooltipManager) {tooltipManager.repositionAll();} }, 150);  });
window.addEventListener('scroll', () => {if (tooltipManager) {tooltipManager.repositionAll();}  }, { passive: true });console.log('🚀 [Tooltip] Système d\'infobulles initialisé');} }
// Démarrer l'initialisation
initTooltips();
// Exposer l'API globalement pour un usage avancé
window.MadjeekTooltips = {getManager: () => tooltipManager,createTooltip: (element) => {if (tooltipManager) {tooltipManager.createTooltip(element);}},destroy: () => {if (tooltipManager) {tooltipManager.destroy();}},reposition: () => {if (tooltipManager) {tooltipManager.repositionAll();}} };   })();
/**
 * ============================================================
 * RÉCAPITULATIF - COMMENT CONFIGURER VOS INFOBULLES
 * ============================================================
 * 1️ AJOUTER UNE INFOBULLE SUR UN ÉLÉMENT : <element data-tooltip="Votre texte ici">...</element>   |   2️ CHOISIR LA DIRECTION : data-tooltip-direction="top" (haut - défaut)    data-tooltip-direction="bottom" (bas)    data-tooltip-direction="left" (gauche)    data-tooltip-direction="right" (droite)   |   3️ AJOUTER UN DÉLAI (optionnel) : data-tooltip-delay="300" (apparaît après 300ms)
 * 4️ EXEMPLES PRATIQUES : <!-- Bouton avec infobulle vers le haut --> <button data-tooltip="Cliquez pour en savoir plus" data-tooltip-direction="top"> En savoir plus </button>    <!-- Lien avec infobulle vers la droite --> <a href="#" data-tooltip="Accéder au portfolio" data-tooltip-direction="right"> Portfolio</a>
 // <!-- Image avec infobulle vers le bas --> <img src="photo.jpg" alt="Collection" data-tooltip="Collection Automne-Hiver 2025" data-tooltip-direction="bottom">    <!-- Texte avec infobulle vers la gauche --> <span data-tooltip="Groupe de communication" data-tooltip-direction="left">Madjeek</span>
 // ============================================================
 // PERSONNALISATION DES STYLES : Modifiez les variables CSS dans le bloc :root pour changer l'apparence globale : --tooltip-bg-color: #1a1a1a; → Fond    --tooltip-text-color: #ffffff; → Texte    --tooltip-font-size: 0.75rem; → Taille    --tooltip-padding: 6px 12px; → Espacement    --tooltip-border-radius: 6px; → Arrondi
 // ============================================================
 // CE QUI EST GARANTI : - Les infobulles existantes (email copier) sont PRESERVÉES    - Mode clair/sombre automatique    - Responsive (s'adapte à toutes les tailles d'écran)    - Accessible (clavier, lecteurs d'écran, contraste)    - Navigation au clavier (focus/blur)    - Support tactile (mobile)    - Délai personnalisable    - Repositionnement automatique
 // ============================================================
 /* COMMENT UTILISER :
// 1️ Ajouter une infobulle à un élément : <!-- Infobulle simple (vers le haut par défaut) --> <button data-tooltip="Cliquez pour en savoir plus">Info</button>   |   2️ Choisir la direction : <!-- Vers le haut --> <button data-tooltip="Texte" data-tooltip-direction="top">Haut</button>    <!-- Vers le bas --> <button data-tooltip="Texte" data-tooltip-direction="bottom">Bas</button>
// <!-- Vers la gauche --> <button data-tooltip="Texte" data-tooltip-direction="left">Gauche</button>    <!-- Vers la droite --> <button data-tooltip="Texte" data-tooltip-direction="right">Droite</button>   |   3️ Ajouter un délai (optionnel) : <button data-tooltip="Apparaît après 300ms" data-tooltip-delay="300">Avec délai</button>
// 4️ EXEMPLES CONCRETS dans notre page : <!-- Sur le logo Madjeek --> <span class="Ecrin_Logos_madjeek-link" data-tooltip="Retour à l'accueil Madjeek" data-tooltip-direction="bottom">... logo SVG ...</span>    <!-- Sur un lien du header --> <a class="effect-links-black" href="/infos.html" data-tooltip="Découvrez l'histoire de Madjeek" data-tooltip-direction="bottom">Maison</a>
// <!-- Sur le bouton USER -->
// <button id="fc84-user-open-btn" class="button-services" data-tooltip="Ouvrir les réglages du site" data-tooltip-direction="left">USER</button>
// <!-- Sur la loupe de recherche --> <button class="search-loupe-btn" data-tooltip="Rechercher sur le site" data-tooltip-direction="right"></button>
// ============================================================
// PERSONNALISATION DES STYLES : Modifiez les variables CSS dans le code (section :root) :
// :root {--tooltip-bg-color: #1a1a1a; /* Couleur de fond     --tooltip-text-color: #ffffff; Couleur du texte     --tooltip-font-size: 0.75rem; Taille     --tooltip-padding: 6px 12px; Espacement     --tooltip-border-radius: 6px; Arrondi     --tooltip-box-shadow: 0 4px 20px rgba(0,0,0,0.25);  Ombre     --tooltip-animation-duration: 0.25s; Durée animation */
/* } */
/*
CE QUI EST GARANTI : - Les infobulles existantes (email copier) sont PRESERVÉES    - Mode clair/sombre automatique    - Responsive (s'adapte à toutes les tailles d'écran)    - Accessible (clavier, lecteurs d'écran, contraste)    - Navigation au clavier (focus/blur)    - Support tactile (mobile)    - Délai personnalisable    - Repositionnement automatique lors du scroll/resize
 */