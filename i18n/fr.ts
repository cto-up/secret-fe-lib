export default {
  title: "Secrets & Intégrations",
  subtitle:
    "Clés d'API et secrets partagés entre modules. Valeurs chiffrées AES-256-GCM au repos; jamais retournées en clair par l'API.",
  createCta: "Créer un secret",
  createTitle: "Nouveau secret",
  createDescription:
    "Le nom identifie le secret dans les templates; le type de connecteur sert à filtrer par consommateur.",
  filterPlaceholder: "Filtrer par type",
  allConnectors: "Tous les connecteurs",
  empty: "Aucun secret pour ce connecteur.",
  created: "Secret créé.",
  createFailed: "Échec de la création.",
  fetchFailed: "Impossible de charger la liste des secrets.",
  revoke: "Révoquer",
  revoked: "Secret révoqué.",
  revokeFailed: "Échec de la révocation.",
  revokeTitle: "Révoquer ce secret ?",
  revokeMessage:
    "« {name} » ne pourra plus être utilisé par les connecteurs. La ligne reste visible comme révoquée.",
  deleted: "Secret supprimé.",
  deleteFailed: "Échec de la suppression.",
  deleteTitle: "Supprimer ce secret ?",
  deleteMessage:
    "« {name} » sera définitivement supprimé. Cette action est irréversible.",
  nameLabel: "Nom technique",
  connectorLabel: "Type de connecteur",
  valueLabel: "Valeur",
  descriptionLabel: "Description",
  descriptionPlaceholder: "Optionnel. Ex. « LRE prod AR24 »",
  columns: {
    name: "Nom",
    connector: "Connecteur",
    description: "Description",
    status: "Statut",
    updated: "Mis à jour",
    actions: "",
  },
  connectors: {
    lre_api: "LRE (lettre recommandée)",
    smtp: "SMTP",
    openai: "OpenAI",
    jira: "Jira",
    notion: "Notion",
    other: "Autre",
  },
  replace: {
    action: "Remplacer la valeur",
    title: "Remplacer la valeur",
    usedBy: "Utilisé par :",
    unused:
      "Aucune connexion ne l'utilise. Un outil d'agent, un workflow ou un fournisseur d'IA peut quand même le chercher par son nom.",
    newValue: "Nouvelle valeur",
    show: "Afficher",
    hide: "Masquer",
    hint: {
      typedWithScheme:
        "Envoyée exactement comme vous la saisissez. Incluez le premier mot, par exemple : {scheme} abc123. La valeur actuelle commence par {scheme}.",
      typedNoScheme:
        "Envoyée exactement comme vous la saisissez. La valeur actuelle n'a pas de premier mot comme Bearer.",
      keyAlone: "Collez la clé seule. Elle est envoyée dans {header}.",
      bearerAdded: "Collez le jeton seul. Nous ajoutons Bearer.",
      basic: "Collez le mot de passe ou le jeton d'API seul.",
      asCurrent: "Saisissez-la comme la valeur actuelle a été écrite.",
      startsWith: "Elle commence par {scheme}.",
    },
    fix: {
      usuallyStarts: "Elle commence en général par {scheme}.",
      weAdd: "Nous ajoutons {scheme} nous-mêmes.",
      keyAlone: "{header} prend en général la clé seule.",
      add: "Ajouter {scheme}",
      remove: "Retirer {scheme}",
    },
    testAndReplace: "Tester et remplacer",
    replace: "Remplacer",
    again: "Réessayer",
    anyway: "Remplacer quand même",
    close: "Fermer",
    untestable:
      "Impossible de la tester ici. Lancez ensuite quelque chose qui l'utilise.",
    refused: "{name} a refusé cette valeur : {reason}",
    stillInUse: "L'ancienne valeur est toujours utilisée.",
    trimmed:
      "Nous avons retiré des espaces ou des retours à la ligne autour de la valeur.",
    done: "Remplacée. Rien d'autre à changer : le nom est le même.",
    accepted: "{name} l'a acceptée.",
    notRights:
      "Ce test vérifie que la clé est acceptée, pas ce qu'elle a le droit de faire.",
    runSomething:
      "Elle n'a pas été testée. Lancez quelque chose qui l'utilise.",
    changed:
      "Ce secret a été remplacé ou révoqué entre-temps. Fermez cette fenêtre et regardez la liste.",
    failed: "Non remplacée. {reason}",
    blocked: {
      oauth:
        "Cette valeur est écrite par une connexion à un compte. Reconnectez-le dans Connexions.",
      owned:
        "Ce secret appartient à une personne ou à une équipe. Elle seule peut le changer, là où elle l'a connecté.",
      elsewhere:
        "Ce secret n'est pas actif dans cette organisation. S'il appartient à une autre, ouvrez Secrets là-bas.",
    },
  },
  picker: {
    loading: "Chargement…",
    createCta: "Créer un nouveau secret",
    cancel: "Annuler",
    save: "Enregistrer le secret",
    nameLabel: "Nom",
    descriptionLabel: "Description (optionnel)",
    docsHint: "Pas encore de clé ?",
    docsLink: "Obtenir votre {label}",
    usedBy: "Utilisé par {count} agent",
    usedByPlural: "Utilisé par {count} agents",
    generateCta: "Générer une valeur aléatoire forte",
    generateHint:
      'Ou cliquez sur "Générer" ci-dessus pour que le serveur produise une valeur cryptographiquement forte.',
    revealTitle: "Secret créé — copiez-le maintenant",
    revealBody:
      "Cette valeur ne s'affiche qu'une seule fois. Après fermeture de ce panneau, elle ne pourra plus être récupérée.",
    revealValueLabel: "Valeur générée",
    revealDismiss: "Je l'ai copiée",
    copy: "Copier dans le presse-papiers",
  },
};
