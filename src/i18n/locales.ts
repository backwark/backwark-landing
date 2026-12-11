export type LocaleId = "en" | "es" | "fr" | "it" | "pt";

export const SUPPORTED_LOCALES: LocaleId[] = ["en", "es", "fr", "it", "pt"];

export const LOCALE_LABELS: Record<LocaleId, { flag: string; nativeName: string }> = {
  en: { flag: "🇬🇧", nativeName: "English" },
  es: { flag: "🇪🇸", nativeName: "Español" },
  fr: { flag: "🇫🇷", nativeName: "Français" },
  it: { flag: "🇮🇹", nativeName: "Italiano" },
  pt: { flag: "🇵🇹", nativeName: "Português" },
};

export type MessageKey =
  | "skipLink"
  | "brand.homeAria"
  | "nav.restore"
  | "nav.protect"
  | "nav.openApp"
  | "lang.switcherLabel"
  | "hero.h1"
  | "hero.lead"
  | "hero.cta.openApp"
  | "hero.cta.seeRestore"
  | "footer.tagline"
  | "cookie.title"
  | "cookie.desc"
  | "cookie.decline"
  | "cookie.accept"
  | "meta.title"
  | "meta.description";

export const messages: Record<LocaleId, Record<MessageKey, string>> = {
  en: {
    skipLink: "Skip to content",
    "brand.homeAria": "Backwark home",
    "nav.restore": "Restore",
    "nav.protect": "Protect",
    "nav.openApp": "Open app",
    "lang.switcherLabel": "Language",
    "hero.h1": "Restore any message from any moment.",
    "hero.lead":
      "Granular email backup for Stalwart and IMAP — pick a point in time, then restore a message, a folder, or a whole mailbox.",
    "hero.cta.openApp": "Open app",
    "hero.cta.seeRestore": "See how restore works",
    "footer.tagline": "Granular email backup and point-in-time restore.",
    "cookie.title": "Cookie preferences",
    "cookie.desc":
      "We use optional analytics cookies to understand how Backwark is used. You can accept analytics or continue without them. See our privacy information for more detail.",
    "cookie.decline": "Decline",
    "cookie.accept": "Accept",
    "meta.title": "Backwark — Granular email backup and point-in-time restore",
    "meta.description":
      "Back up Stalwart and IMAP mail servers and restore a message, a folder or a whole mailbox from any point in time.",
  },
  es: {
    skipLink: "Saltar al contenido",
    "brand.homeAria": "Inicio de Backwark",
    "nav.restore": "Restaurar",
    "nav.protect": "Proteger",
    "nav.openApp": "Abrir la app",
    "lang.switcherLabel": "Idioma",
    "hero.h1": "Restaura cualquier mensaje de cualquier momento.",
    "hero.lead":
      "Copia de seguridad granular del correo para Stalwart e IMAP: elige un punto en el tiempo y restaura un mensaje, una carpeta o todo el buzón.",
    "hero.cta.openApp": "Abrir la app",
    "hero.cta.seeRestore": "Ver cómo funciona la restauración",
    "footer.tagline": "Copia de seguridad granular del correo y restauración en un punto del tiempo.",
    "cookie.title": "Preferencias de cookies",
    "cookie.desc":
      "Usamos cookies analíticas opcionales para entender cómo se utiliza Backwark. Puedes aceptarlas o continuar sin ellas. Consulta nuestra información de privacidad para más detalles.",
    "cookie.decline": "Rechazar",
    "cookie.accept": "Aceptar",
    "meta.title": "Backwark — Copia de seguridad granular y restauración en un punto del tiempo",
    "meta.description":
      "Haz copia de seguridad de servidores Stalwart e IMAP y restaura un mensaje, una carpeta o un buzón completo desde cualquier momento.",
  },
  fr: {
    skipLink: "Aller au contenu",
    "brand.homeAria": "Accueil Backwark",
    "nav.restore": "Restaurer",
    "nav.protect": "Protéger",
    "nav.openApp": "Ouvrir l’app",
    "lang.switcherLabel": "Langue",
    "hero.h1": "Restaurez n’importe quel message, à n’importe quel instant.",
    "hero.lead":
      "Sauvegarde e-mail granulaire pour Stalwart et IMAP — choisissez un instant, puis restaurez un message, un dossier ou une boîte entière.",
    "hero.cta.openApp": "Ouvrir l’app",
    "hero.cta.seeRestore": "Voir comment fonctionne la restauration",
    "footer.tagline": "Sauvegarde e-mail granulaire et restauration à un instant donné.",
    "cookie.title": "Préférences cookies",
    "cookie.desc":
      "Nous utilisons des cookies analytiques optionnels pour comprendre l’usage de Backwark. Vous pouvez les accepter ou continuer sans. Consultez nos informations de confidentialité pour en savoir plus.",
    "cookie.decline": "Refuser",
    "cookie.accept": "Accepter",
    "meta.title": "Backwark — Sauvegarde granulaire et restauration à un instant donné",
    "meta.description":
      "Sauvegardez des serveurs Stalwart et IMAP et restaurez un message, un dossier ou une boîte entière depuis n’importe quel instant.",
  },
  it: {
    skipLink: "Vai al contenuto",
    "brand.homeAria": "Home Backwark",
    "nav.restore": "Ripristina",
    "nav.protect": "Proteggi",
    "nav.openApp": "Apri l’app",
    "lang.switcherLabel": "Lingua",
    "hero.h1": "Ripristina qualsiasi messaggio da qualsiasi momento.",
    "hero.lead":
      "Backup e-mail granulare per Stalwart e IMAP — scegli un punto nel tempo, poi ripristina un messaggio, una cartella o un’intera casella.",
    "hero.cta.openApp": "Apri l’app",
    "hero.cta.seeRestore": "Scopri come funziona il ripristino",
    "footer.tagline": "Backup e-mail granulare e ripristino a un punto nel tempo.",
    "cookie.title": "Preferenze cookie",
    "cookie.desc":
      "Usiamo cookie analitici opzionali per capire come viene usato Backwark. Puoi accettarli o continuare senza. Consulta le nostre informazioni sulla privacy per i dettagli.",
    "cookie.decline": "Rifiuta",
    "cookie.accept": "Accetta",
    "meta.title": "Backwark — Backup granulare e ripristino a un punto nel tempo",
    "meta.description":
      "Esegui il backup di server Stalwart e IMAP e ripristina un messaggio, una cartella o un’intera casella da qualsiasi momento.",
  },
  pt: {
    skipLink: "Saltar para o conteúdo",
    "brand.homeAria": "Início Backwark",
    "nav.restore": "Restaurar",
    "nav.protect": "Proteger",
    "nav.openApp": "Abrir a app",
    "lang.switcherLabel": "Idioma",
    "hero.h1": "Restaure qualquer mensagem de qualquer momento.",
    "hero.lead":
      "Cópia de segurança granular de e-mail para Stalwart e IMAP — escolha um ponto no tempo e restaure uma mensagem, uma pasta ou a caixa inteira.",
    "hero.cta.openApp": "Abrir a app",
    "hero.cta.seeRestore": "Ver como funciona a restauração",
    "footer.tagline": "Cópia de segurança granular de e-mail e restauração num ponto no tempo.",
    "cookie.title": "Preferências de cookies",
    "cookie.desc":
      "Usamos cookies analíticos opcionais para perceber como o Backwark é utilizado. Pode aceitar ou continuar sem eles. Consulte a nossa informação de privacidade para mais detalhes.",
    "cookie.decline": "Recusar",
    "cookie.accept": "Aceitar",
    "meta.title": "Backwark — Cópia de segurança granular e restauração num ponto no tempo",
    "meta.description":
      "Faça cópia de segurança de servidores Stalwart e IMAP e restaure uma mensagem, uma pasta ou a caixa inteira a partir de qualquer momento.",
  },
};