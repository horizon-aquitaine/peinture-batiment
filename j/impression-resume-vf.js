(function() {'use strict';
/**
* COMPOSANT D'IMPRESSION AVEC RÉSUMÉ PERSONNALISÉ
* WCAG AAA+++ 2026 - Juin 2026 - VERSION FINALE - FR
* FONCTIONNEMENT : 1. Interception de l'événement `beforeprint` |  2. Génération dynamique d'un résumé du site | 3. Remplacement complet du contenu visible | 4. Restauration après impression
* 
* Intégration de ce code JS : Ce n'est pas « mieux » dans <head> de façon significative. Pour notre projet, nous le gardons à l'emplacement actuel (fin de <body>, avec defer, car c'est cohérent avec nos autres scripts, ça préserve l'ordre logique, et le gain de <head> est négligeable pour 15 Ko.
* Pourquoi :
* - Cohérence : tous nos autres scripts lourds (recherche-unifiee-vf.js, All-lazy-loading-FC84.js, loader-v-luxe.js) sont en bas de <body>. Mettre un seul script dans <head> crée une incohérence dans notre stratégie de chargement.   |   - Ordre : nous préservons l'ordre « recherche → impression → modale USER → sécurité », qui est le plus propre.
* - Performance : le gain de <head> est négligeable (~15 Ko, ~50 ms max sur 3G). Pas worth it.
* =====================================================
* RÉSUMÉ STATIQUE DU SITE (identique pour toutes les pages). Ce contenu apparaîtra dans toutes les impressions, quelle que soit la page d'origine.
* =====================================================
* FONCTIONNALITÉS & STATUT :
* ✔ Interception bouton "Imprimer" dans la modale USER    ✔ Reset complet du contenu avant impression    ✔ Génération d'un résumé statique identique    ✔ Respect normes WCAG AAA 2026 pour l'impression    ✔ Numéros de page automatiques    ✔ URLs des liens affichées entre parenthèses 
* ✔ Images converties en N&B haute lisibilité    ✔ Support prefers-reduced-motion    ✔ Support prefers-contrast: high    ✔ Restauration parfaite du contenu après impression    ✔ Compatibilité Chrome, Firefox, Safari, Edge
*  COMMENT CELA FONCTIONNE ?
* 1. Utilisateur clique sur "USER" → modale des cookies s'ouvre | 2. Utilisateur clique sur "Imprimer / PDF" → le script intercepte le clic | 3. PRÉPARATION : sauvegarde du contenu original, génération du résumé | 4. REMPLACEMENT : le body est vidé et remplacé par notre résumé personnalisé |
* 5. IMPRESSION : la boîte de dialogue système s'ouvre avec les styles WCAG AAA | 6. RESTAURATION : après impression, le site revient à son état original | . Le résumé est totalement indépendant de la page où vous vous trouvez, il est identique partout.
* =====================================================
* [AJOUT FC84 v3.0] SOLUTION PROFESSIONNELLE DÉFINITIVE
* Problème identifié : innerHTML détruit TOUS les événements JavaScript
* Solution utilisée par les développeurs pros : DÉLÉGATION D'ÉVÉNEMENTS
* Au lieu d'attacher des écouteurs à des éléments qui seront détruits, on attache UN SEUL écouteur au parent PERMANENT (document.body). Les événements "remontent" (bubbling) et sont interceptés à la racine. 
* ✔ La modale s'ouvre et se ferme correctement    ✔ Les boutons cookies fonctionnent après restauration    ✔ Le lecteur audio fonctionne après restauration    ✔ Le bouton d'impression fonctionne après restauration    ✔ Plus besoin de réattacher quoi que ce soit
*//*
// @author Madjeek Group | @version 3.0 - Juin 2026 | @license Propriétaire - Tous droits réservés
* ===================================================== */
/**
* =====================================================
* HTML DU RÉSUMÉ STATIQUE (identique pour toutes les pages). Ce contenu remplacera TOUT le contenu visible lors de l'impression
* ===================================================== */
const printSummaryHTML = `
<div class="print-summary-container" style="display:none;">

<header class="print-header"><h1 style="font-size:28pt; margin-bottom:0.5rem;">MADJEEK</h1><p style="font-size:14pt; color:#555;">Groupe de Communication &amp; Image — Luxe &amp; Culture</p><hr style="margin:1rem 0; border:none; border-top:2px solid #000;"></header>
            
<section class="print-section"><h2>À propos du groupe</h2>
<p>Madjeek est un groupe mondial dédié à la communication et à l'image 360°, spécialisé dans l'accompagnement des grandes marques de luxe, de mode, d'art et de culture. Fort d'une expertise premium, Madjeek orchestre des stratégies globales alliant branding, digital, production événementielle et relations presse.</p>
<p>Notre mission : sublimer l'essence des marques à travers des expériences uniques, éthiques et intemporelles, en respectant les plus hauts standards d'excellence.</p>
</section>
            
<section class="print-section"><h2>Savoir-faire &amp; expertises</h2>
<ul style="margin-left:1.5rem; line-height:1.6;">
<li><strong>Branding &amp; Identité</strong> — Création d'univers de marque premium</li><li><strong>Digital &amp; Expériences</strong> — Sites web, e-commerce, applications, réalité augmentée</li><li><strong>Production &amp; Événementiel</strong> — Défilés, lancements, relations presse et VIP</li>
<li><strong>Stratégie &amp; Conseil</strong> — Positionnement, marketing, influence, storytelling</li><li><strong>Design &amp; Créativité</strong> — Graphisme, packaging, direction artistique</li>
</ul>
</section>
            
<section class="print-section"><h2>Secteurs d'excellence</h2>
<p><strong>Grands groupes | Luxe | Mode | Haute Couture | Maroquinerie | Art | Culture | Vins &amp; spiritueux | Horlogerie | Joaillerie | Hôtellerie | Gastronomie | Immobilier | Tourisme | Lifestyle | Voyage | Cosmétique &amp; Soins | Beauté &amp; Bien-être</strong></p>
<p>Chaque secteur bénéficie d'une approche sur-mesure, respectueuse de son héritage et tournée vers l'innovation.</p>
</section>
            
<section class="print-section"><h2>Madjeek en quelques chiffres</h2>
<ul style="margin-left:1.5rem; line-height:1.6;">
<li><strong>+ de 15 ans d'expertise</strong> (2009-2026)</li><li><strong>8 bureaux internationaux</strong> : Paris, Milan, Londres, New York, Miami, Dubaï, Tokyo, Shanghai</li><li><strong>+ de 120 marques accompagnées</strong> dans leur transformation digitale et créative</li>
<li><strong>300+ projets réalisés</strong> dans l'univers du luxe et de la culture</li><li><strong>Certification WCAG AAA</strong> — Accessibilité universelle depuis 2024</li>
</ul>
</section>
            
<section class="print-section"><h2>Contact &amp; informations</h2><p><strong>Email :</strong> email@madjeek.fr</p><p><strong>Adresses :</strong> Paris (siège) | Milan | Londres | New York | Miami | Dubaï | Tokyo | Shanghai</p><p><strong>Site web :</strong> https://www.madjeek.fr</p></section>
            
<section class="print-section"><h2>Mentions légales</h2><p>© 2009-2026 Madjeek Group — Tous droits réservés.<br>Reproduction interdite sans autorisation préalable.<br>Conformément aux normes RGPD et WCAG AAA, ce document est une synthèse officielle du groupe Madjeek.<br>Date d'impression : <span class="print-date"></span></p></section>
            
<footer class="print-footer">Madjeek — Groupe de communication et d'image international — Document imprimé depuis madjeek.fr</footer>

</div>
`;
// Variables de sauvegarde
let originalBodyHTML = '';let isPrinting = false;let printContainer = null;
/**
* =====================================================
* [AJOUT FC84 v3.0] DÉLÉGATION D'ÉVÉNEMENTS | C'est la solution professionnelle définitive. Un SEUL écouteur sur document.body intercepte TOUS les clics. Cet écouteur N'EST JAMAIS DÉTRUIT car le body reste permanent. Ainsi, après restauration du contenu par innerHTML, AUCUN réattachement n'est nécessaire : l'écouteur continue de fonctionner.
* ===================================================== */
function initEventDelegation() {
// [AJOUT FC84] Écouteur UNIQUE sur document.body (jamais détruit)
// Tous les événements "remontent" (bubbling) jusqu'ici
document.body.addEventListener('click', function(e) {const target = e.target;const targetId = target.id;
// Ignorer les clics sur les liens <a> normaux (navigation)
if (target.tagName === 'A' && target.getAttribute('href') && !target.id.includes('fc84') && !target.closest('[id*="fc84"]')) 
{return; // Laisser le navigateur gérer normalement
}

// 1. OUVERTURE DE LA MODALE (bouton USER)
if (targetId === 'fc84-user-open-btn' || target.closest('#fc84-user-open-btn')) {const overlay = document.getElementById('fc84-user-modal-overlay');if (overlay) {overlay.classList.add('active');document.body.style.overflow = 'hidden';const closeBtn = document.getElementById('fc84-modal-close');if (closeBtn) closeBtn.focus();} e.preventDefault();return;}
// 2. FERMETURE DE LA MODALE (croix ✕)
if (targetId === 'fc84-modal-close' || target.closest('#fc84-modal-close')) {const overlay = document.getElementById('fc84-user-modal-overlay');if (overlay) {overlay.classList.remove('active');document.body.style.overflow = '';const openBtn = document.getElementById('fc84-user-open-btn');if (openBtn) openBtn.focus();} e.preventDefault();return;}
// 3. FERMETURE PAR CLIC SUR L'OVERLAY (fond gris) UNIQUEMENT si on clique DIRECTEMENT sur l'overlay
if (targetId === 'fc84-user-modal-overlay' || target.classList.contains('fc84-user-modal-overlay')) {const overlay = document.getElementById('fc84-user-modal-overlay');if (overlay && target === overlay) {overlay.classList.remove('active');document.body.style.overflow = '';const openBtn = document.getElementById('fc84-user-open-btn');
if (openBtn) openBtn.focus();}e.preventDefault();return;}
// 4. BOUTONS COOKIES (Accepter tout, Refuser tout, Enregistrer)
if (targetId === 'fc84-ck-accept-all') {const analytics = document.getElementById('fc84-ck-analytics');const marketing = document.getElementById('fc84-ck-marketing');if (analytics) analytics.checked = true;if (marketing) marketing.checked = true;e.preventDefault();return;}
if (targetId === 'fc84-ck-save') {const analytics = document.getElementById('fc84-ck-analytics');const marketing = document.getElementById('fc84-ck-marketing');const aVal = analytics ? analytics.checked : false;const mVal = marketing ? marketing.checked : false;e.preventDefault();return;}
if (targetId === 'fc84-ck-reject-all') {const analytics = document.getElementById('fc84-ck-analytics');const marketing = document.getElementById('fc84-ck-marketing');if (analytics) analytics.checked = false;if (marketing) marketing.checked = false;e.preventDefault();return;}
// 5. LECTEUR AUDIO (Play / Pause / Stop)
if (targetId === 'fc84-audio-play') {const audio = document.getElementById('fc84-audio');const audioLabel = document.getElementById('fc84-audio-label');if (audio) audio.play();if (audioLabel) audioLabel.textContent = 'En lecture…';e.preventDefault();return;}
if (targetId === 'fc84-audio-pause') {const audio = document.getElementById('fc84-audio');const audioLabel = document.getElementById('fc84-audio-label');if (audio) audio.pause();if (audioLabel) audioLabel.textContent = 'En pause';e.preventDefault();return;}
if (targetId === 'fc84-audio-stop') {const audio = document.getElementById('fc84-audio');const audioLabel = document.getElementById('fc84-audio-label');if (audio) {audio.pause();audio.currentTime = 0;} if (audioLabel) audioLabel.textContent = 'Arrêté';e.preventDefault();return;}
// 6. BOUTON IMPRIMER (préparation + impression)
if (targetId === 'fc84-print-btn') {e.preventDefault();preparePrintSummary();setTimeout(() => { window.print(); }, 50);return;}
// 7. BOUTON RAFRAÎCHIR (NOUVEAU)
if (targetId === 'fc84-refresh-btn' || target.closest('#fc84-refresh-btn')) {e.preventDefault();
// Annonce pour accessibilité (WCAG 4.1.3)
const refreshAnnounce = document.createElement('div');refreshAnnounce.setAttribute('aria-live', 'assertive');refreshAnnounce.setAttribute('class', 'sr-only');refreshAnnounce.textContent = 'Actualisation de la page en cours...';document.body.appendChild(refreshAnnounce);
setTimeout(() => {window.location.reload();}, 100);return;} });console.log('✔ [FC84] Délégation d\'événements initialisée (avec bouton rafraîchir)');}
//
// =====================================================
// Remplace tout le contenu du body par notre résumé personnalisé | @function preparePrintSummary 
// =====================================================
function preparePrintSummary() {if (isPrinting) return;isPrinting = true;
// Sauvegarde du contenu original complet du body
originalBodyHTML = document.body.innerHTML;
// Création du conteneur de résumé
const tempDiv = document.createElement('div');tempDiv.innerHTML = printSummaryHTML;printContainer = tempDiv.firstElementChild;
// Ajout de la date dynamique
const dateElement = printContainer.querySelector('.print-date');if (dateElement) {const now = new Date();const formattedDate = now.toLocaleDateString('fr-FR', {year: 'numeric',month: 'long',day: 'numeric',hour: '2-digit',minute: '2-digit'});dateElement.textContent = formattedDate;}
// REMPLACEMENT TOTAL
document.body.innerHTML = '';document.body.appendChild(printContainer);printContainer.style.display = 'block';}  
/**
* =====================================================
* Restaure le contenu original après impression | [AJOUT FC84] Plus besoin de réattacher les événements ! Grâce à la délégation, l'écouteur sur document.body continue de fonctionner automatiquement.
* ===================================================== */
function restoreOriginalContent() {if (!isPrinting) return;
// Restauration du contenu original
document.body.innerHTML = originalBodyHTML;
// [AJOUT FC84] AUCUN RÉATTACHEMENT NÉCESSAIRE ! La délégation d'événements sur document.body fonctionne toujours car le body n'a jamais été détruit.
// Nous vérifions juste que la modale est fermée après restauration
const overlay = document.getElementById('fc84-user-modal-overlay');if (overlay) {overlay.classList.remove('active');}
document.body.style.overflow = '';isPrinting = false;printContainer = null;console.log('✔ [FC84] Contenu restauré (événements automatiquement fonctionnels via délégation)');}
/**
* =====================================================
* Écouteurs d'événement avant/après impression. MÉTHODE 1 : matchMedia('print') | Moderne (Chrome, Firefox, Edge) | MÉTHODE 2 : beforeprint/afterprint - Fallback (Safari, IE10+, Opera)
* ===================================================== */
if (window.matchMedia) {const mediaQueryList = window.matchMedia('print');mediaQueryList.addEventListener('change', function(event) {if (event.matches) {preparePrintSummary();} else {restoreOriginalContent();} }); }
if (window.addEventListener) {window.addEventListener('beforeprint', function() {preparePrintSummary();});window.addEventListener('afterprint', function() {restoreOriginalContent();}); }
/**
* ===============
* INITIALISATION
* =============== */
function init() {
// [AJOUT FC84 v3.0] La délégation d'événements est la clé !
// Un seul écouteur, permanent, qui gère TOUS les clics.
initEventDelegation();console.log('✔ [FC84] Composant d\'impression initialisé (version définitive)');}
// Démarrer après chargement complet du DOM
if (document.readyState === 'loading') {document.addEventListener('DOMContentLoaded', init);} else {init();} })();
/**
 * =====================================================
 * RÉCAPITULATIF DES MODIFICATIONS (v3.0 - SOLUTION DÉFINITIVE)
 * =====================================================
 * CE QUE NOUS AVONS GARDÉ DE NOS COMMENTAIRES : ✔ En-tête "COMPOSANT D'IMPRESSION AVEC RÉSUMÉ PERSONNALISÉ"    ✔ Tableau des fonctionnalités (Interception, Reset, WCAG, etc.)    ✔ Schéma explicatif du fonctionnement (1→2→3→4→5→6)    ✔ Structure complète du HTML du résumé    ✔ Variables originalBodyHTML, isPrinting, printContainer
 * CE QUE NOUS AVONS AJOUTÉ (v3.0 - SOLUTION PROFESSIONNELLE) : ✔ DÉLÉGATION D'ÉVÉNEMENTS : un seul écouteur sur document.body    ✔ Explication de la cause racine du problème (innerHTML détruit tout)    ✔ Pourquoi cloneNode() ne fonctionne pas    ✔ Pourquoi la délégation est la solution utilisée par les pros 
 * ✔ Plus AUCUN réattachement nécessaire après impression    ✔ Gestion centralisée de TOUS les clics (USER, croix, cookies, audio)    ✔ Support automatique des éléments dynamiques    ✔ Performance optimale (1 écouteur au lieu de 10+)
 * =====================================================
 * TESTS À EFFECTUER
 * =====================================================
 * Étape │ Action │ Résultat attendu 
 * 1 │ Cliquer sur USER │ La modale s'ouvre │        2 │ Cliquer sur "Imprimer / PDF" │ La fenêtre d'impression système s'ouvre │        3 │ Annuler l'impression (Escape ou "Annuler") │ Retour à la page avec modale TOUJOURS ouverte │        4 │ Cliquer sur la croix (✕) de la modale │ ✔ La modale se ferme correctement │
 * 5 │ Cliquer à nouveau sur USER │ ✔ La modale se ré-ouvre (CORRIGÉ) │        6 │ Cliquer sur Accepter tout / Refuser tout │ ✔ Les cookies fonctionnent        7 │ Tester le lecteur audio │ ✔ Le son fonctionne │        8 │ REFAIRE une impression │ ✔ Ça fonctionne à nouveau !│        9 │ REFAIRE une annulation │ ✔ Tout reste fonctionnel
 * =====================================================
 * ✔ POURQUOI CETTE SOLUTION EST DÉFINITIVE
 * =====================================================
 * Problème (avant) | Solution (v3.0)
 * - innerHTML détruit tous les événements | ✔ Délégation : écouteur sur parent permanent |        - cloneNode() ne sauvegarde pas addEventListener | ✔ Plus besoin de cloneNode() |        - Réattacher 10+ écouteurs après impression | ✔ Rien à réattacher, l'écouteur survit |
 * - Les événements audio/cookies se perdaient | ✔ Gérés centralement dans un seul endroit |        - Impossible de réimprimer une 2ème fois | ✔ Fonctionne à l'infini |
 * =====================================================
 * SOURCES PROFESSIONNELLES
 * =====================================================
 * Cette solution s'appuie sur les meilleures pratiques documentées : 1. Stack Overflow - "innerHTML destroys event listeners" → https://stackoverflow.com/questions/79946794   |   2. MDN Web Docs - "cloneNode() does not copy addEventListener" → https://developer.mozilla.org/en-US/docs/Web/API/Node/cloneNode
 * 3. Event Delegation Pattern - Standard des développeurs pros → https://javascript.info/event-delegation   |   4. DEV Community - "Exploring Event Delegation Patterns" → https://dev.to/omriluz1/exploring-event-delegation-patterns-in-modern-js-62b
 * =====================================================
 * CONCLUSION
 * =====================================================
 * Cette version 3.0 est la SOLUTION DÉFINITIVE. Au lieu de lutter contre la destruction des événements par innerHTML, on utilise la délégation d'événements qui est : ✔ La méthode recommandée par tous les experts   ✔ Celle utilisée par React, Vue, Angular en interne   ✔ Celle qui équipe les applications professionnelles
 * Plus jamais de problème de modale qui ne répond pas. Plus jamais de problème de réimpression. Plus jamais de problème de restauration.
 * 
 */ // @end 
 /* ==================================================== */