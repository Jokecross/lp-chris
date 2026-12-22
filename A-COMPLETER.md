# À compléter — page Chris

## Contenus (Chris)
- [ ] Photo verticale de Chris (section 7) → `CREATEUR.photo` dans reglages.js
- [ ] Son parcours en 3 phrases, validé par lui (section 7) — aucun gain ni montant
- [x] Vidéo de vente posée le 22/12 (`videos/vsl-chris-01.mp4`, affiche au plan large). Nouvelle version = nouveau nom de fichier.
- [ ] Programme des 7 jours validé (section 4, mention [À VALIDER] à retirer)
- [ ] Ce que fait l'équipe, combien de places, comment se passe la sélection (section 5)
- [ ] La communauté existe-t-elle ? (section 6, [À VALIDER])

## Branchements
- [ ] Projet Supabase de Chris (le même que le CRM et l'espace membre) → passer `~/CRM Chris/supabase/INSTALLATION.sql`, puis URL + clé anon dans reglages.js. Le lead part avec niveau (`situation`), pays et les deux accords, et tombe dans les Leads du jour. Essai sans fausser les chiffres : `?test=1` (le lead arrive avec ref = test).
- [ ] Canal des notifications de nouveau lead (Slack, e-mail ou WhatsApp) — se fait côté Supabase
- [ ] ID du pixel Meta → `PIXEL_META`
- [ ] Horaires d'appel des setters → `HORAIRES`
- [ ] CRM plus tard → `sendLeadToCrm` dans reglages.js

## Légal
- [ ] Société éditrice, contact, directeur de publication (legal.html)
- [ ] CGV et confidentialité relues par un juriste (marchés de prédiction : ANJ, publicité)
- [ ] Durées de conservation (leads, enregistrements d'appels)

## Mise en ligne (pas sans l'accord de Martin)
- [ ] Dépôt Jokecross public + Vercel martinchevalier75 ; `.vercelignore` déjà en place
- [ ] Lead de test `?test=1` + événement Lead vérifié dans le gestionnaire d'événements Meta
