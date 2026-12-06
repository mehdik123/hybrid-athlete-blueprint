/**
 * French translations, keyed identically to `translations.ts`.
 *
 * Kept in its own file so French can be reviewed and extended without touching
 * the English/Darija source. `scripts/checkTranslations.ts` fails if a key here
 * is missing or unknown, so this stays in sync with the English keys.
 */
export const frenchTranslations: Record<string, string> = {
    // Welcome Portal
    'welcome.title': 'Bienvenue',
    'welcome.subtitle':
        'Un corps plus esthétique, plus de force et une meilleure endurance. Un programme hybride sur 8 semaines.',
    'welcome.training': 'Entraînement',
    'welcome.training.description':
        'Entraîne-toi comme un athlète hybride. Esthétique, force et endurance dans un seul plan.',
    'welcome.nutrition': 'Nutrition',
    'welcome.nutrition.description':
        'Calcule tes macros, planifie tes repas et découvre des alternatives saines adaptées à tes objectifs.',
    'welcome.startWorkout': 'Commencer la séance',
    'welcome.openKitchen': 'Ouvrir la cuisine',
    'welcome.eyebrow': 'Programme 8 semaines',
    'welcome.tagline':
        'Esthétique, force et endurance dans un seul plan. Tes charges s’ajustent chaque semaine selon ce que tu enregistres.',
    'welcome.stat.program': 'Esthétique',
    'welcome.stat.sessions': 'Force',
    'welcome.stat.focus': 'Endurance',
    'welcome.join.subtitle': "Commence tes 8 semaines aujourd'hui",
    'welcome.login.subtitle': 'Tu as déjà un compte ?',
    'welcome.trust': 'Coaché par El Mehdi Kamal',
    'home.greet.morning': 'Bonjour, {name}',
    'home.greet.afternoon': 'Bon après-midi, {name}',
    'home.greet.evening': 'Bonsoir, {name}',
    'home.ready': "Prêt à t'entraîner",
    'home.thisWeek': 'Cette semaine',
    'home.openWorkouts': 'Voir les séances',
    'home.upNext': 'À suivre',
    'home.day': 'Jour',
    'home.exercises': 'exercices',
    'home.sets': 'séries',
    'home.more': 'de plus',
    'home.startWorkout': 'Démarrer la séance',
    'home.program': 'Programme',
    'home.weekOf': 'Semaine {week} sur {total}',
    'home.setsThisWeek': '{done} sur {total} séries cette semaine',
    'home.yourWorkouts': 'Tes séances',
    'home.phase': 'Phase',
    'week.now': 'Actuel',
    'login.eyebrow': 'Bon retour',
    'login.lead': "Reprends tes 8 semaines là où tu t'étais arrêté.",
    'login.forgot': 'Mot de passe oublié ?',
    'login.error': 'E-mail ou mot de passe incorrect.',
    'login.emailRequired': 'Entre ton e-mail pour réinitialiser le mot de passe.',
    'login.resetSent': 'Vérifie ton e-mail pour le lien de réinitialisation.',
    'login.newHere': 'Nouveau ici ?',
    'welcome.choosePath.line1': 'Prêt à',
    'welcome.choosePath.line2': "t'entraîner",

    // Signup
    'signup.error.fillAll': 'Remplis tous les champs.',
    'signup.error.passwordLength': 'Le mot de passe doit contenir au moins 6 caractères.',
    'signup.error.passwordMatch': 'Les mots de passe ne correspondent pas.',
    'signup.title': 'Crée ton programme',
    'signup.description':
        'Saisis tes informations pour démarrer ton programme personnalisé de 8 semaines',
    'signup.fullName': 'Nom complet',
    'signup.email': 'Adresse e-mail',
    'signup.emailNote': "Ton e-mail servira d'identifiant",
    'signup.password': 'Mot de passe',
    'signup.confirmPassword': 'Confirme le mot de passe',
    'signup.passwordPlaceholder': '6 caractères minimum',
    'signup.createAccount': 'Créer mon programme',
    'signup.howItWorks': 'Comment ça marche ?',
    'signup.days.label': "Combien de jours par semaine veux-tu t'entraîner ?",
    'signup.days.perWeek': 'jours/semaine',
    'signup.days.comingSoon': 'Bientôt disponible',
    'signup.days.note':
        'Important : ce choix est définitif et ne pourra pas être modifié. Ton programme est construit autour des jours que tu choisis.',
    'signup.days.required': "Choisis combien de jours par semaine tu veux t'entraîner.",

    // How it works
    'howItWorks.title': 'Comment fonctionne « Obtenir ma copie »',
    'howItWorks.step1.title': 'Étape 1 : crée ton compte',
    'howItWorks.step1.description':
        'Saisis ton nom, ton e-mail et choisis un mot de passe sécurisé.',
    'howItWorks.step2.title': 'Étape 2 : connexion',
    'howItWorks.step2.description':
        'Utilise ton e-mail et le mot de passe que tu as créé pour te connecter à ton compte.',
    'howItWorks.step2.description_simplified':
        'Utilise ton e-mail et le mot de passe que tu as créé pour te connecter à ton compte.',
    'howItWorks.step3.title': 'Étape 3 : suis ta progression',
    'howItWorks.step3.description':
        'Enregistre tes séances, suis tes charges et observe ta progression sur 8 semaines. La progression est sauvegardée sur cet appareil.',
    'howItWorks.important':
        'Important : ceci crée une copie personnelle du programme rien que pour toi. Ta progression est privée et enregistrée sur ton compte.',
    'howItWorks.gotIt': 'Compris !',

    // Workout coach
    'coach.title': 'Comment progresser',
    'coach.subtitle': '3 étapes. 30 secondes pour comprendre.',
    'coach.step1.title': 'Choisis une séance',
    'coach.step1.desc': 'Appuie sur une carte de jour (ex. Upper Body 1) pour l\u2019ouvrir.',
    'coach.step2.title': 'Enregistre chaque série',
    'coach.step2.desc': 'Saisis reps et charge pour chaque série, puis appuie sur Enregistrer.',
    'coach.step3.title': 'Débloque la semaine suivante',
    'coach.step3.desc':
        'Termine tous les jours de la semaine 1 avec toutes les séries enregistrées. La semaine 2 s\u2019ouvre automatiquement.',
    'coach.tip': 'Astuce : l\u2019anneau en haut montre combien de séries tu as enregistrées cette semaine.',
    'coach.start': 'Commencer',

    'feed.setsProgress': '{done}/{total} séries enregistrées cette semaine',
    'feed.nextUp': 'Prochaine séance : {workout}',
    'feed.howProgress': 'Comment progresser',
    'feed.week6Banner':
        'La semaine 5 est ta décharge. Récupère bien, puis viennent les semaines de force.',
    'toast.firstSet': 'Première série enregistrée. Continue.',
    'toast.dayComplete': 'Séance du jour terminée. Beau travail.',
    'toast.emptySave': 'Saisis les reps et la charge réelles avant d\u2019enregistrer.',

    'milestone.badge': 'Jalon débloqué',
    'milestone.progress': 'Collection',
    'milestone.continue': 'Continuer',
    'milestone.first_set.title': 'Première série',
    'milestone.first_set.body': 'Tu as commencé le suivi. Chaque série prépare la semaine suivante.',
    'milestone.first_day.title': 'Séance terminée',
    'milestone.first_day.body': 'Journée complète. Finis la semaine pour débloquer la suite.',
    'milestone.week2.title': 'Semaine 2 débloquée',
    'milestone.week2.body': 'Premier microcycle terminé. Nouveaux objectifs prêts.',
    'milestone.three_days.title': 'Trois jours complétés',
    'milestone.three_days.body': 'Tu as validé trois jours différents. La régularité s\u2019installe.',
    'milestone.week4.title': 'Semaine 4 débloquée',
    'milestone.week4.body': 'Le bloc hypertrophie avance. Continue d\u2019enregistrer chaque série.',
    'milestone.deload.title': 'Semaine de décharge',
    'milestone.deload.body': 'Mi parcours. Récupère bien et reste précis.',
    'milestone.strength.title': 'Phase force',
    'milestone.strength.body': 'Moins de reps. Plus d\u2019intention. Fais confiance au plan.',
    'milestone.peak.title': 'Phase de pic',
    'milestone.peak.body': 'Fenêtre d\u2019intensité max. Atteins tes cibles proprement.',
    'milestone.retest.title': 'Semaine de retest',
    'milestone.retest.body': 'Mesure les lifts clés et vois le chemin parcouru.',
    'milestone.complete.title': 'Programme terminé',
    'milestone.complete.body': 'Huit semaines terminées. Habitude et chiffres sont là.',
    'milestone.feedLabel': 'Jalons',

    // Signup result
    'signup.success.title': 'Compte créé !',
    'signup.success.message':
        'Ton compte a bien été créé. Connecte-toi avec ton e-mail et ton mot de passe.',
    'signup.success.button': 'Aller à la connexion',
    'signup.error.alreadyRegistered':
        'Cet e-mail est déjà enregistré. Redirection vers la connexion…',
    'signup.timeoutRedirect':
        'Le serveur prend un moment. Ton compte a probablement été créé ! Redirection vers la connexion…',

    // Credentials
    'credentials.welcome': 'Bienvenue',
    'credentials.actionRequired': 'Action requise :',
    'credentials.instruction':
        'Copie tes identifiants ci-dessous. Tu devras les saisir manuellement sur l\u2019écran suivant pour accéder à ton programme.',
    'credentials.copyPasswordInstruction':
        'Copie ton mot de passe ci-dessous. Tu devras retenir ton e-mail et saisir ce mot de passe pour accéder à ton programme.',
    'credentials.personalLink': 'TON LIEN PERSONNEL',
    'credentials.email': 'E-MAIL',
    'credentials.password': 'MOT DE PASSE',
    'credentials.warning': 'Important :',
    'credentials.warningText':
        'Fais une capture de cette page ! Clique sur ton lien personnel et utilise ces identifiants pour te connecter.',
    'credentials.goToLogin': 'Aller à la page de connexion',

    // Common
    'common.backToHome': "Retour à l'accueil",
    'common.logout': 'Déconnexion',
    'common.login': 'Connexion',
    'common.createAccount': 'Créer un compte',
    'common.alreadyHaveAccount': 'Tu as déjà un compte ?',
    'common.gotIt': 'Compris',

    // Workout
    'workout.title': 'Ton split personnalisé',
    'workout.selectWorkout': 'Choisis une séance pour voir les exercices',
    'workout.logWeights': 'Choisis une séance pour enregistrer tes charges',
    'workout.week': 'Semaine',
    'workout.done': 'Fait',
    'workout.openToFinish': 'Ouvre pour finir',
    'workout.start': 'Démarrer',
    'workout.review': 'Revoir',

    // Nutrition
    'nutrition.backToPortal': 'Retour au portail',
    'nutrition.badgePlans': 'Plans nutrition',
    'nutrition.selectTarget':
        'Choisis ton objectif calorique pour débloquer ton plan de repas personnalisé.',
    'nutrition.kcalPerDay': 'kcal/jour',
    'nutrition.viewBlueprint': 'Voir le plan',
    'nutrition.designedFor': 'Conçu pour la performance de l\u2019athlète hybride',
    'nutrition.plan.2000.title': 'Perte de gras agressive',
    'nutrition.plan.2000.desc': 'Déficit maximal pour des résultats rapides',
    'nutrition.plan.2500.title': 'Déficit modéré',
    'nutrition.plan.2500.desc': 'Perte de gras durable / maintien',
    'nutrition.plan.3000.title': 'Maintien / prise de masse sèche',
    'nutrition.plan.3000.desc': 'Maintenir ou développer du muscle sec',
    'nutrition.plan.3500.title': 'Prise de masse sèche',
    'nutrition.plan.3500.desc': 'Croissance musculaire optimale pour les gabarits plus lourds',
    'nutrition.meals3': '3 repas',
    'nutrition.meals3snack1': '3 repas + 1 collation',
    'nutrition.meals4snack1': '4 repas + 1 collation',
    'nutrition.planDesc.2000': 'Perte de gras agressive avec 3 repas riches en nutriments',
    'nutrition.planDesc.2500': 'Déficit modéré ou maintien avec 3 repas + collation',
    'nutrition.planDesc.3000': 'Maintien ou prise de masse sèche avec 3 repas + collation',
    'nutrition.planDesc.3500':
        'Prise de masse sèche pour gabarits plus lourds avec 4 repas + collation',
    'nutrition.backToPlans': 'Retour aux plans',
    'nutrition.dailyProtocol': 'Protocole quotidien',
    'nutrition.kcal': 'kcal',
    'nutrition.hideMacros': 'Masquer les macros',
    'nutrition.showMacros': 'Afficher les macros',
    'nutrition.shop': 'Courses',
    'nutrition.pdf': 'PDF',
    'nutrition.totalCalories': 'Calories totales',
    'nutrition.protein': 'Protéines',
    'nutrition.carbs': 'Glucides',
    'nutrition.fats': 'Lipides',
    'nutrition.toast.generatingPdf': 'Génération du PDF…',
    'nutrition.toast.generatingPdfDesc': 'Préparation d\u2019une mise en page haute qualité avec images…',
    'nutrition.toast.pdfSuccess': 'PDF téléchargé avec succès !',
    'nutrition.toast.pdfSuccessDesc':
        'Ton plan de repas a été enregistré dans ton dossier de téléchargements.',
    'nutrition.toast.pdfError': "Échec de l'export PDF",
    'nutrition.toast.pdfErrorDesc':
        'Réessaie ou contacte le support si le problème persiste.',
    'nutrition.toast.swapSuccess': 'Repas remplacé avec succès !',
    'nutrition.toast.swapSuccessDesc': 'Remplacé par {name}',
    'nutrition.mealType.breakfast': 'Petit-déjeuner',
    'nutrition.mealType.lunch': 'Déjeuner',
    'nutrition.mealType.dinner': 'Dîner',
    'nutrition.mealType.snack': 'Collation',
    'nutrition.kcalShort': 'Kcal',
    'nutrition.proShort': 'Prot',
    'nutrition.carbShort': 'Gluc',
    'nutrition.fatShort': 'Lip',
    'nutrition.fibShort': 'Fibr',
    'nutrition.hideDetails': 'Masquer les détails',
    'nutrition.viewRecipe': 'Voir la recette',
    'nutrition.ingredients': 'Ingrédients',
    'nutrition.instructions': 'Préparation',
    'nutrition.swapMeal': 'Changer de repas',
    'nutrition.swapReplace': 'Remplacer',
    'nutrition.swapWithAlt': 'par une alternative similaire',
    'nutrition.noAlternatives':
        'Aucune alternative disponible pour ce type de repas pour le moment.',
    'nutrition.cal': 'cal',
    'nutrition.proteinLower': 'protéines',
    'nutrition.carbsLower': 'glucides',
    'nutrition.fatsLower': 'lipides',
    'nutrition.cancel': 'Annuler',
    'nutrition.fiber.poor': 'Faible',
    'nutrition.fiber.moderate': 'Modéré',
    'nutrition.fiber.good': 'Bon',
    'nutrition.fiber.excessive': 'Excessif',
    'nutrition.fiberIntake': 'Apport en fibres',
    'nutrition.fiberTarget': 'Objectif : 35-50 g par jour',
    'nutrition.currentStatus': 'Statut actuel :',
    'nutrition.smartShoppingList': 'Liste de courses intelligente',
    'nutrition.cat.produce': 'Fruits & légumes',
    'nutrition.cat.meatDairy': 'Viandes & produits laitiers',
    'nutrition.cat.pantry': 'Épicerie',
    'nutrition.cat.other': 'Autre',
    'nutrition.copyList': 'Copier la liste',
    'nutrition.close': 'Fermer',
    'nutrition.copiedClipboard': 'Copié dans le presse-papiers !',

    // Coaching info
    'workout.rpe.title': 'RPE (intensité)',
    'workout.rpe.description':
        'RPE 10 : effort maximal. RPE 8 : tu pourrais faire 2 reps de plus. RPE 7 : exigeant mais fluide.',
    'workout.progressive_overload.title': 'Surcharge progressive',
    'workout.progressive_overload.description':
        'Aligne d’abord toutes les séries. Puis +2 reps (8→10→12). À 12, retour à 8 et ajoute le saut. Barres : total sur la barre, donc +10 kg = +5 kg de chaque côté. Haltères : un côté.',
    'workout.rest.description': 'Repose-toi entre les séries pour récupérer ton énergie.',

    // Phases
    'phase.anatomical': 'Adaptation anatomique',
    'phase.hypertrophy': 'Hypertrophie',
    'phase.deload': 'Décharge',
    'phase.strength': 'Force',
    'phase.peak': 'Pic',
    'phase.retest': 'Retest',

    // Weeks
    'week.label': 'Semaine',
    'week.locked.title': 'Semaine verrouillée',
    'week.locked.message':
        'Termine toutes les séances de ta semaine en cours et enregistre toutes les séries. La semaine suivante s\u2019ouvre automatiquement.',
    'week.active': 'En cours',
    'week.completed': 'Terminée',
    'week.lockedNotice':
        'Enregistre chaque série de ta semaine en cours. Quand la semaine est terminée, la suivante se débloque automatiquement.',

    // Logging
    'log.target': 'Objectif de cette semaine',
    'log.lastWeek': 'Semaine dernière',
    'log.reps': 'Reps',
    'log.weight': 'Charge',
    'log.optional': 'facultatif',
    'log.rest': 'Repos',
    'log.restBetween': 'Repos',
    'log.to': 'à',
    'log.set': 'Série',
    'log.confirmDay': 'Marquer le jour comme fait',
    'log.confirmDayHint':
        'Tu as suivi les cibles telles quelles ? Confirme le jour en un tap — pas besoin d’éditer chaque série.',
    'log.dayConfirmed': 'Cette séance est enregistrée pour la semaine.',
    'log.save': 'Enregistrer',
    'log.saving': 'Enregistrement…',
    'log.saved': 'Enregistré',
    'log.update': 'Mettre à jour',
    'log.done': 'Fait',
    'log.weightHint.barTotal': 'Saisis le poids total sur la barre (les deux côtés).',
    'log.weightHint.barTotalJump':
        'Saisis le poids total sur la barre (les deux côtés). Prochain saut : +{jump} kg, soit +{side} kg de chaque côté.',
    'log.weightHint.dumbbellEach': 'Saisis le poids d’un haltère (un côté).',
    'log.weightHint.bodyweight': '0 kg = poids du corps. Ajoute des kg seulement avec charge additionnelle.',
    'log.noData': 'Saisis des reps ou une charge avant d\u2019enregistrer.',
    'log.noReps': 'Saisis des reps avant d\u2019enregistrer.',
    'log.syncFailed':
        'Impossible de charger les séries enregistrées. Tu peux quand même enregistrer cette séance. Vérifie ta connexion ou lance la configuration de la base dans Supabase.',
    'log.retrySync': 'Réessayer',

    // Progress
    'progress.weekLabel': 'Progression de la semaine',
    'progress.setsLogged': '{done} séries sur {total} enregistrées',

    // Unlock
    'unlock.title': 'Semaine terminée',
    'unlock.unlocked': 'Débloquée',
    'unlock.finalLabel': 'Terminé',
    'unlock.message': 'Semaine suivante débloquée. De nouveaux objectifs sont prêts.',
    'unlock.weekReady':
        'Tes charges et reps ont été mises à jour. La semaine {week} est prête.',
    'unlock.whatChanged': 'Ce qui change cette semaine',
    'unlock.point1': 'Objectifs recalculés à partir des séries enregistrées',
    'unlock.point2': 'Séries alignées : +2 reps (8→10→12), puis retour à 8 avec un saut de charge',
    'unlock.point3': 'Enregistre chaque série cette semaine pour débloquer la suivante',
    'unlock.finalTitle': 'Programme terminé',
    'unlock.finalMessage':
        'Tu as terminé les 8 semaines. Reteste quand tu es prêt pour le prochain bloc.',
    'unlock.continue': 'Continuer',

    // Baseline
    'baseline.title': 'Définis ta référence',
    'baseline.subtitle':
        'Saisis ta charge de travail actuelle sur les mouvements clés. On construit tes 8 semaines à partir de là.',
    'baseline.weight': 'Charge de travail (kg)',
    'baseline.reps': 'Reps',
    'baseline.submit': 'Commencer la semaine 1',
    'baseline.saving': 'Configuration…',

    // Retest
    'retest.title': 'Retest semaine 12',
    'retest.subtitle': 'Refais les tests sur tes mouvements clés et vois le chemin parcouru.',
    'retest.open': 'Retest & comparaison',
    'retest.compare': 'Ta progression',
    'retest.baseline': 'Semaine 1',
    'retest.now': 'Maintenant',
    'retest.gained': 'Gain',
    'retest.save': 'Enregistrer le retest',

    // App shell
    'app.accessLocked': 'Accès verrouillé',
    'app.authRequired': 'Authentification requise pour accéder au programme',
    'app.enableAccess': 'Activer l\u2019accès',
    'app.hello': 'Salut,',
    'app.athlete': 'Athlète',
    'app.activeSystem': 'Système actif',
    'app.systemSpec': 'Spécifications du système',

    // Program intro
    'intro.backToPortal': 'Retour au portail',
    'intro.eyebrow': 'Programme athlète hybride',
    'intro.headline.line1': 'Programme',
    'intro.headline.accent': 'Hybride',
    'intro.headline.line2': '8 semaines',
    'intro.tagline':
        'Un entraînement simple et progressif pour mieux paraître, gagner en force et tenir plus longtemps. Fait pour les athlètes hybrides.',
    'intro.spec.splitDays': 'Split {days} jours',
    'intro.spec.split.title': 'Ton split',
    'intro.spec.split.sub': 'Fréquence optimisée',
    'intro.spec.progression.title': 'Progression',
    'intro.spec.progression.sub': 'Surcharge scientifique',
    'intro.spec.support.title': 'Support complet',
    'intro.spec.support.sub': 'Vidéos de démonstration',
    'intro.inside.title': "L'expérience athlète",
    'intro.inside.microcycles': 'Microcycles avancés sur 8 semaines',
    'intro.inside.tracking': 'Suivi et enregistrement des charges',
    'intro.inside.videos': 'Vidéos de démonstration des exercices',
    'intro.inside.records': 'Tableau de bord des records',
    'intro.inside.mobile': "Conçu d'abord pour mobile",
    'intro.inside.fatigue': 'Gestion progressive de la fatigue',
    'intro.accessProgram': 'Accéder au programme',

    // Bottom navigation
    'nav.home': 'Accueil',
    'nav.train': 'Séance',
    'nav.diet': 'Nutrition',
    'nav.logout': 'Déconnexion',
};
