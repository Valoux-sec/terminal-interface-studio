# Galaxy Siege Renewed, divulgation in-app

Google Play impose, pour les applis qui collectent ou partagent des données utilisateur :
**(1)** un écran de divulgation in-app au premier lancement, **(2)** le lien vers la politique
de confidentialité dans l'appli, **(3)** un consentement conforme (CMP, ex. Google UMP)
dans l'EEE, le Royaume-Uni et la Suisse.

## 1. Écran de divulgation (premier lancement)

Texte à afficher dans une boîte de dialogue, avec deux boutons et le lien vers la politique.

**Titre (FR)** : Comment nous traitons vos données
**Titre (EN)** : How we handle your data

**Corps (FR)**
Cette application affiche des annonces publicitaires. Nos partenaires (Google AdMob,
Unity Ads) peuvent collecter votre identifiant publicitaire, votre adresse IP et des
informations sur votre appareil afin d'afficher et de mesurer les annonces.
Aucun compte n'est requis et vos données de jeu restent sur votre appareil.

**Corps (EN)**
This app shows advertising. Our partners (Google AdMob, Unity Ads) may collect your
advertising ID, IP address and device information to serve and measure ads.
No account is required and your game data stays on your device.

**Lien** (ouvre la politique) : Politique de confidentialité / Privacy policy
→ `https://valoux-sec.github.io/terminal-interface-studio/confidentialite.html`

**Boutons** : « J'ai compris » / « Got it » (non refusable : il ne s'agit pas encore du
consentement, juste d'une information) et « Paramètres » (facultatif, ouvre le choix des
annonces).

## 2. Lien dans l'application

Menu **Paramètres** ou **À propos** → deux entrées :

| Entrée | URL |
|---|---|
| Politique de confidentialité / Privacy | `https://valoux-sec.github.io/terminal-interface-studio/confidentialite.html` |
| Suppression des données / Data deletion | `https://valoux-sec.github.io/terminal-interface-studio/suppression-donnees.html` |

## 3. Consentement publicitaire (EEE / UK / Suisse)

Utiliser un CMP certifié, par exemple le SDK **User Messaging Platform (UMP)** de Google,
intégré au SDK AdMob. Appeler `requestConsentInfoUpdate()` avant d'initialiser le SDK
publicitaire, puis afficher le formulaire si le consentement est requis.

Points d'attention :

- ne pas initialiser le SDK ads avant que le consentement soit connu ;
- gérer la « réinitialisation du consentement » si l'utilisateur change d'avis ;
- si l'app venait à cibler les enfants, désactiver la personnalisation
  (`tagForChildDirectedTreatment` / `tagForUnderAgeOfConsent`) et filtrer les annonces.

## 4. Permission manifeste (rappel)

```xml
<uses-permission android:name="com.google.android.gms.permission.AD_ID" />
```

## 5. Emplacement des annonces (règles anti-pub disruptive)

- pas d'interstitiel dans les 3 premières secondes après le lancement ;
- pas d'interstitiel pendant une phase de jeu active (entre les manches uniquement) ;
- pas de bannière recouvrant l'écran de jeu ni les zones de pause ;
- pas de fausse notification, pas de pub plein écran au démarrage abusif.