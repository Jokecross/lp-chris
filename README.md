# Page de vente — Chris, construis ton bot de trading

Un seul objectif : le formulaire (section 9). Un setter rappelle dans les 10 minutes,
puis ouvre l'espace membre. Pas de CRM pour l'instant : les leads vont dans la table
`leads` du projet Supabase de Chris, et `sendLeadToCrm` (reglages.js) attend d'être branchée.

```
index.html       la page (mise en page AVI/Omenya, haut façon Sirius, formulaire en ligne, barre fixe mobile)
page.js          comportement : apparitions, vidéo au clic, suivi des sources, formulaire, envoi du lead
merci.html       confirmation « C'est bon, on t'appelle. » (message hors horaires)
legal.html       mentions, CGV, confidentialité, risques (trame à faire relire)
reglages.js      tout ce qui reste à brancher (Supabase, pixel, vidéo, photo, horaires, CRM)
chris.css        charte reprise d'AVI aux couleurs de Chris ; Geist / Inter / Geist Mono + Anton pour le grand titre
version-1/       la première version du 27/11 (hors site)
videos/          la VSL (vsl-chris-01.mp4, 1080p, 9 Mo) et son affiche
                 (la base des leads est celle du CRM : ~/CRM Chris/supabase/INSTALLATION.sql)
fonts/           polices en local (OFL)
img/partage.png  image Open Graph 1200 × 630
captures/        captures 1440 et 390 (hors site)
```

En local : `python3 -m http.server 8241 --bind 127.0.0.1`, puis http://127.0.0.1:8241.
Liens courts `/nom` seulement sur Vercel (en local : `?ref=nom`). `?test=1` marque le lead « test ».

Règles de la page (brief du 27/11/2026) : aucun nom de plateforme, aucune cote, aucun
gain, aucune promesse ; « offerte » toujours avec le logiciel IA partenaire payant ;
mention de risque sous le formulaire et en pied de page.
