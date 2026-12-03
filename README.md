# Don Transportation Mail

Don-branded KhulaMail for The Don Transportation Services (Pty) Ltd.

## Deploy with Dokploy

1. Use `KhulaNode/KhulaMail`, branch `don-transport`, and `docker-compose.dokploy.yml`. Route HTTPS to `frontend:80`.
2. Set `APP_URL`, `SESSION_SECRET`, `DB_PASSWORD`, and `ENCRYPTION_KEY` in Dokploy. See [.env.dokploy.example](.env.dokploy.example).
3. Open the deployed site and register the first user; that user becomes admin. The local test account is not included.
4. Add your Foundermail IMAP/SMTP account in **Settings → Accounts**. Configure account-management email in **Settings → Admin → System Email**. Mailbox credentials are entered in the app, not through Compose variables.

See [Dokploy setup](DOKPLOY.md) for details.
