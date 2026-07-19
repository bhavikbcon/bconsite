# Deploying BCON to Cloudflare Workers (custom domain `bcon.co.in`)

The site is served as **static assets on a Cloudflare Worker** (config in
[`wrangler.jsonc`](./wrangler.jsonc)). No server code — Cloudflare serves the
files in `bcon-site/` directly from its edge.

**Chosen path:** move `bcon.co.in`'s DNS to Cloudflare. GoDaddy stays your
**registrar** (you still own & renew the domain there); only the *nameservers*
change. Cloudflare auto-imports your existing GoDaddy DNS records (email/MX,
subdomains) so nothing breaks.

---

## Prerequisites (automatable — done from this machine)

- Node.js + npm (installed via winget)
- Wrangler CLI — run via `npx wrangler ...` (no global install needed)
- A Cloudflare account (free) — sign in during `wrangler login`

## Steps

### 1. Authenticate Wrangler with your Cloudflare account
```sh
npx wrangler login
```
Opens a browser; approve the access request. (You must be signed into / create
your Cloudflare account — an account action only you can do.)

### 2. First deploy (gets a live workers.dev URL)
```sh
npx wrangler deploy
```
This publishes to `https://bconsite.<your-subdomain>.workers.dev` — verify the
site loads there before wiring up the custom domain.

### 3. Add `bcon.co.in` to Cloudflare (creates the DNS zone) — **you, in dashboard**
1. Cloudflare dashboard → **Add a site** → enter `bcon.co.in` → pick the **Free** plan.
2. Cloudflare scans and imports your current GoDaddy DNS records. **Review them** —
   make sure email (MX), `www`, and any other records came across.
3. Cloudflare shows **2 nameservers** like `xxx.ns.cloudflare.com` /
   `yyy.ns.cloudflare.com`. Copy both.

### 4. Change nameservers at GoDaddy — **you, in GoDaddy**
1. GoDaddy → **My Products** → `bcon.co.in` → **DNS** → **Nameservers** → **Change**.
2. Choose **"I'll use my own nameservers"** and paste the two Cloudflare
   nameservers (remove GoDaddy's).
3. Save. Propagation is usually minutes to a few hours (up to 24–48h worst case).
   Cloudflare emails you when the zone is **Active**.

### 5. Attach the custom domain to the Worker
Once the zone is **Active** in Cloudflare, uncomment the `routes` block in
[`wrangler.jsonc`](./wrangler.jsonc):
```jsonc
"routes": [
  { "pattern": "bcon.co.in", "custom_domain": true },
  { "pattern": "www.bcon.co.in", "custom_domain": true }
]
```
then redeploy:
```sh
npx wrangler deploy
```
Cloudflare provisions the SSL cert and points `bcon.co.in` + `www` at the Worker.
(Alternatively, do this in the dashboard: **Workers & Pages → bconsite → Settings
→ Domains & Routes → Add → Custom domain**.)

### 6. Verify
- https://bcon.co.in and https://www.bcon.co.in load the site over HTTPS.
- The Three.js hero renders; no console errors.

---

## Redeploying after site edits
```sh
npx wrangler deploy
```

## Notes
- The apex (`bcon.co.in`) works because Cloudflare hosts the zone and does CNAME
  flattening at the apex — this is why GoDaddy nameservers can't do it directly.
- Keep `bcon-site/` as the single source of truth; `wrangler.jsonc` points at it.
