# Numora — Deploy Runbook

**Status at handover (2026-12-01):** the site is complete, tested and
committed locally (`main`, commit `cb2add0`). It is **not live yet** —
pushing needs a GitHub repository, and this machine has no GitHub API
credentials (the `gh` CLI is not signed in, and the Vercel connector on
this machine reports `not_connected`). Per-repo SSH deploy keys only work
for repositories that already exist, so the one manual step below is
creating the empty repo. Everything after that is scripted here.

## One-time setup (≈5 minutes)

1. **Create the GitHub repo** (signed in as sajidhussain-cm):
   github.com/new → name `numora`, **Public**, do NOT add a README
   (this repo already has history).

2. **Add the deploy key** (repo → Settings → Deploy keys → Add deploy key,
   tick "Allow write access"):
   ```
   ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIBCmOLdeVyadd+ai2kOd3qJ5MvRUHI/ea1qiNgSVIeJh numora deploy
   ```
   (Private half: `~/.ssh/id_ed25519_numora` on this machine.)

3. **Push** (from this machine — direct SSH to GitHub is blocked here, so
   the push goes through the ssh.github.com:443 tunnel helper already used
   by the other projects):
   ```bash
   cd ~/workspace/numora
   git remote add origin ssh://git@ssh.github.com:443/sajidhussain-cm/numora.git
   GIT_SSH_COMMAND='ssh -i ~/.ssh/id_ed25519_numora -o IdentitiesOnly=yes -o ProxyCommand="python3 /home/hatch/workspace/4b-traders/ssh_proxy.py %h %p"' \
     git push -u origin main
   ```

4. **Import to Vercel**: vercel.com/new → import `sajidhussain-cm/numora` →
   project name `numora` (this is what makes the launch address
   **https://numora.vercel.app**) → framework preset Next.js (auto) →
   Deploy. No build settings need changing; `npm run build` is the default.

5. **Set the admin password** (Vercel → project → Settings → Environment
   Variables, Production): `ADMIN_PASSWORD` = a strong password of your
   choosing, then redeploy once. Until this is set, the panel at
   `/admin` uses the local default documented in BUILD-REPORT.md —
   set the variable before sharing the admin address anywhere.

## After it is live — verification checklist

- [ ] `https://numora.vercel.app/` returns 200; hero demo computes.
- [ ] `/sitemap.xml` lists 31 URLs on the live domain.
- [ ] `/admin` redirects to `/admin/login`; sign in works with the
      `ADMIN_PASSWORD` value.
- [ ] Toggle a calculator off in the panel → its page 404s and leaves the
      sitemap; toggle back on.
- [ ] Favicon: `/favicon.ico` and the browser tab show the amber N.

## Making admin settings permanent (known limitation)

Settings live in `data/settings.json`. On Vercel the filesystem is
ephemeral, so panel edits survive until the next redeploy and are then
reset to the defaults in `lib/settings.js`. Two clean fixes, either is a
small job:
- **Vercel KV / Upstash Redis**: store the same JSON document under one
  key; `lib/settings.js` already isolates all reads/writes behind
  `getSettings()`/`saveSettings()`, so only that file changes.
- Or commit edited defaults into `lib/settings.js` before each deploy
  (zero infrastructure; panel becomes a local staging tool).

## Growth steps once live (in order)

1. Custom domain (owner's call) + update `SITE_URL` in `lib/site.js`
   (one line) and redeploy.
2. Google Search Console: verify the domain, submit `/sitemap.xml`.
3. Google Analytics: add the measurement ID next to the AdSense slot in
   `app/layout.js` (same conditional pattern).
4. AdSense: apply with the live domain once it has a few weeks of
   indexed pages and real traffic; on approval, paste the publisher ID
   into Admin → Site settings → Advertising (the ad script then loads
   automatically) and add the `ads.txt` line AdSense provides as
   `public/ads.txt`.
5. Content growth that pays: add calculators by demand — each one is an
   entry in `lib/calculators.js` (with a full guide; the test suite
   refuses thin entries) plus a component in `components/calcs/`.
