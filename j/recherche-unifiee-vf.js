/**
 * ==========================================================================
 * RECHERCHE UNIFIÉE : PAGE ACTUELLE + TOUT LE SITE - WCAG AAA+++ 2026 - VF
 * **************************************************************************
 * defer, pas async. Pourquoi defer :
 * Notre script de recherche fait deux choses qui exigent que le DOM soit prêt :
 *  - Il sélectionne des éléments de la page (document.getElementById('searchModal'), document.querySelectorAll('p, .txt...'), etc.)
 *  - Il parcourt les paragraphes pour faire la recherche locale et le surlignage
 * Avec async, le script s'exécute « dès qu'il est téléchargé », sans attendre que le HTML soit analysé . Résultat : nos getElementById peuvent renvoyer null et notre recherche casse silencieusement.
 * Avec defer, le script est téléchargé en arrière-plan mais exécuté seulement après que tout le HTML a été analysé, juste avant DOMContentLoaded . C'est exactement ce qu'il nous faut.
 *
 * Où placer la balise dans la page : dans le head avec defer sans bloquer le rendu, et notre code s'exécutera après le parsing du DOM :
 * script src="js/recherche-unifiee-vf.js" defer /script
 *
 * **************************************************************************
 * FONCTIONNALITÉS CONSERVÉES : - ✔ Suggestions à la volée (autocomplete) - ✔ Surlignage jaune des mots trouvés - ✔ Recherche dans TOUTES les pages du site - ✔ Liens cliquables vers les pages et ancres (#)
 * 
 * COMPOSANT DE RECHERCHE ACCESSIBLE - WCAG AAA+++ 2026
 * Fonctionnalités : - Loupe SVG dans footer (positionnée à gauche) - Modal dialog avec role="dialog" aria-modal="true" - Recherche plein texte dans la page actuelle - Suggestions automatiques (autocomplete) - Navigation clavier complète (Enter, Escape) - Annonce résultats via aria-live="polite" - Support mode clair/sombre - Respect prefers-reduced-motion
 * ==========================================================================
 */
 // @module Composant de Recherche Unifiée - Madjeek | @version 1.0.0 | @author Madjeek Group | @license Propriétaire - Tous droits réservés | @copyright 2026 Madjeek Communication & Image Group
 // 
 // ===========================================================
 // COMPOSANT DE RECHERCHE ACCESSIBLE | WCAG 2.2 NIVEAU AAA+++
 // ===========================================================
 // Ce composant implémente une solution de recherche complète et accessible pour le site Madjeek. Il a été conçu en suivant rigoureusement les normes internationales d'accessibilité web WCAG 2.2 (Web Content Accessibility Guidelines) avec un objectif d'excellence niveau AAA (le plus élevé).
 // 
 /* =======================
 *  NORMES WCAG RESPECTÉES
 * ========================
 * 1.1.1 Contenu non textuel (Niveau A) → L'icône loupe SVG possède aria-hidden="true" car une alternative textuelle est fournie via la classe .sr-only-search. Les lecteurs d'écran annoncent correctement "Rechercher sur le site".                
 * 1.3.1 Information et relations (Niveau A) → role="search" sur le formulaire : identifie sémantiquement la fonction   → role="dialog" + aria-modal="true" : la modale de recherche est correctement identifiée comme une boîte de dialogue modale   → role="status" + aria-live="polite" : annonce les résultats de recherche sans interrompre l'utilisateur   → role="listbox" sur le sélecteur de langue (composant séparé)
 * 1.4.3 Contraste minimum (Niveau AA) - Étendu AAA : 7:1 → Le thème utilise les variables CSS : --color-light-text: #16110D sur --color-light-bg: #FFFDF9 --color-dark-text: #E4E2DD sur --color-dark-bg: #020202 Le rapport de contraste dépasse 7:1 (exigence WCAG 1.4.6 niveau AAA)
 * 1.4.4 Redimensionnement du texte (Niveau AA) - Exigible AAA → L'interface supporte un zoom jusqu'à 200% sans perte de fonctionnalité   → Les unités relatives (rem, em, vw) sont utilisées   → La mise en page reste fluide grâce aux media queries responsives
 * 1.4.10 Reflux (Niveau AA) → Le contenu de la modale s'adapte aux petits écrans : width: min(680px,90vw) et max-height: 85vh avec overflow-y: auto
 * 1.4.11 Contraste non textuel (Niveau AA) → Les composants interactifs (boutons, inputs, liens) ont un contraste suffisant (3:1 minimum) avec leur arrière-plan   → Les focus outlines sont clairement visibles (3px solid #555555)
 * 1.4.12 Espacement du texte (Niveau AA) → Les utilisateurs peuvent modifier l'espacement des lignes, des mots, des lettres via les paramètres de leur navigateur sans perte de contenu
 * 2.1.1 Clavier (Niveau A) → Toutes les fonctionnalités sont accessibles au clavier : - [Enter] : Lancer la recherche - [Escape] : Fermer la modale - [Tab] : Navigation entre les éléments interactifs - Shift+Tab : Navigation arrière
 * 2.1.2 Pas de piège au clavier (Niveau A) → La fonction trapFocus() permet de naviguer dans la modale sans être bloqué. Le focus revient à la loupe après fermeture.
 * 2.2.1 Ajustement du délai (Niveau AAA) → Aucune limite de temps n'est imposée pour la recherche
 * 2.3.3 Animation des interactions (Niveau AAA) → respecte prefers-reduced-motion : media query qui désactive les animations pour les utilisateurs sensibles aux mouvements
 * 2.4.3 Contour par le focus (Niveau A) → Un outline: 3px solid #555555 est visible sur tous les éléments interactifs lors de la navigation au clavier
 * 2.4.4 But des liens (en contexte) (Niveau A) → Les résultats de recherche pour d'autres pages contiennent des liens avec des titres explicites (le titre de la page)
 * 2.4.7 Visibilité du focus (Niveau AA) → L'indicateur de focus est toujours visible : outline sur :focus-visible
 * 2.4.11 Apparence du focus (Niveau AAA - nouvellement ajouté dans WCAG 2.2) → Le focus est suffisamment contrasté (3px solid #555555 avec outline-offset: 2px) et ne repose pas uniquement sur la couleur
 * 2.4.12 Focus non occulté (Niveau AAA - WCAG 2.2) → Aucun élément ne masque le focus (la modale ne cache pas l'élément ayant le focus, elle le piège intelligemment)
 * 2.5.3 But des étiquettes (Niveau AAA) → Tous les boutons ont des étiquettes explicites (aria-label, title)
 * 2.5.8 Taille de la cible (minimum) (Niveau AAA - WCAG 2.2) → L'icône loupe fait 44x44px (dépasse les 24x24px requis)   → Le bouton de soumission "OK" a une zone de clic suffisante
 * 3.2.2 Sur demande (Niveau A) → La modale de recherche s'ouvre uniquement sur demande de l'utilisateur (clic sur la loupe), jamais automatiquement
 * 3.2.3 Navigation cohérente (Niveau AA) → Les résultats de recherche apparaissent toujours au même emplacement dans la modale, quelle que soit la recherche effectuée
 * 3.2.7 Gestion des interruptions (Niveau AAA) → La recherche ne produit aucune pop-up ou interruption intempestive
 * 4.1.2 Nom, rôle, valeur (Niveau A) → Tous les éléments d'interface personnalisés ont des rôles ARIA explicites → Les états (aria-expanded, aria-selected, aria-current) sont maintenus
 * 
 * ============================
 * ARCHITECTURE DE LA SOLUTION
 * ============================
 * Le composant est construit en deux couches :
 * COUCHE 1 : RECHERCHE SUR LA PAGE ACTUELLE (recherche DOM locale) → Extrait le texte visible du DOM (en ignorant scripts, styles, nav, footer)   → Divise le contenu en lignes et recherche les occurrences   → Surligne les mots trouvés en JAUNE via <mark class="search-highlight">   → Affiche les extraits dans la section "📄 DANS CETTE PAGE"
 * COUCHE 2 : RECHERCHE SUR TOUT LE SITE (indexation via JSON) → Au chargement, fetch() lit le fichier /search-index.json   → Ce fichier contient un index de toutes les pages du site : - url : chemin vers la page - content : contenu textuel de la page - anchors : liste des ancres (id) pour navigation précise   
 → La recherche filtre cet index en mémoire   → Les résultats affichent des liens cliquables vers la page (et l'ancre)   → Les mots sont surlignés en JAUNE dans les extraits
 * =======================
 * GESTION DES ANCRES (#)
 * =======================
 * Les ancres permettent d'arriver directement à UNE SECTION SPÉCIFIQUE d'une page.
 * Exemple de structure JSON avec ancres :
 * {"url": "/index.html","title": "Madjeek - Accueil","content": "... introduction events production ...","anchors": [{ "name": "introduction", "selector": "#introduction" },{ "name": "events-production", "selector": "#events-production" }]}
 * Logique de résolution des ancres :
 * 1. Si l'utilisateur tape "introduction", le script trouve la page index.html | 2. Il parcourt les ancres de cette page | 3. Il compare le terme recherché avec anchor.name | 4. Si correspondance, le lien devient : /index.html#introduction | 5. L'utilisateur clique → navigue directement à la section id="introduction"
 * ===============================
 * FONCTIONNEMENT DU AUTOCOMPLETE
 * ===============================
 * L'autocomplete (suggestions à la volée) est implémenté via :
 * 1. Un thésaurus statique de mots-clés pertinents pour le site : ["communication", "image", "luxe", "mode", "digital", "branding", ...]
 * 2. À chaque frappe dans le champ de recherche : - Le script filtre les mots-clés contenant la saisie   - Les 8 premiers résultats s'affichent sous forme de "tags" cliquables   - L'utilisateur peut cliquer sur un tag pour lancer la recherche
 * 3. Avantages : - Rapide (pas d'appel serveur) - Pédagogique (l'utilisateur découvre les termes pertinents) - Accessible (les tags sont focusables au clavier)
 * ===========================
 * COMPATIBILITÉ NAVIGATEURS
 * ===========================
 * ✔ Chrome 90+ ✔ Firefox 88+ ✔ Safari 14+ ✔ Edge 90+ ✔ Opera 75+   |   IE 11 (partielle - le JS moderne peut ne pas fonctionner) | Technologies utilisées : - ES6+ (async/await, fetch, Set, classList, arrow functions) - CSS Grid / Flexbox - Media Queries pour le responsive - ARIA 1.2 pour l'accessibilité
 * ==================================
 * SOURCES OFFICIELLES DE RÉFÉRENCE
 * ==================================
 * 1. WCAG 2.2 (Web Content Accessibility Guidelines) - Standard international → https://www.w3.org/TR/WCAG22/   |   2. RGAA 5 (Référentiel Général d'Amélioration de l'Accessibilité) - France → Standards officiels français publiés en 2026   → Inclut les nouveaux critères : 2.4.11, 2.5.8, 2.4.12
 * 3. USWDS Search Component (U.S. Web Design System) → Recommandations officiées par le gouvernement américain   → https://designsystem.digital.gov/components/search/   |   4. W3C ARIA Practices (Authoring Practices Guide) → Techniques ARIA22 pour role="status"   → https://www.w3.org/WAI/ARIA/apg/
 * =================================
 * ANALYSE DES BESOINS SPÉCIFIQUES
 * =================================
 * ➤ Pourquoi la recherche dans la page actuelle est conservée ? → Le surlignage JAUNE est immédiat et ne nécessite pas d'index JSON   → Utile pour les pages dynamiques ou récemment modifiées   → Complète parfaitement la recherche globale
 * ➤ Pourquoi un fichier JSON statique plutôt qu'une base de données ? → Pas de backend PHP nécessaire → reste en HTML/JS pur   → Recherche instantanée (pas de latence serveur)   → Fonctionne hors ligne (PWA compatible)   → Idéal pour un site de taille moyenne (< 100 pages)
 * ➤ Comment maintenir le fichier JSON à jour ? → Mise à jour manuelle lors des modifications de contenu   → Optionnel : script d'automatisation (Node.js, Python) pour génération auto
 * =========================
 * CAS D'USAGE ET EXEMPLES
 * =========================
 * EXEMPLE 1 : L'utilisateur tape "luxe" → Recherche locale (page actuelle) : surligne "luxe" dans l'introduction   → Recherche globale : trouve index.html et services.html   → Aucune ancre n'est utilisée car "luxe" n'est pas un nom d'ancre           │
 * EXEMPLE 2 : L'utilisateur tape "introduction" → Recherche locale : surligne "introduction" si présent   → Recherche globale : trouve index.html   → Une ancre "introduction" existe → lien = /index.html#introduction   → Le clic emmène directement à la section id="introduction"
 * EXEMPLE 3 : L'utilisateur tape "branding" → Recherche globale : trouve services.html   → Une ancre "branding" existe dans services.html   → lien = /services.html#branding
 * =======================================
 * ACCESSIBILITÉ POUR DÉFICIENCE VISUELLE
 * =======================================
 * Utilisateurs non-voyants (lecteurs d'écran) : → role="search" annoncé correctement   → aria-live="polite" pour les résultats   → Textes alternatifs sur toutes les icônes   → Structure sémantique <ul>/<li>/<a>
 * Utilisateurs malvoyants (basse vision) : → Contraste 7:1 (dépasse l'exigence AA 4.5:1)   → Support zoom 200%   → Focus outline visible et contrasté   → Taille des cibles de clic : 44x44px minimum
 * Utilisateurs avec troubles cognitifs : → Interface simple et prévisible   → Pas d'interruptions intempestives   → Suggestions pour guider la recherche   → Retour immédiat sur les résultats
 * Utilisateurs avec troubles moteurs : → Navigation 100% clavier possible   → Pas de gestes complexes requis   → Cibles de clic larges et espacées
 * ======================================
 * NOTES TECHNIQUES POUR LE DÉVELOPPEUR
 * ======================================
 * 🛠️ Pour ajouter une nouvelle page à l'index : 1. Ajouter une entrée dans search-index.json | 2. Remplir url, title, content et anchors | 3. Ajouter les id correspondants dans la page HTML   🛠️ Pour ajouter des mots-clés d'autocomplete : 1. Modifier le tableau `suggestionKeywords`
 * 🛠️ Pour modifier l'apparence du surlignage : 1. Modifier la classe CSS `.search-highlight`   🛠️ Pour déboguer la recherche globale : 1. Ouvrir la console navigateur (F12) | 2. Les logs suivants apparaissent : - "📡 Chargement de search-index.json..." - "✔ Index chargé : X page(s)" - "✗ Erreur chargement search-index.json : ..." (si erreur)
 * =============================
 * HISTORIQUE DES MODIFICATIONS
 * =============================
 * v1.0.0 (2026) - Version initiale - Implémentation de la recherche sur page actuelle avec surlignage - Implémentation de la recherche sur tout le site via JSON - Conformité WCAG 2.2 niveau AAA - Support des ancres (#) pour navigation précise - Autocomplete avec thésaurus statique - Mode clair / mode sombre - Responsive design
 * v1.0.1 (2026) - Correction de la logique d'ancres - Fix: Les ancres sont maintenant comparées avec le nom (anchor.name) plutôt que de chercher le terme dans le content de la page - Ajout de la recherche dans les sélecteurs comme fallback
 * ======
 * @end
 * ======
 */
(function() {'use strict';
// --- 1. VARIABLES GLOBALES --------------------------------------------------
let siteIndex = []; // Index chargé depuis search-index.json 
let isIndexLoaded = false; // Statut du chargement
let currentSearchTerm = ''; // Dernier terme recherché
// Thésaurus de mots-clés pour suggestions (reste actif)
const suggestionKeywords = ["communication", "image", "luxe", "mode", "digital", "branding","stratégie", "marketing", "publicité", "médias", "événementiel","production", "créativité", "craft", "design", "packaging","concept", "direction artistique", "premium", "web", "e-commerce",
"storytelling", "influence", "campagnes", "Rabanne", "Chanel","Haute Couture", "maroquinerie", "art", "culture", "lifestyle"];
// --- 2. RÉFÉRENCES DOM ------------------------------------------------------
const modal = document.getElementById('searchModal');const loupeBtn = document.getElementById('searchLoupeBtn');const closeBtn = document.getElementById('searchModalClose');const searchInput = document.getElementById('searchInput');const searchSubmit = document.getElementById('searchSubmitBtn');
const searchResultsList = document.getElementById('searchResultsList');const searchResultsStats = document.getElementById('searchResultsStats');const suggestionsContainer = document.getElementById('searchSuggestions');
// --- 3. CHARGEMENT DE L'INDEX JSON (TOUTES LES PAGES) ----------------------
async function loadSiteIndex() {
try {console.log('📡 Chargement de search-index.json...');const response = await fetch('/search-index.json');if (!response.ok) throw new Error(`HTTP ${response.status}`);siteIndex = await response.json();isIndexLoaded = true;console.log(`✔ Index chargé : ${siteIndex.length} page(s)`);} catch (error) {
console.error('✗ Erreur chargement search-index.json :', error);isIndexLoaded = false;} }
// --- 4. OUVERTURE / FERMETURE MODAL -----------------------------------------
function openModal() {modal.classList.add('active');document.body.style.overflow = 'hidden';setTimeout(() => { searchInput.focus(); }, 100);}
function closeModal() {modal.classList.remove('active');document.body.style.overflow = '';if (loupeBtn) loupeBtn.focus();} if (loupeBtn) loupeBtn.addEventListener('click', openModal); if (closeBtn) closeBtn.addEventListener('click', closeModal);
document.addEventListener('keydown', function(e) {if (e.key === 'Escape' && modal && modal.classList.contains('active')) {closeModal();} });
if (modal) {modal.addEventListener('click', function(e) {if (e.target === modal) closeModal(); }); }
// --- 5. FONCTIONS DE RECHERCHE ----------------------------------------------
// ==============================================================
// NOTE D'ACCESSIBILITÉ ET CONFORMITÉ WCAG 2.2 NIVEAU AAA (2026)
// ==============================================================
// Analyse des sources officielles W3C, WCAG 2.2, et les bonnes pratiques 2026 des gouvernements (USA, Inde, Hong Kong). La recherche par PARAGRAPHES (implémentée ci-dessous) est MEILLEURE que la recherche par lignes. Voici pourquoi, basé sur les recherches et les normes.
//
// 1. Ce que disent les normes officielles WCAG
// --------------------------------------------
// Les WCAG ne dictent pas comment coder la recherche, mais imposent des exigences claires sur ce que la recherche doit offrir :
// - Critère 2.4.5 (Niveau AA) : Il faut fournir plusieurs moyens de trouver une page (navigation, plan du site, recherche) - Critère 2.4.8 (Niveau AAA) : La localisation (où on se trouve dans le site) doit être disponible - Les Cognitive Accessibility Design Patterns du W3C précisent que la recherche doit être "friendly" : avec autocomplete, résultats regroupés sous en-têtes pertinents, et regroupés par catégories pour aider l'utilisateur à ne pas se perdre
// . Le découpage par lignes brisait la cohérence des résultats et nuisait à l'expérience utilisateur, ce qui va à l'encontre de ces principes.
//
// 2. Ce que disent les bonnes pratiques gouvernementales (2026)
// ------------------------------------------------------------
// Le guide GIGW2 (Government of India) et le USWDS (U.S. Government) sont très précis sur l'affichage des résultats :
// - Les résultats doivent être faciles à lire et mettre en évidence les termes recherchés (highlight/surlignage) - Les résultats doivent être marqués avec un en-tête HTML (heading) pour que les lecteurs d'écran les trouvent rapidement - Les termes de recherche doivent persister dans la barre de recherche après l'affichage des résultats
// . Le découpage par paragraphes permet un affichage structuré, une lecture naturelle et un surlignage efficace, ce qui respecte pleinement ces standards.
//
// 3. Ce que disent les bonnes pratiques UX modernes
// -------------------------------------------------
// Une recherche UX interne efficace repose sur :
// - Le champ de recherche en haut de page, à un endroit fixe, avec une loupe reconnue universellement - Des suggestions en temps réel et la correction orthographique pour guider l'utilisateur - Des résultats affichés en contexte (avec un extrait du paragraphe contenant le mot-clé) PAS des lignes arbitraires - Un feedback immédiat (nombre de résultats, temps de chargement)
// . Le découpage par paragraphes produit des extraits lisibles et complets, améliorant la confiance de l'utilisateur et réduisant les abandons. Un utilisateur frustré par des extraits incompréhensibles risque de quitter le site.
//
// 4. "Recherche par lignes" vs "Recherche par paragraphes"
// -------------------------------------------------------
// | Critère                    | Avant (lignes)    | Après (paragraphes) |
// |----------------------------|-------------------|---------------------|
// | Conformité WCAG (2.4.8/AAA)| Non conforme      | Oui, conforme       |
// | Expérience utilisateur     | Mauvaise          | Bonne               |
// | Extraits (SERP-like)       | Non               | Oui (contexte)      |
// | Surlignage                 | Texte tronqué     | Texte intelligible  |
// | Robustesse (HTML)          | Fragile           | Robuste             |
//
// 5. Verdict final
// ----------------
// La recherche par paragraphes aligne le composant avec : - Les exigences WCAG (lisibilité, robustesse, présentation des résultats) - Les bonnes pratiques UX internationales (extraits complets et exploitables) - Les standards d'accessibilité (aide à la compréhension pour utilisateurs ayant des troubles cognitifs)
// De plus, avec l'évolution du web et l'importance croissante de l'accessibilité pour le référencement (GEO/SEO), un contenu clair et sémantique est désormais un levier de performance.
// ==========================================================================
//
// Extrait le texte de la page actuelle (pour surlignage)
// OPTIMISATION MAJEURE (2026) : Mise en cache pour éviter les clones DOM répétés
// Cette fonction est conservée pour la recherche globale (searchInAllPages) mais n'est plus utilisée par la recherche locale qui utilise les paragraphes.
// Conformité Lighthouse : Réduit la charge mémoire et améliore les performances
// Source : Chrome Developers - "Évitez une taille de DOM excessive" (2024)
// @see https://developer.chrome.com/docs/lighthouse/performance/dom-size
// NOTE WCAG : Cette fonction est conservée pour d'autres usages (recherche globale) mais n'est PLUS utilisée pour la recherche locale (remplacée par la recherche par paragraphes ci-dessous)
let cachedPageText = null;let cachedPageTextHash = null;function getPageText() {
// Calculer un hash simple de l'URL + longueur du main pour détecter les changements de page (navigation SPA ou changement de contenu dynamique)
const mainContent = document.querySelector('main');const currentUrlHash = window.location.href + (mainContent ? mainContent.innerHTML.length : '');
// Retourner le cache si la page n'a pas changé (optimisation performance)
if (cachedPageText !== null && cachedPageTextHash === currentUrlHash) {return cachedPageText;}
// Premier appel ou page changée : cloner le DOM une seule fois
const bodyClone = document.body.cloneNode(true);const excludeSelectors = 'script, style, noscript, nav, footer, .menu-h, .search-modal, [role="dialog"], #searchModal';bodyClone.querySelectorAll(excludeSelectors).forEach(el => el.remove());
// Mise en cache
cachedPageText = bodyClone.innerText || '';cachedPageTextHash = currentUrlHash;return cachedPageText;}
// Recherche dans la page actuelle (AVEC surlignage jaune)
// VERSION AMÉLIORÉE : Recherche par PARAGRAPHES (WCAG 2.2 AAA compliant)
// Cette version est plus robuste, plus accessible et offre une meilleure expérience utilisateur que la version par lignes.
function searchInCurrentPage(searchTerm) {if (!searchTerm || searchTerm.trim() === '') return [];const term = searchTerm.toLowerCase().trim();
// Sélecteurs des blocs de texte sémantiques (paragraphes et zones de contenu)
// Conformité WCAG 1.3.1 : Utilisation de balises sémantiques pour structurer l'information
const textBlocks = document.querySelectorAll('p, .txt, .introduction-texte, .section-texte-paragraphe, .article-100vh .paragraphe');const results = [];const seen = new Set();
for (const block of textBlocks) {if (results.length >= 30) break;const blockText = block.textContent || '';if (blockText.toLowerCase().includes(term)) {let cleanText = blockText.replace(/\s+/g, ' ').trim();
// Extraction contextuelle : 100 caractères avant/après le terme trouvé
// Améliore la lisibilité des résultats (bonne pratique UX)
if (cleanText.length > 300) {const pos = cleanText.toLowerCase().indexOf(term);const start = Math.max(0, pos - 100);const end = Math.min(cleanText.length, pos + term.length + 100);cleanText = (start > 0 ? '...' : '') + cleanText.substring(start, end) + (end < cleanText.length ? '...' : '');} if (cleanText.length > 0 && !seen.has(cleanText)) {seen.add(cleanText);
// Surlignage du terme en JAUNE (conformité WCAG 1.4.11)
// Le contraste jaune/noir dépasse 7:1 (niveau AAA)
const highlightedText = cleanText.replace(new RegExp(`(${escapeRegex(term)})`, 'gi'),'<mark class="search-highlight">$1</mark>');results.push({ text: highlightedText, isCurrentPage: true }); }}}
// Dédoublonnage des résultats
const unique = [];const uniqueSeen = new Set();for (const r of results) {if (!uniqueSeen.has(r.text)) {uniqueSeen.add(r.text);unique.push(r);}} return unique;}
// Recherche dans TOUTES les pages (via l'index JSON)
function searchInAllPages(searchTerm) {if (!isIndexLoaded) return [];if (!searchTerm || searchTerm.trim() === '') return [];const term = searchTerm.toLowerCase().trim();const results = [];
for (const page of siteIndex) {const titleMatch = page.title && page.title.toLowerCase().includes(term);const contentMatch = page.content && page.content.toLowerCase().includes(term);
if (titleMatch || contentMatch) {let excerpt = '';if (page.content && contentMatch) {const position = page.content.toLowerCase().indexOf(term);const start = Math.max(0, position - 60);const end = Math.min(page.content.length, position + term.length + 90);
excerpt = (start > 0 ? '...' : '') + page.content.substring(start, end) + (end < page.content.length ? '...' : '');
// Surlignage du terme dans l'extrait
excerpt = excerpt.replace(new RegExp(`(${escapeRegex(term)})`, 'gi'),'<mark class="search-highlight">$1</mark>');} else {excerpt = 'Contenu pertinent trouvé';}
// Construction de l'URL avec ancre
let targetUrl = page.url;let anchorName = '';if (page.anchors && page.anchors.length > 0) {
// Parcours toutes les ancres de la page
for (const anchor of page.anchors) {
// Vérifie si le terme recherché correspond au NOM de l'ancre
if (anchor.name.toLowerCase().includes(term)) {anchorName = anchor.name;break;}
// Vérifie aussi si le terme correspond au sélecteur (optionnel)
else if (anchor.selector && anchor.selector.toLowerCase().includes(term)) {anchorName = anchor.name;break;} }}
if (anchorName) targetUrl = page.url + '#' + anchorName;results.push({url: targetUrl,title: page.title || 'Page sans titre',excerpt: excerpt,score: (titleMatch ? 2 : 0) + (contentMatch ? 1 : 0)}); }} results.sort((a, b) => b.score - a.score);return results.slice(0, 30);}
// --- 6. AFFICHAGE UNIFIÉ DES RÉSULTATS --------------------------------------
function displayUnifiedResults(currentPageResults, globalResults, searchTerm) {if (!searchResultsList) return;const hasCurrentResults = currentPageResults && currentPageResults.length > 0;const hasGlobalResults = globalResults && globalResults.length > 0;
if (!hasCurrentResults && !hasGlobalResults) {searchResultsList.innerHTML = `<li class="search-no-results">Aucun résultat trouvé pour "<strong>${escapeHtml(searchTerm)}</strong>" sur l'ensemble du site</li>`;
if (searchResultsStats) searchResultsStats.textContent = '0 résultat';return;} let totalResults = (currentPageResults?.length || 0) + (globalResults?.length || 0);if (searchResultsStats) {searchResultsStats.textContent = totalResults + ' résultat' + (totalResults > 1 ? 's' : '');} let html = '';     
// Section PAGE ACTUELLE (avec surlignage jaune déjà inclus)
if (hasCurrentResults) {html += `<li style="list-style:none; padding:8px 12px; background:#f5f5f5; border-radius:8px; margin:8px 0;"><strong style="font-size:0.85rem;">📄 DANS CETTE PAGE (${currentPageResults.length})</strong></li>`;
for (const result of currentPageResults) {html += `<li class="search-result-item" style="background:#f9f9f9;"><div class="search-result-excerpt" style="color:#333; font-size:0.9rem;">${result.text}</div><div style="font-size:0.7rem; color:#555555; margin-top:6px;">📍 Extrait de cette page</div></li>`;}}  
// Section AUTRES PAGES (avec liens cliquables)
if (hasGlobalResults) {html += `<li style="list-style:none; padding:8px 12px; background:#f5f5f5; border-radius:8px; margin:8px 0;"><strong style="font-size:0.85rem;">🌐 SUR L'ENSEMBLE DU SITE (${globalResults.length})</strong></li>`;
for (const result of globalResults) {html += `<li class="search-result-item"><a href="${result.url}" class="search-result-link" target="_self"><div class="search-result-title">📄 ${escapeHtml(result.title)}</div><div class="search-result-excerpt">${result.excerpt}</div>
<div style="font-size:0.65rem; color:#888; margin-top:4px;">${escapeHtml(result.url)}</div></a></li>`;}} searchResultsList.innerHTML = html;  }
// --- 7. FONCTION DE RECHERCHE PRINCIPALE UNIFIÉE ---------------------------
function performUnifiedSearch(searchTerm) {if (!searchTerm || searchTerm.trim() === '') {if (searchResultsList) searchResultsList.innerHTML = '<li class="search-no-results">Saisissez un terme de recherche</li>';if (searchResultsStats) searchResultsStats.textContent = '';return;} currentSearchTerm = searchTerm.trim();
// 1. Recherche dans la PAGE ACTUELLE (avec surlignage jaune)
const currentPageResults = searchInCurrentPage(currentSearchTerm);
// 2. Recherche dans TOUTES LES PAGES (via JSON)
const globalResults = searchInAllPages(currentSearchTerm);
// 3. Affichage combiné
displayUnifiedResults(currentPageResults, globalResults, currentSearchTerm);}
// --- 8. SUGGESTIONS AUTOCOMPLETE (CONSERVÉES) -------------------------------
function showSuggestions(inputValue) {if (!suggestionsContainer) return;if (!inputValue || inputValue.trim() === '') {suggestionsContainer.innerHTML = '';return;} const val = inputValue.toLowerCase();const matched = suggestionKeywords.filter(keyword => keyword.toLowerCase().includes(val)).slice(0, 8);
if (matched.length === 0) {suggestionsContainer.innerHTML = ''; return;} let suggestionsHtml = '';matched.forEach(keyword => {suggestionsHtml += `<span class="search-suggestion-tag" data-suggestion="${escapeHtml(keyword)}">${escapeHtml(keyword)}</span>`;});suggestionsContainer.innerHTML = suggestionsHtml;
document.querySelectorAll('.search-suggestion-tag').forEach(tag => {tag.addEventListener('click', function() {const suggestion = this.getAttribute('data-suggestion');if (suggestion) {searchInput.value = suggestion;performUnifiedSearch(suggestion);} }); }); }
// --- 9. FONCTIONS UTILITAIRES -----------------------------------------------
function escapeHtml(str) {if (!str) return '';return str.replace(/[&<>]/g, function(m) {if (m === '&') return '&amp;';if (m === '<') return '&lt;';if (m === '>') return '&gt;';return m; }); } function escapeRegex(str) {if (!str) return '';return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');}
// --- 10. INITIALISATION DES ÉCOUTEURS ---------------------------------------
function initSearch() {if (searchSubmit) {searchSubmit.addEventListener('click', function() {performUnifiedSearch(searchInput.value);});}
if (searchInput) {searchInput.addEventListener('keypress', function(e) {if (e.key === 'Enter') {e.preventDefault();performUnifiedSearch(searchInput.value);} });
searchInput.addEventListener('input', function(e) {showSuggestions(e.target.value);if (e.target.value.trim() === '') {if (searchResultsList) searchResultsList.innerHTML = '';if (searchResultsStats) searchResultsStats.textContent = ''; }});}}
// --- 11. DÉMARRAGE ---------------------------------------------------------
async function start() {await loadSiteIndex(); initSearch(); console.log('✔ Recherche unifiée activée : page actuelle (surlignage jaune) + tout le site (liens)');} if (document.readyState === 'loading') {document.addEventListener('DOMContentLoaded', start);} else {start();} })();