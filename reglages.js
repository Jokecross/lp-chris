/* ============================================================
   RÉGLAGES — page de vente Chris. Tout ce qui reste à brancher est ici.
   Lu par index.html (la page) et merci.html (la confirmation).
   ============================================================ */

/* Enregistrement des leads : table `leads` de la base du CRM de Chris
   (~/CRM Chris/supabase/INSTALLATION.sql, la même base que le CRM et
   l'espace membre). La clé anon est PUBLIQUE par conception
   (insertion seule, aucune lecture). Jamais la clé service_role ici.
   Vide = le formulaire n'envoie rien et le dit.
   [À FOURNIR : projet Supabase de Chris] */
var SUPABASE_URL      = 'https://awvntyjunjbxfcivqdoq.supabase.co';
var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3dm50eWp1bmpieGZjaXZxZG9xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NzM1MDEsImV4cCI6MjExMzU0OTUwMX0._3K-MwAvKYr-Of3DvuLzhEaX77RjVp6EJvA_x7adIpU';

/* Chaque lead part avec cette source. */
var SOURCE = 'chris';

/* Le nom affiché dans la barre du haut, « Qui est … » et le pied de page.
   `photo` : photo verticale 4:5 (1200 × 1500 max) en WebP ou AVIF.
   [À FOURNIR : photo de Chris] */
var CREATEUR = { nom: 'Chris', photo: '' };

/* La vidéo de vente, 16:9, chargée au clic seulement (vitesse de la page).
   Remplir UN des trois : identifiant YouTube, identifiant Vimeo (chiffres),
   ou chemin d'un MP4. `affiche` : image d'attente 1600 × 900.
   Nouvelle vidéo = nouveau nom de fichier (cache de 7 jours).
   VSL de Chris (vsl.mov, 4K, 1 min) compressée le 22/12 en 1080p. */
var VIDEO = { youtube: '', vimeo: '', fichier: 'videos/vsl-chris-01.mp4', affiche: 'videos/vsl-chris-01.jpg' };

/* Pixel Meta : vide = rien n'est chargé.
   PageView à l'arrivée, Lead à l'envoi du formulaire.
   [À FOURNIR : ID du pixel Meta de Chris] */
var PIXEL_META = '';

/* Pages légales. */
var LIENS = { mentions: 'legal.html#mentions', cgv: 'legal.html#cgv', confidentialite: 'legal.html#confidentialite' };

/* Horaires d'appel des setters, heure de Paris. null = « dans les
   10 minutes » à toute heure. jours : 0 = dimanche … 6 = samedi.
   Ex. { jours: [1,2,3,4,5,6], debut: 9, fin: 21 }
   [À FOURNIR : horaires d'appel] */
var HORAIRES = null;

/* Le CRM, plus tard. Appelée après l'enregistrement du lead dans la table
   `leads`, avec le lead complet. Vide pour l'instant : le jour où on branche
   un CRM, tout se passe ici, sans toucher au reste de la page.
   Doit renvoyer une promesse ; une erreur ici ne bloque jamais l'élève. */
function sendLeadToCrm(lead){
  return Promise.resolve();
}

/* Hors horaires : « On t'appelle dès … » (null si on est dans les horaires). */
function messageHorsHoraires(){
  if (!HORAIRES) return null;
  var parties = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
  var JOURS = { 'dim.': 0, 'lun.': 1, 'mar.': 2, 'mer.': 3, 'jeu.': 4, 'ven.': 5, 'sam.': 6 };
  var jour = 0, heure = 0;
  parties.forEach(function(p){
    if (p.type === 'weekday') jour = JOURS[p.value];
    if (p.type === 'hour') heure = parseInt(p.value, 10);
  });
  if (HORAIRES.jours.indexOf(jour) !== -1 && heure >= HORAIRES.debut && heure < HORAIRES.fin) return null;
  var NOMS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  if (HORAIRES.jours.indexOf(jour) !== -1 && heure < HORAIRES.debut) return 'On t’appelle dès ' + HORAIRES.debut + ' h.';
  for (var i = 1; i <= 7; i++){
    var j = (jour + i) % 7;
    if (HORAIRES.jours.indexOf(j) !== -1) return 'On t’appelle dès ' + (i === 1 ? 'demain' : NOMS[j]) + ', ' + HORAIRES.debut + ' h.';
  }
  return null;
}
