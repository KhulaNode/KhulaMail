# Don Transportation Mail web edition

The `don-transport` branch is the Don Transportation Services web edition of KhulaMail. It uses the existing Don logo from the transportation website and a compact gold emblem on white for sidebar, favicon, notifications, and home-screen icons. The white backing keeps the black T legible against dark UI surfaces. Its palette follows the website's black, gold, and warm white direction. The default light GTD theme remains the initial screen; dark and light presets carry matching Don colors.

Customer-facing copy, system emails, authenticator issuer names, and the default system sender name use **Don Transportation Mail**. A sender name explicitly configured in Settings → Admin → System Email takes precedence.

Before sending account-management email, set the confirmed public `APP_URL` and configure the actual SMTP host, credentials, and authorized sender address in Settings → Admin → System Email. User mailboxes still need their own IMAP and SMTP connections. No mail domain or provider is assumed by this branch.

The About screen points to the Don branch source. Existing backup format markers, encryption checks, local storage keys, API identifiers, and SSO group values remain compatible with the base app. Native desktop and Android package identifiers remain upstream values; this edition targets the web app.

For local verification, run `npm run build` and `npm test` in `frontend`. Backend tests require dependencies and permission to bind local HTTP test servers.
