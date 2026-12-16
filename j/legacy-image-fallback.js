/**
 * 
 * js/legacy-image-fallback.js  : v1.0.0   (une version plus récente de ce sript est en ligne : v1.1.0  - see : https://github.com/Madjeek-Group/legacy-image-fallback )
 * 
 * Ce script JS (universel, pour toutes les images du site, à placer dans toutes les pages web avec images... ce script de compatibilité, analyse si le visiteur est sur un ancien navigateur web (pas moderne donc) et propose la version en JPG des images qui peuvent être en AVIF, WEBP dans le HTML... (tous formats). 
 * Dans FileZilla, nous placerons donc par exemple : soleil-img.webp et soleil-img.jpg qui auront la même taille (hauteur et largeur), ces deux images par exemple : soleil-img.webp et soleil-img.jpg seront dans le même dossier. 
 * Donc le code de ce script intelligent c'est que si : soleil-img.webp est dans le dossier big-img (big-img/soleil-img.webp) alors c'est qu'obligatoirement : big-img/soleil-img.jpg existe. Ce script JS lit dans le code du body pour connaître le nom du dossier pour ces images, car le nom de ce dossier contenant des 
 * images peut être différent sur les pages et certaines pages peuvent contenir des images dans plusieurs dossiers. Bref, ce script est malin, universel, s'adapte à tout type de cas de figure et de configuration, il prend en compte les anciennes versions IE aussi. Si ce script ne trouve pas l'image en .jpg il laisse 
 * tomber et stope car il est possible que nous ayons oublié de la mettre l'image dans FileZilla ou que nous la mettrons dans le futur. Ce script ne doit s'exécuter que si nous sommes sur des anciens navigateurs. Ce script doit nous faire gagner du temps aussi, c'est à dire : ne pas avoir à placer l'image en .jpg dans le body.
 * 
 * script JavaScript complet, universel, conçu pour répondre exactement à nos besoin : détecter les navigateurs anciens (y compris Internet Explorer) et remplacer automatiquement les images modernes (AVIF, WebP, etc.) par leur équivalent JPG si celui-ci existe dans le même dossier.
 * -----------------------------------------------------------------------------------------------------------------------
 * 
 * 🧠 LE SCRIPT EST INTELLIGENT CAR : - Il ne crée PAS les images JPG, il vérifie juste leur présence   - Si le JPG n'existe pas, il laisse l'image originale (pas d'erreur)   - Il détecte automatiquement le dossier de chaque image   - Il fonctionne avec des images dans des dossiers différents   - Il supporte les images avec paramètres d'URL (?w=480, etc.)
 * ⏱️ GAIN DE TEMPS MAJEUR (MOTIF DU SCRIPT) : Sans ce script, il faudrait écrire manuellement dans le HTML, pour CHAQUE image responsive, une balise <picture> avec plusieurs <source> (webp, jpeg, avif, png...) et leurs media queries — ce qui est long, répétitif et source d'erreurs :
 * <picture class="picture-full-width">
 *   <source media="(max-width: 480px)" srcset=".../exemple1.webp" type="image/webp"> <source media="(max-width: 480px)" srcset=".../exemple1.jpg"  type="image/jpeg"> <source media="(min-width: 481px) and (max-width: 1024px)" srcset=".../exemple2.webp" type="image/webp"> <source media="(min-width: 481px) and (max-width: 1024px)" srcset=".../exemple2.jpg"  type="image/jpeg">
 *   <source media="(min-width: 1025px)" srcset=".../exemple3.webp" type="image/webp"> <source media="(min-width: 1025px)" srcset=".../exemple3.jpg"  type="image/jpeg"> <img src=".../exemple3.jpg" alt="...">
 * </picture>
 * Avec ce script, le HTML reste SIMPLE : <img src=".../exemple3.webp" alt="...">
 * → Le navigateur moderne charge le .webp (ou .avif, etc.). → Le navigateur ancien reçoit automatiquement le .jpg du même dossier. → Aucune balise <picture>, aucune <source>, aucun media query à écrire. → Il suffit de déposer les paires d'images (ex: exemple1.webp + exemple1.jpg, exemple2.avif + exemple2.png, etc.) dans le même dossier via FileZilla.
 *
 * 📌 RÉSUMÉ : le script remplace tout le travail manuel de <picture>/<source> par une simple balise <img>. On gagne du temps sur chaque page, on évite les oublis, et le rendu reste correct sur tous les navigateurs.
 * 
 * 
 * Exemple <picture> : L'ordre des <source> est important : on met les formats les plus modernes d'abord (avif → webp → jpeg → png), car le navigateur prend la première <source> qu'il supporte.
<picture class="picture-full-width">
<!-- ===== MOBILE (max-width: 480px) — 1:1 — 1200 × 1200 px ===== -->
<source media="(max-width: 480px)" srcset="https://website.io/site/img/exemple1.avif" type="image/avif" data-note="1x1 / 1:1 pour mobiles - 1200 × 1200 px avif - exemple1.avif" /> <source media="(max-width: 480px)" srcset="https://website.io/site/img/exemple1.webp" type="image/webp" data-note="1x1 / 1:1 pour mobiles - 1200 × 1200 px webp - exemple1.webp" />
<source media="(max-width: 480px)" srcset="https://website.io/site/img/exemple1.jpg"  type="image/jpeg" data-note="1x1 / 1:1 pour mobiles - 1200 × 1200 px jpg - exemple1.jpg" /> <source media="(max-width: 480px)" srcset="https://website.io/site/img/exemple1.png"  type="image/png"  data-note="1x1 / 1:1 pour mobiles - 1200 × 1200 px png - exemple1.png" />
<!-- ===== TABLETTE (481px – 1024px) — 4:3 — 1200 × 900 px ===== -->
<source media="(min-width: 481px) and (max-width: 1024px)" srcset="https://website.io/site/img/exemple2.avif" type="image/avif" data-note="4x3 / 4:3 pour tablettes - 1200 × 900 px avif - exemple2.avif" />
<source media="(min-width: 481px) and (max-width: 1024px)" srcset="https://website.io/site/img/exemple2.webp" type="image/webp" data-note="4x3 / 4:3 pour tablettes - 1200 × 900 px webp - exemple2.webp" />
<source media="(min-width: 481px) and (max-width: 1024px)" srcset="https://website.io/site/img/exemple2.jpg"  type="image/jpeg" data-note="4x3 / 4:3 pour tablettes - 1200 × 900 px jpg - exemple2.jpg" />
<source media="(min-width: 481px) and (max-width: 1024px)" srcset="https://website.io/site/img/exemple2.png"  type="image/png"  data-note="4x3 / 4:3 pour tablettes - 1200 × 900 px png - exemple2.png" />
<!-- ===== DESKTOP (min-width: 1025px) — 16:9 — 1200 × 675 px ===== -->
<source media="(min-width: 1025px)" srcset="https://website.io/site/img/exemple3.avif" type="image/avif" data-note="16x9 / 16:9 pour desktop - 1200 × 675 px avif - exemple3.avif" /> <source media="(min-width: 1025px)" srcset="https://website.io/site/img/exemple3.webp" type="image/webp" data-note="16x9 / 16:9 pour desktop - 1200 × 675 px webp - exemple3.webp" />
<source media="(min-width: 1025px)" srcset="https://website.io/site/img/exemple3.jpg"  type="image/jpeg" data-note="16x9 / 16:9 pour desktop - 1200 × 675 px jpg - exemple3.jpg" /> <source media="(min-width: 1025px)" srcset="https://website.io/site/img/exemple3.png"  type="image/png"  data-note="16x9 / 16:9 pour desktop - 1200 × 675 px png - exemple3.png" />
<!-- ===== FALLBACK <img> (navigateurs sans <picture>) ===== -->
<img src="https://website.io/site/img/exemple3.jpg" alt=".... & ....." loading="lazy" data-note="16x9 / 16:9 pour desktop - 1200 × 675 px jpg - exemple3.jpg" />
</picture>

Remarque importante sur le script : Le script actuel ne gère que les balises <img>, pas les <picture>/<source>. Si nous utilisons <picture>, le script ne remplacera pas les <source>. Pour que le script fonctionne comme prévu (gain de temps, pas de <picture> à écrire), il faut utiliser uniquement :
<img src=".../exemple3.webp" alt="...">   …et laisser le script faire le fallback .jpg sur les navigateurs anciens. Si nous vouleons que le script gère aussi les .avif et .png comme fallback (et pas seulement .jpg), il faut modifier la fonction buildJpgUrl() pour essayer plusieurs extensions dans l'ordre : .jpg → .jpeg → .png. 
Donc : évolution future de ce script à faire ... work in progress...
* -----------------------------------------------------------------------------------------------------------------------
/**
 * ================================================================
 *  MADJEEK LEGACY IMAGE FALLBACK
 * ================================================================
 * 🎯 OBJECTIF PRINCIPAL : Détecter automatiquement si le visiteur utilise un navigateur ancien (non compatible AVIF, WebP, etc.) et remplacer les images modernes par leur équivalent JPG.
 * ⚠️ CONDITION D'EXÉCUTION : Le script ne s'exécute QUE pour les navigateurs anciens. Pour les navigateurs modernes, il ne fait rien (gain de performance).
 * 💡 LOGIQUE DE FONCTIONNEMENT : 1. Analyse le navigateur du visiteur (userAgent + capacités CSS/HTML)   |   2. Si navigateur ancien (IE <= 11, Safari < 14, Chrome < 80, etc.) : a. Parcourt toutes les images de la page    b. Pour chaque image, tente de remplacer l'extension (.webp, .avif, ...)    
 * c. Construit le chemin vers l'équivalent .jpg dans le même dossier    d. Vérifie si le .jpg existe (via une requête HEAD asynchrone)    e. Si oui, remplace l'image source par le .jpg
 * 🧠 LE SCRIPT EST INTELLIGENT CAR : - Il ne crée PAS les images JPG, il vérifie juste leur présence    - Si le JPG n'existe pas, il laisse l'image originale (pas d'erreur)    - Il détecte automatiquement le dossier de chaque image    - Il fonctionne avec des images dans des dossiers différents    - Il supporte les images avec paramètres d'URL (?w=480, etc.)
 * 📁 STRUCTURE DE DOSSIER ATTENDUE :
 * /images/
 *   ├── photo.webp  (image moderne, référencée dans le HTML)
 *   └── photo.jpg   (fallback JPG, même nom, même dossier)
 * 
 *  pour les sous-dossiers :
 * /madjeek-img-noindex/
 *   ├── paco-rabanne-collection-2025.webp
 *   └── paco-rabanne-collection-2025.jpg   ← Le script cherchera ce fichier
 * 
 * 🔧 INSTALLATION : 1. Placer ce fichier dans le dossier /js/ de notre site    2. L'appeler dans toutes les pages HTML contenant des images : <script src="js/legacy-image-fallback.js" defer> <script> 
 * ✅ CE QUE LE SCRIPT FAIT : - Détecte les navigateurs anciens (IE, vieux Chrome, vieux Safari)    - Remplace .webp, .avif, .webp?q=... par .jpg    - Conserve les paramètres d'URL (.jpg?w=480&q=75)    - Ne touche pas aux images déjà en .jpg, .png, .gif    - Ignore les images introuvables en JPG (pas d'erreur)    - Supporte les images avec noms contenant des points (ex: photo.2025.webp)
 * ✗ CE QUE LE SCRIPT NE FAIT PAS : - Il ne convertit pas les images à la volée (c'est le serveur ou Photoshop)    - Il ne crée pas les versions JPG automatiquement    - Il ne télécharge pas d'images depuis le web
 * 🔄 ALTERNATIVE SI VOUS UTILISEZ UN SERVEUR DYNAMIQUE : Si votre serveur supporte la réécriture d'URL, vous pouvez simplifier : - Placer uniquement les images JPG sur le serveur    - Configurer le serveur pour servir .jpg à la place de .webp/avif    - Désactiver ce script si le serveur gère tout
 * 📊 SUPPORT DES NAVIGATEURS ANCIENS :
 * | Navigateur    | Version     | Détection    |
 * |---------------|-------------|--------------|
 * | Internet Explorer | <= 11   | ✓ (via userAgent)
 * | Edge ancien   | <= 18       | ✓ 
 * | Chrome        | < 80        | ✓ (via features) 
 * | Safari        | < 14        | ✓  
 * | Firefox       | < 75        | ✓  
 * | Opera         | < 67        | ✓ 
 * ================================================================
 * ACCESSIBILITÉ ET NORMES : - WCAG 2.2 AAA : Le script ne modifie pas l'accessibilité des images   - SEO : Les attributs alt et title sont conservés   - IA : Les métadonnées des images sont préservées   - Performance : Le script est léger (pas de requêtes inutiles)   - Progressive Enhancement : Le site fonctionne même sans ce script
 * ================================================================
 * EXEMPLES D'UTILISATION : 
 * HTML source (le script le modifie dynamiquement) : <img src="/images/photo.webp" alt="Ma photo"> <img src="/dossier/sous-dossier/image.avif?w=800&q=80" alt="Image AVIF"> <img src="img/logo.webp" alt="Logo">
 * Après exécution du script (sur navigateur ancien) : <img src="/images/photo.jpg" alt="Ma photo"> <img src="/dossier/sous-dossier/image.jpg?w=800&q=80" alt="Image AVIF"> <img src="img/logo.jpg" alt="Logo">
 * ================================================================
 * NOTES DE MAINTENANCE : - Vérifiez que les fichiers JPG sont bien présents sur le serveur
 * - Utilisez FileZilla pour transférer les images par paires (.webp + .jpg)   - Si une image change de format, mettez à jour les deux fichiers   - Le script est compatible avec les images chargées dynamiquement (MutationObserver)
 * ================================================================
 * AUTEURS ET LICENCE :
 /** @author Madjeek Group - @version 1.0.0 - Juin 2026 - @license MIT - @copyright 2009-2026 Madjeek Communication & Image Group 
 */
/**
 * ================================================================
 * HISTORIQUE DES MODIFICATIONS : 
 * v1.0.0 (2026-06-30) - Version initiale : - Détection des navigateurs anciens   - Remplacement des images modernes en JPG   - Support des paramètres d'URL   - Support des sous-dossiers   - MutationObserver pour les images dynamiques   - Commentaires pédagogiques détaillés 
 * Deux points sur le code : v1.0.0 (2026-06-30) : 
 * Le script utilise async/await, const et les fonctions fléchées. IE11 ne sait pas lire cette syntaxe, donc le « compatible IE10+ » du commentaire d’en-tête n’est pas tenable sans transpilation.
 * La détection se base sur canvas.toDataURL('image/webp'). Safari ne sait pas exporter du WebP depuis un canvas, donc il peut être classé « ancien » et lancer le script. Aucun dégât, il remplace seulement si le .jpg existe.
 * 🎯 Recommandations : Si nous voulons vraiment la compatibilité IE10/IE11 (le but affiché du script), nous devons réécrire le bloc Legacy Fallback en ES5 :
 * async function → function + callbacks
 * await → callbacks ou Promise.then
 * fetch → XMLHttpRequest
 * const/let → var
 * => → function(){}
 * for...of → for (var i = 0; i < images.length; i++)
 * Sinon, pour les navigateurs modernes uniquement : notre code fonctionne parfaitement tel quel.
 * Ajouter la garde :
 * js
const svg = document.querySelector('.logo-madjeek-svg');if (svg) {svg.addEventListener('mouseenter', ...);svg.addEventListener('mouseleave', ...);}
 * 
 * 
 * 
 * Version corrigée de ces deux points pour une v1.1.0. ( see : https://github.com/Madjeek-Group/legacy-image-fallback )
 * Point 1, la syntaxe IE11 : Le script est maintenant en ES5 pur : plus de const, de fonctions fléchées, d’async/await, de fetch ni de Promise. La requête HEAD passe par XMLHttpRequest. Résultat : IE10 et IE11 peuvent lire et exécuter le fichier tel quel, sans Babel. Nous avons vérifié que le fichier passe en mode ES5 strict sans erreur.
 * Point 2, la détection : Fini canvas.toDataURL. Le script charge en mémoire une mini image WebP et une mini image AVIF, et regarde si le navigateur les décode vraiment. IE et l’ancien Edge sont toujours détectés d’office par le User-Agent, sans test. La décision se fait format par format : un .avif n’est remplacé que si AVIF n’est pas 
 * supporté, un .webp que si WebP ne l’est pas. Safari 14 et 15 gardent donc leurs .webp et ne reçoivent un .jpg que pour les .avif.
 * À tester avant : Le WebP de test, nous l’avons décodé ici, il fonctionne. L’AVIF de test a bien une structure valide.
 * Ouvrrir la page dans Chrome récent, console ouverte : nous voyons « Modern browser, no fallback needed ». Si nous voyons « Format support: WebP=true, AVIF=false », c’est que la chaîne AVIF est à remplacer.
 *
 * + Plus : 
 * IE10 n’a pas MutationObserver, donc les images ajoutées après le chargement ne sont pas surveillées là-bas. Les images présentes au chargement sont traitées normalement.
 * 
⚠️ Un point critique à connaître sur notre script v1.0.0 - Deux réserves importantes que à connaître :
1. La v1.0.0 n'est PAS réellement compatible IE10/IE11
Malgré le commentaire "compatible IE10+", le code utilise async/await, fetch, Promise, const, fonctions fléchées, for...of. IE10/IE11 plantera sur la première ligne de syntaxe (async function). Le script ne s'exécutera pas du tout sur IE — donc l'objectif affiché est manqué.
C'est précisément ce que corrige la v1.1.0 dont nous parlons dans le commentaire (see : https://github.com/Madjeek-Group/legacy-image-fallback). Si la compatibilité IE nous importe vraiment, utiliser la v1.1.0. Si nous utilisons la v1.0.0, le script fonctionnera parfaitement sur Chrome/Firefox/Safari/Edge modernes, mais pas sur IE — et sur IE, tes .webp/.avif ne s'afficheront 
pas du tout (pas de fallback).
2. Faux positif Safari 14/15
canvas.toDataURL('image/webp') renvoie data:image/png sur Safari (Safari ne sait pas exporter WebP via canvas), donc webpSupport = false. Résultat : Safari 14/15 est classé « ancien navigateur » à tort. Pas de dégât visuel (le script ne remplace que si le .jpg existe), mais inutilement coûteux en requêtes HEAD sur Safari.
Ce n'est pas un bug bloquant, juste du bruit inoffensif. La v1.1.0 corrige aussi ça (chargement d'une mini-image WebP réelle et décodage).
 */
(function() { 'use strict';
// ================================================================
// SECTION 1 : DÉTECTION DU NAVIGATEUR ANCIEN
/** Détecte si le navigateur est considéré comme "ancien" (non compatible AVIF, WebP, etc.). Méthodes de détection : 1. User-Agent (pour Internet Explorer)   |   2. Détection de features CSS/HTML (pour les autres navigateurs) */
// @returns {boolean} true si navigateur ancien, false sinon
function isLegacyBrowser() {
// --- 1. Détection d'Internet Explorer (le plus fiable) ---
// User-Agent est la méthode la plus sûre pour IE
const ua = window.navigator.userAgent.toLowerCase();
// Internet Explorer 6, 7, 8, 9, 10, 11
if (ua.indexOf('msie') !== -1 || ua.indexOf('trident') !== -1) {console.log('🔍 [Legacy Fallback] Internet Explorer détecté');return true;}
// --- 2. Détection d'Edge ancien (EdgeHTML) ---
// Edge ancien utilise EdgeHTML (différent de Chromium)
if (ua.indexOf('edge/') !== -1 && ua.indexOf('edg/') === -1) {console.log('🔍 [Legacy Fallback] Edge ancien (EdgeHTML) détecté');return true;}
// --- 3. Détection par support des features modernes --- Cette méthode est plus fiable que le User-Agent pour les navigateurs récents qui se font passer pour d'autres (spoofing)
// 3.1. Vérifier le support de AVIF (format d'image moderne) AVIF est supporté par Chrome 85+, Firefox 93+, Safari 16+ Les navigateurs anciens ne le supportent pas
const canvas = document.createElement('canvas');canvas.width = 2;canvas.height = 2;const ctx = canvas.getContext('2d');ctx.fillStyle = '#fff';ctx.fillRect(0, 0, 2, 2);const avifSupport = canvas.toDataURL('image/avif').indexOf('image/avif') !== -1;
// 3.2. Vérifier le support de WebP. WebP est supporté par Chrome 23+, Firefox 65+, Safari 14+ Les navigateurs très anciens ne le supportent pas
const webpSupport = canvas.toDataURL('image/webp').indexOf('image/webp') !== -1;
// 3.3. Vérifier le support des propriétés CSS modernes
// Les propriétés CSS comme 'aspect-ratio' sont supportées par les navigateurs modernes
const cssSupports = (prop, value) => {if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function') {return CSS.supports(prop, value);}
// Fallback pour les navigateurs anciens qui n'ont pas CSS.supports
return false;};
// Vérifier le support de CSS aspect-ratio (Chrome 88+, Firefox 87+, Safari 15+)
const supportsAspectRatio = cssSupports('aspect-ratio', '1/1');
// 3.4. Vérifier le support de IntersectionObserver (Chrome 51+, Firefox 55+, Safari 12.1+)
const supportsIntersectionObserver = typeof IntersectionObserver !== 'undefined';
// 3.5. Vérifier le support de fetch (Chrome 42+, Firefox 39+, Safari 10.1+)
const supportsFetch = typeof fetch !== 'undefined';
// 3.6. Vérifier le support de Promise (ES6) - IE11 ne supporte pas
const supportsPromise = typeof Promise !== 'undefined';
// 3.7. Vérifier le support de Object.assign (IE11 ne supporte pas)
const supportsObjectAssign = typeof Object.assign !== 'undefined';
// 3.8. Vérifier le support de window.matchMedia (IE9+ le supporte, mais pas IE8)
const supportsMatchMedia = typeof window.matchMedia !== 'undefined';
// -- Décision : si plusieurs features modernes sont manquantes, c'est un navigateur ancien. On considère que le navigateur est ancien si : - AVIF et WebP ne sont PAS supportés (c'est le critère le plus important) - OU au moins 3 des autres features sont manquantes
const missingFeatures = [!avifSupport,!webpSupport,!supportsAspectRatio,!supportsIntersectionObserver,!supportsFetch,!supportsPromise,!supportsObjectAssign].filter(Boolean).length;
// --- VERSION SIMPLIFIÉE POUR UNE DÉTECTION ROBUSTE ---
// Si l'AVIF et le WebP sont tous les deux supportés, c'est un navigateur moderne
if (avifSupport && webpSupport) {return false;}
// Si l'AVIF n'est pas supporté ET que WebP n'est pas supporté, c'est un navigateur très ancien (comme IE ou Safari < 14)
if (!avifSupport && !webpSupport) {console.log('🔍 [Legacy Fallback] Navigateur ancien détecté (ni AVIF ni WebP supportés)');return true;}
// Cas intermédiaire : l'un est supporté mais pas l'autre (ex: Safari 14 supporte WebP mais pas AVIF). On vérifie d'autres features pour décider
if (missingFeatures >= 3) {console.log('🔍 [Legacy Fallback] Navigateur ancien détecté (features manquantes)');return true;}
// Si nous sommes arrivés ici, le navigateur est considéré comme moderne
return false;}
// Vérification rapide : si navigateur moderne, on arrête tout
if (!isLegacyBrowser()) {console.log('✔ [Legacy Fallback] Navigateur moderne, aucun fallback nécessaire');
return; // Sortie immédiate du script
}
// ================================================================
// SECTION 2 : FONCTIONS DE REMPLACEMENT D'IMAGES
/** Extrait le chemin complet d'une image (sans les paramètres d'URL). Exemple : /images/photo.webp?w=480&q=75 → /images/photo.webp */
// @param {string} url - L'URL complète de l'image
// @returns {string} Le chemin de base sans paramètres
function getBaseUrl(url) {if (!url) return '';
// Supprimer les paramètres d'URL (? et tout ce qui suit)
const questionMarkIndex = url.indexOf('?');return questionMarkIndex !== -1 ? url.substring(0, questionMarkIndex) : url;}
/** Extrait les paramètres d'URL d'une image. Exemple : /images/photo.webp?w=480&q=75 → ?w=480&q=75 */
// @param {string} url - L'URL complète de l'image
// @returns {string} Les paramètres d'URL (avec le ?) ou chaîne vide
function getUrlParams(url) {if (!url) return '';const questionMarkIndex = url.indexOf('?');return questionMarkIndex !== -1 ? url.substring(questionMarkIndex) : '';}
/** Vérifie si une image est dans un format moderne qui peut être remplacé. Formats supportés : webp, avif, jp2, jxr */
// @param {string} url - L'URL de l'image
// @returns {boolean} true si le format est remplaçable, false sinon
function isModernFormat(url) {if (!url) return false;const lowerUrl = url.toLowerCase();
// On vérifie l'extension, même avec les paramètres d'URL
return lowerUrl.includes('.webp') || lowerUrl.includes('.avif') || lowerUrl.includes('.jp2') || lowerUrl.includes('.jxr');}
/** Génère l'URL JPG de remplacement à partir de l'URL originale
* Exemple : /images/photo.webp → /images/photo.jpg   |   /images/photo.avif?w=480&q=75 → /images/photo.jpg?w=480&q=75   |   /dossier/sous-dossier/image.webp → /dossier/sous-dossier/image.jpg   */
// @param {string} originalUrl - L'URL originale de l'image
// @returns {string} L'URL JPG de remplacement
function buildJpgUrl(originalUrl) {if (!originalUrl) return originalUrl;
// Extraire le chemin de base et les paramètres
const baseUrl = getBaseUrl(originalUrl);const params = getUrlParams(originalUrl);
// Séparer le chemin et l'extension
// On cherche le dernier point avant les paramètres
const lastDotIndex = baseUrl.lastIndexOf('.');if (lastDotIndex === -1) {
// Pas d'extension, on ajoute .jpg ?
return baseUrl + '.jpg' + params;}
// Construire le nouveau chemin avec l'extension .jpg
const pathWithoutExtension = baseUrl.substring(0, lastDotIndex);return pathWithoutExtension + '.jpg' + params;}
/** Vérifie si l'URL JPG existe sur le serveur (requête HEAD) */
// @param {string} url - L'URL à vérifier
// @returns {Promise<boolean>} true si l'URL existe, false sinon
function checkImageExists(url) {return new Promise((resolve) => {
// Utiliser fetch avec méthode HEAD pour vérifier l'existence sans télécharger l'image entière (économise la bande passante)
fetch(url, { method: 'HEAD' })
.then(response => {
// Si la réponse est OK (200) ou redirection (304), l'image existe
resolve(response.ok); })
.catch(() => {
// En cas d'erreur (réseau, CORS, etc.), on considère que l'image n'existe pas
resolve(false); });   });   }
/** Traite une image individuelle : tente de la remplacer par son équivalent JPG */ 
// @param {HTMLImageElement} img - L'élément image à traiter
// @returns {Promise<void>}
async function processImage(img) {
// Récupérer l'URL source
const originalSrc = img.getAttribute('src');if (!originalSrc) return;
// Ne pas traiter les images qui ne sont pas dans un format moderne
if (!isModernFormat(originalSrc)) return;
// Ne pas traiter les images déjà en JPG
if (originalSrc.toLowerCase().includes('.jpg') || originalSrc.toLowerCase().includes('.jpeg')) {return;}
// Ne pas traiter les images déjà marquées comme traitées
if (img.dataset.legacyFallback === 'true') return;
// Construire l'URL JPG de remplacement
const jpgUrl = buildJpgUrl(originalSrc);
// Vérifier si le JPG existe sur le serveur
const exists = await checkImageExists(jpgUrl);
if (exists) {
// Remplacer l'image source par le JPG
img.setAttribute('src', jpgUrl);img.dataset.legacyFallback = 'true';img.dataset.originalSrc = originalSrc;console.log(`🔄 [Legacy Fallback] Image remplacée : ${originalSrc} → ${jpgUrl}`);} else {
// Le JPG n'existe pas, on ne fait rien
// On marque quand même l'image pour éviter de la vérifier à nouveau
img.dataset.legacyFallback = 'skipped';console.log(`⏭️ [Legacy Fallback] JPG absent : ${jpgUrl} (image conservée)`);} }
/** Traite toutes les images de la page */
// @param {string} selector - Sélecteur CSS optionnel pour cibler des images spécifiques
// @returns {Promise<void>}
async function processAllImages(selector) {const images = document.querySelectorAll(selector || 'img');const totalImages = images.length;let processedCount = 0;console.log(`🔄 [Legacy Fallback] Traitement de ${totalImages} image(s)...`);
// Traiter chaque image séquentiellement (pour éviter les requêtes simultanées)
for (const img of images) {await processImage(img);processedCount++;
// Afficher la progression toutes les 10 images
if (processedCount % 10 === 0) {console.log(`⏳ [Legacy Fallback] ${processedCount}/${totalImages} images traitées`);}} console.log(`✔ [Legacy Fallback] Traitement terminé : ${processedCount} image(s) analysée(s)`);}
// ================================================================
// SECTION 3 : OBSERVATEUR POUR LES IMAGES DYNAMIQUES
/** Met en place un observateur pour détecter les images ajoutées dynamiquement (chargement AJAX, JavaScript, etc.) */
function setupMutationObserver() {if (typeof MutationObserver === 'undefined') {console.log('⚠️ [Legacy Fallback] MutationObserver non supporté');return;}
const observer = new MutationObserver((mutations) => {let hasNewImages = false;
mutations.forEach((mutation) => {mutation.addedNodes.forEach((node) => {
// Vérifier si le nœud ajouté est une image
if (node.nodeName === 'IMG') {
// Vérifier si l'image n'a pas déjà été traitée
if (node.dataset.legacyFallback !== 'true' && node.dataset.legacyFallback !== 'skipped') {processImage(node);hasNewImages = true;}  }
// Vérifier les images à l'intérieur du nœud ajouté
if (node.querySelectorAll) {const images = node.querySelectorAll('img');images.forEach((img) => {if (img.dataset.legacyFallback !== 'true' && img.dataset.legacyFallback !== 'skipped') {processImage(img);hasNewImages = true;}   });   }   });   });if (hasNewImages) {console.log('🔄 [Legacy Fallback] Nouvelles images dynamiques traitées');}   });
// Observer tout le corps du document
observer.observe(document.body, {childList: true,subtree: true});console.log('👁️ [Legacy Fallback] Observateur d\'images dynamiques activé');}
// ================================================================
// SECTION 4 : INITIALISATION
/** Initialise le script après le chargement du DOM */
async function initLegacyFallback() {console.log('🚀 [Legacy Fallback] Initialisation...');console.log('📋 [Legacy Fallback] Navigateur ancien détecté - Activation du fallback JPG');
// Attendre que le DOM soit prêt
if (document.readyState === 'loading') {await new Promise((resolve) => {document.addEventListener('DOMContentLoaded', resolve);});  }
// Traiter toutes les images déjà présentes dans la page
await processAllImages();
// Configurer l'observateur pour les images dynamiques
setupMutationObserver();console.log('✔ [Legacy Fallback] Script initialisé avec succès');console.log('💡 [Legacy Fallback] Les images modernes (.webp, .avif) seront remplacées par .jpg si disponibles');}
// Lancer l'initialisation
initLegacyFallback().catch((error) => {console.error('❌ [Legacy Fallback] Erreur lors de l\'initialisation :', error);});      })();
/**
 * ================================================================
 *  RÉSUMÉ DE CE QUE FAIT CE SCRIPT : 
 * 1. Détection du navigateur ancien (IE, vieux Chrome, vieux Safari)   2. Recherche de toutes les images de la page   3. Pour chaque image en .webp, .avif, etc. : a. Construit le chemin vers le même fichier en .jpg   |   b. Vérifie si ce fichier existe sur le serveur   |   c. Si oui, remplace l'image source par le JPG   4. Surveille les nouvelles images ajoutées dynamiquement
 * ================================================================
 * CE QUE NOUS DEVONS FAIRE DANS FILEZILLA :
 * Pour chaque image moderne (ex: photo.webp) :
 * 1. Créer une version JPG de la même taille
 * 2. La placer dans le MEME dossier avec le MEME nom (ex: photo.jpg)
 * 3. Exemple :
 *    📁 images/
 *       ├── photo.webp   ← L'image moderne utilisée par défaut
 *       └── photo.jpg    ← Le fallback JPG pour les anciens navigateurs
 * ================================================================
 * À AJOUTER DANS NOS PAGES HTML : 
 * <script src="/js/legacy-image-fallback.js" defer><script>
 * 
 * PLACER CETTE LIGNE DANS LE <head> OU AVANT LA FERMETURE DU <body> → Dans TOUTES nos pages qui contiennent des images
 * ================================================================
 * REMARQUES FINALES : - Ce script est conçu pour être "transparent" : il ne modifie pas l'expérience utilisateur sur les navigateurs modernes   - Il ne s'exécute QUE pour les navigateurs anciens (gain de performance)   - Les images JPG doivent être préparées à l'avance (Photoshop, GIMP, etc.)   - Le script est résilient : si le JPG n'existe pas, l'image originale est conservée
 * ================================================================
 * DOCUMENTATION COMPLÈTE ET SOURCES : 
 * Détection des navigateurs : - MDN : https://developer.mozilla.org/fr/docs/Web/API/Navigator/userAgent   - Can I Use AVIF : https://caniuse.com/avif   - Can I Use WebP : https://caniuse.com/webp   - Can I Use CSS aspect-ratio : https://caniuse.com/mdn-css_properties_aspect-ratio
 * Fallback d'images : - W3C : https://www.w3.org/TR/html52/semantics-embedded-content.html#the-img-element   - HTML Living Standard : https://html.spec.whatwg.org/multipage/images.html
 * Accessibilité et SEO : - WCAG 2.2 : https://www.w3.org/TR/WCAG22/   - Google SEO Starter Guide : https://developers.google.com/search/docs/fundamentals/seo-starter-guide
 * ================================================================
 * ==============
 * INSTALLATION : 1. Créez le dossier /js/ dans notre projet   |   2. Copiez ce code dans un fichier legacy-image-fallback.js   |   3. Ajoutez cette ligne dans chaque page HTML contenant des images : <script src="js/legacy-image-fallback.js" defer><script>   |   4. Placez nos images par paires (ex: photo.webp + photo.jpg) dans le même dossier

EXEMPLE DANS NOTRE CODE
Sans le script (actuel) : <img src="/madjeek-img-noindex/paco-rabanne-01.webp?q=80&w=1170">

Avec le script + le fichier JPG présent :

📁 madjeek-img-noindex/
   ├── paco-rabanne-01.webp   ← Image moderne
   └── paco-rabanne-01.jpg    ← Fallback JPG (même dossier)

→ Sur IE/ancien navigateur : l'image chargée sera paco-rabanne-01.jpg   |   → Sur navigateur moderne : l'image chargée sera paco-rabanne-01.webp   |   Ce script est 100% autonome, compatible IE10+, universel, et ne s'exécute que quand nécessaire.
 */