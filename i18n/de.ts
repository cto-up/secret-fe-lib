export default {
  title: "Secrets & Integrationen",
  subtitle:
    "API-Schlüssel und Secrets, die modulübergreifend geteilt werden. Werte im Ruhezustand verschlüsselt (AES-256-GCM); werden von der API niemals im Klartext zurückgegeben.",
  createCta: "Secret erstellen",
  createTitle: "Neues Secret",
  createDescription:
    "Der Name identifiziert das Secret in Vorlagen; der Konnektortyp filtert nach Verbraucher.",
  filterPlaceholder: "Nach Typ filtern",
  allConnectors: "Alle Konnektoren",
  empty: "Noch kein Secret für diesen Konnektor.",
  created: "Secret erstellt.",
  createFailed: "Erstellung fehlgeschlagen.",
  fetchFailed: "Die Secret-Liste konnte nicht geladen werden.",
  revoke: "Widerrufen",
  revoked: "Secret widerrufen.",
  revokeFailed: "Widerruf fehlgeschlagen.",
  revokeTitle: "Dieses Secret widerrufen?",
  revokeMessage:
    '„{name}" kann von Konnektoren nicht mehr verwendet werden. Die Zeile bleibt als widerrufen sichtbar.',
  deleted: "Secret gelöscht.",
  deleteFailed: "Löschen fehlgeschlagen.",
  deleteTitle: "Dieses Secret löschen?",
  deleteMessage:
    '„{name}" wird dauerhaft gelöscht. Dies kann nicht rückgängig gemacht werden.',
  nameLabel: "Technischer Name",
  connectorLabel: "Konnektortyp",
  valueLabel: "Wert",
  descriptionLabel: "Beschreibung",
  descriptionPlaceholder: 'Optional. z. B. „LRE prod AR24"',
  columns: {
    name: "Name",
    connector: "Konnektor",
    description: "Beschreibung",
    status: "Status",
    updated: "Aktualisiert",
    actions: "",
  },
  connectors: {
    lre_api: "LRE (Einschreiben)",
    smtp: "SMTP",
    openai: "OpenAI",
    jira: "Jira",
    notion: "Notion",
    other: "Sonstige",
  },
  replace: {
    action: "Wert ersetzen",
    title: "Wert ersetzen",
    usedBy: "Verwendet von:",
    unused:
      "Keine Verbindung verwendet es. Ein Agenten-Werkzeug, ein Workflow oder ein KI-Anbieter kann es trotzdem über den Namen abrufen.",
    newValue: "Neuer Wert",
    show: "Anzeigen",
    hide: "Verbergen",
    hint: {
      typedWithScheme:
        "Wird genau so gesendet, wie Sie ihn eingeben. Mit dem ersten Wort, zum Beispiel: {scheme} abc123. Der aktuelle Wert beginnt mit {scheme}.",
      typedNoScheme:
        "Wird genau so gesendet, wie Sie ihn eingeben. Der aktuelle Wert hat kein erstes Wort wie Bearer.",
      keyAlone: "Nur den Schlüssel einfügen. Er wird in {header} gesendet.",
      bearerAdded: "Nur das Token einfügen. Bearer fügen wir hinzu.",
      basic: "Nur das Passwort oder API-Token einfügen.",
      asCurrent:
        "Geben Sie ihn so ein, wie der aktuelle Wert geschrieben wurde.",
      startsWith: "Er beginnt mit {scheme}.",
    },
    fix: {
      usuallyStarts: "Normalerweise beginnt er mit {scheme}.",
      weAdd: "{scheme} fügen wir selbst hinzu.",
      keyAlone: "{header} enthält normalerweise nur den Schlüssel.",
      add: "{scheme} hinzufügen",
      remove: "{scheme} entfernen",
    },
    testAndReplace: "Testen und ersetzen",
    replace: "Ersetzen",
    again: "Erneut versuchen",
    anyway: "Trotzdem ersetzen",
    close: "Schließen",
    untestable:
      "Hier lässt er sich nicht testen. Führen Sie danach etwas aus, das ihn verwendet.",
    refused: "{name} hat diesen Wert abgelehnt: {reason}",
    stillInUse: "Der alte Wert wird weiter verwendet.",
    trimmed: "Wir haben Leerzeichen oder Zeilenumbrüche um den Wert entfernt.",
    done: "Ersetzt. Sonst ist nichts zu ändern: Der Name ist derselbe.",
    accepted: "{name} hat ihn akzeptiert.",
    notRights:
      "Geprüft wird, ob der Schlüssel akzeptiert wird, nicht, was er darf.",
    runSomething:
      "Er wurde nicht getestet. Führen Sie etwas aus, das ihn verwendet.",
    changed:
      "Dieses Secret wurde inzwischen ersetzt oder widerrufen. Schließen Sie das Fenster und sehen Sie in die Liste.",
    failed: "Nicht ersetzt. {reason}",
    blocked: {
      oauth:
        "Diesen Wert schreibt eine Anmeldung. Verbinden Sie sie unter Verbindungen neu.",
      owned:
        "Dieses Secret gehört einer Person oder einem Team. Nur sie können es ändern, dort, wo sie es verbunden haben.",
      elsewhere:
        "Dieses Secret ist in dieser Organisation nicht aktiv. Gehört es zu einer anderen, öffnen Sie Secrets dort.",
    },
  },
  picker: {
    loading: "Wird geladen…",
    createCta: "Neues Secret erstellen",
    cancel: "Abbrechen",
    save: "Secret speichern",
    nameLabel: "Name",
    descriptionLabel: "Beschreibung (optional)",
    docsHint: "Benötigen Sie eins?",
    docsLink: "{label} abrufen",
    usedBy: "Von {count} Agenten verwendet",
    usedByPlural: "Von {count} Agenten verwendet",
    generateCta: "Einen starken Zufallswert generieren",
    generateHint:
      'Oder klicken Sie oben auf „Generieren", damit der Server einen kryptografisch starken Zufallswert erzeugt.',
    revealTitle: "Secret erstellt — kopieren Sie es jetzt",
    revealBody:
      "Dieser Wert wird genau einmal angezeigt. Nachdem Sie dieses Panel geschlossen haben, kann er nicht mehr abgerufen werden.",
    revealValueLabel: "Generierter Wert",
    revealDismiss: "Ich habe es kopiert",
    copy: "In die Zwischenablage kopieren",
  },
};
