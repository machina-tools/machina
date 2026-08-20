# Machina — SEO & Marketing Status
> Aggiornato: 2026-08-21 — release TestForge

---

## 1. Presenza web — asset pubblicati

### Sito principale
| Asset | URL | Stato |
|-------|-----|-------|
| Landing page | https://machina.chat | ✅ Live |
| Blog | https://machina.chat/blog/ | ✅ Live |
| Tool: BugCapture (web) | `machina.chat` → sezione tools | ✅ Live |
| Tool: ContextForge (web) | `machina.chat` → sezione tools | ✅ Live |
| Tool: LearnBoard (web) | `machina.chat` → sezione tools | ✅ Live |
| Tool: PromptBoard (web) | `machina.chat` → sezione tools | ✅ Live |
| Tool: TestForge (web) | https://machina.chat/tools/testforge/index.html | ✅ Live |

### Blog posts indicizzabili
| Titolo | URL slug | Data | Tag |
|--------|----------|------|-----|
| How I Built BugCapture | `/blog/posts/how-i-built-bugcapture` | 2026-05-24 | devtools |
| How I Built LearnBoard | `/blog/posts/how-i-built-learnboard` | 2026-05-25 | devtools |
| How I Built PromptBoard | `/blog/posts/how-i-built-promptboard` | 2026-05-26 | devtools |
| How I Built TestForge | `/blog/posts/how-i-built-testforge` | 2026-08-21 | devtools |
| AI Tools in the Browser | `/blog/posts/ai-tools-in-the-browser` | — | devtools |

### Video YouTube
| Tool | Link |
|------|------|
| BugCapture demo | https://youtu.be/Qb9yuSKKojU |
| LearnBoard demo | https://youtu.be/IZajNU90-Fg |
| PromptBoard demo | https://youtu.be/GcjuYV4cH04 |
| TestForge demo | https://youtu.be/LsaWGmWG-_g |

---

## 2. Account social / community creati

| Piattaforma | Account | Email | Stato |
|-------------|---------|-------|-------|
| **Product Hunt** | @alex_wmb1 | alex.wmbi@gmail.com (Google) | ✅ Attivo — post live |
| **LinkedIn** | Machina Tools | contact@machina.chat | ✅ Attivo — 4 post pubblicati |
| **Reddit** | u/machina_tools | contact@machina.chat | ✅ Attivo — post pubblicati |
| **dev.to** | machina_tools | contact@machina.chat | ✅ Attivo — articolo live |
| **Indiehackers** | @machinatools | contact@machina.chat | ⏸ Bloccato (account nuovo) |
| **GitHub** | machina-tools (org) | — | ✅ Repo pubblico |
| **Brevo** | — | contact@machina.chat | ✅ Newsletter integrata sul sito |

---

## 3. Azioni eseguite — Launch Day (2026-06-10)

### Product Hunt
- ✅ Post lanciato: https://www.producthunt.com/posts/machina
- URL prodotto: https://www.producthunt.com/products/machina
- Categoria: Developer Tools

### LinkedIn
- ✅ Profilo creato con foto (logo Machina 192×192)
- ✅ **Post di lancio** pubblicato con preview card PH automatica
  - testo: annuncio generale, 4 tool, link PH
  - hashtag: #buildinpublic #devtools #opensource #ai #producthunt
- ✅ **Post BugCapture** — con link YouTube + blog
  - hashtag: #devtools #opensource #ai #buildinpublic #bugcapture
- ✅ **Post PromptBoard** — con link YouTube + blog
  - hashtag: #devtools #opensource #ai #buildinpublic #promptengineering
- ✅ **Post LearnBoard** — con link YouTube + blog
  - hashtag: #devtools #opensource #ai #buildinpublic #learnboard
- ✅ **15 post liked** (Consiglia) nel feed #devtools #buildinpublic
- ✅ **15 persone seguite** (Prajjwal Nag, Nicolas Degabriel, Mohamed Tawfik, Ujjwal Upadhyay, altri builder AI)
- ❌ Commenti su post altrui bloccati — restrizione account nuovo (server-side 403)
  - **Retry**: dopo ~7 giorni di attività sull'account

### Reddit
- ✅ Post in r/SideProject: https://www.reddit.com/r/SideProject/comments/1u20irj/machina_opensource_ai_dev_tools_bug_capture/
- ⚠️ Possibile filtro spam per account nuovo — monitorare visibilità

### dev.to
- ✅ Articolo pubblicato: https://dev.to/machina_tools/i-built-open-source-ai-dev-tools-to-close-the-gap-between-seeing-a-bug-and-fixing-it-3pc3
- ✅ Onboarding completato (tag, follow, newsletter)
- ✅ Foto profilo caricata (logo Machina)

### Newsletter (Brevo)
- ✅ Form embed integrato sul sito machina.chat
- ✅ Account attivo su contact@machina.chat
- API token: in memory (reference_machina_credentials.md)

---

## 4. Strategia SEO organica — approccio scelto

### Keyword cluster target
Il progetto si posiziona sull'intersezione tra:
- `AI debugging tools` / `AI dev tools`
- `bug capture tool` / `screen recording for developers`
- `AI context window` / `context management for AI`
- `persistent AI memory` / `AI learning board`
- `prompt builder` / `structured AI prompts`

### On-page SEO (blog)
- Blog su sottodominio/sottocartella Astro → buona struttura per indicizzazione
- Ogni post: titolo descrittivo, description nel frontmatter, tag devtools
- Pattern "How I Built X" → cattura traffico da sviluppatori curiosi al processo
- URL slug leggibili e stabili

### Off-page SEO in corso
| Canale | Strategia | Stato |
|--------|-----------|-------|
| LinkedIn | 4 post tool-specifici con link a blog + video | ✅ Fatto |
| dev.to | Articolo tecnico con link a machina.chat | ✅ Fatto |
| Product Hunt | Launch con link al sito | ✅ Fatto |
| Reddit | Post in r/SideProject | ✅ Fatto |
| YouTube | 3 video demo con link in descrizione → sito | ✅ Presenti |
| Indiehackers | Post di lancio | ⏸ Bloccato |
| Hacker News | Post "Show HN" | ⏸ Da fare (account troppo nuovo) |

### Scelte strategiche adottate
1. **Blog-first**: ogni tool ha un articolo tecnico "How I Built X" che racconta il problema, la soluzione e i dettagli implementativi. Formato ottimale per SEO long-tail e credibilità tecnica.
2. **Video come link bait**: i demo YouTube sono embed nel blog e linkati dai post social, aumentando il dwell time.
3. **Hashtag targeting**: #devtools #buildinpublic #opensource — community attive con engagement reale.
4. **Account community separato** (u/machina_tools, @machina_tools) per mantenere presenza nel tempo distinta dall'account personale.
5. **Presenza su dev.to**: dominio ad alta autorità (DA ~90), gli articoli pubblicati lì ricevono indicizzazione rapida e possono superare il blog in alcune SERP nelle prime settimane.

---

## 5. Limitazioni attuali (account nuovi)

| Piattaforma | Limitazione | Quando si sblocca |
|-------------|-------------|-------------------|
| LinkedIn | Commenti su post altrui bloccati server-side | ~7 giorni attività |
| LinkedIn | Company Page non creabile | ~7 giorni (retry: 2026-06-17) |
| LinkedIn | Messaggi diretti a 3°+ non disponibili | Dopo prime connessioni |
| Reddit | Post potenzialmente filtrati da spam | Dopo karma > 10-20 |
| Indiehackers | Account bloccato post-registrazione | Dopo verifica manuale |
| Hacker News | Account troppo nuovo per Show HN | Dopo 2-4 settimane |

---

## 6. Prossimi passi operativi

### Questa settimana (entro 2026-06-17)
- [ ] Monitorare upvote Product Hunt e rispondere ai commenti
- [ ] Verificare visibilità post Reddit (non filtrato da spam?)
- [ ] Sbloccare account Indiehackers e pubblicare post di lancio
- [ ] Retry LinkedIn Company Page (2026-06-17)
- [ ] Commentare post di builder AI su LinkedIn (dopo 7 giorni attività)
- [ ] Pubblicare articolo su dev.to per BugCapture, PromptBoard, LearnBoard (cross-post dal blog)

### Entro fine giugno
- [ ] **Show HN** su Hacker News: "Show HN: Machina — open-source tools that give your AI agent eyes, ears and memory"
- [ ] Cross-postare i 3 articoli "How I Built X" su dev.to (ogni tool ha il suo post)
- [ ] Rispondere a commenti/DM LinkedIn generati dai post di lancio
- [ ] Aggiungere `sitemap.xml` al blog Astro per accelerare indicizzazione Google
- [ ] Verificare Google Search Console — registrare machina.chat
- [ ] Aggiungere `robots.txt` e meta description globale se non presenti

### Mese 2 (luglio)
- [ ] Pubblicare articolo "How I Built ContextForge" sul blog
- [ ] Post LinkedIn dedicato a ContextForge (con video se disponibile)
- [ ] Valutare submit su: Lobste.rs, DEV Hunt, Awesome lists GitHub (awesome-selfhosted, awesome-devtools)
- [ ] Outreach diretto a newsletter tech: TLDR Dev, Console.dev, Bytes.dev
- [ ] Raccogliere primi testimonial/feedback da utenti → usarli come social proof
- [ ] Avviare campagna email Brevo verso iscritti newsletter

### Mese 3+
- [ ] Monitorare SERP per keyword target e ottimizzare post con performance bassa
- [ ] Valutare post su Medium / Substack per distribuzione più ampia
- [ ] Creare presenza su X/Twitter con account @machina_tools (se budget di tempo)
- [ ] Link building: commentare genuinamente su thread GitHub relativi a AI debugging

---

## 7. Analytics — snapshot al 2026-06-10

> Fonte: Umami Cloud (`cloud.umami.is`) — website ID `05f90f24-c05e-44cc-a3db-c4612520ab21`  
> Periodo: ultimi 30 giorni (11 mag – 10 giu 2026)

### machina.chat — metriche aggregate

| Metrica | Valore |
|---------|--------|
| Visitatori unici | **56** |
| Sessioni | **65** |
| Pageviews | **98** |
| Bounce rate | **82%** |
| Durata media sessione | ~60s |

### Pageviews giornalieri (picchi)

| Data | Views | Sessioni | Evento |
|------|-------|----------|--------|
| 28 mag | **30** | 16 | Lancio sito + primi post blog |
| 8 giu | **23** | 5 | — |
| 10 giu | **14** | 8 | Launch Day PH (dati parziali, ore 15) |
| 1 giu | 9 | 7 | — |
| 31 mag | 6 | 6 | — |

### Referrer (top)

| Fonte | Sessioni | Note |
|-------|----------|------|
| google.com | **8** | Indicizzazione iniziata — ottimo segno |
| producthunt.com | **2** | Launch day (conteggio parziale) |

### Geografia (top 10)

| Paese | Visitatori |
|-------|-----------|
| 🇺🇸 Stati Uniti | 20 |
| 🇮🇹 Italia | 15 |
| 🇮🇳 India | 4 |
| 🇨🇦 Canada | 3 |
| 🇵🇱 Polonia | 2 |
| 🇨🇳 Cina | 2 |
| 🇻🇳 Vietnam | 2 |
| 🇫🇷 Francia | 1 |
| 🇩🇪 Germania | 1 |
| 🇸🇬 Singapore | 1 |

### Dispositivi / Browser / OS

| Dispositivo | n | Browser | n | OS | n |
|-------------|---|---------|---|-----|---|
| Laptop | 42 | Chrome | 46 | Linux | 20 |
| Mobile | 12 | Firefox | 6 | Windows 10 | 20 |
| Desktop | 2 | Edge | 2 | Android | 11 |
| — | — | Samsung/iOS | 2 | Mac OS | 4 |

### GitHub repo (`machina-tools/machina`) — ultimi 14 giorni

| Metrica | Valore | Note |
|---------|--------|------|
| Visite al repo | 7 (4 unique) | |
| **Cloni** | **235 totali / 101 unici** | Dato principale — interesse reale |
| Stars | 0 | |
| Forks | 0 | |
| Issues/PR | 0 | |
| Pagine più visitate | `/machina-tools/machina` (4), `/tools/bugcapture` (1), `/tools/promptboard` (1) | |

> I 101 cloni unici senza stars/fork sono quasi certamente bot di scanning (GitHub, Shodan, dependency scanners) + tool come `degit`. Non identificabili singolarmente per policy GitHub.

### dev.to

| Metrica | Valore |
|---------|--------|
| Articolo live | [I Built Open-Source AI Dev Tools…](https://dev.to/machina_tools/i-built-open-source-ai-dev-tools-to-close-the-gap-between-seeing-a-bug-and-fixing-it-3pc3) |
| Pubblicato | 2026-06-10 (oggi) |
| Reactions | 0 (normale a poche ore) |
| Commenti | 0 |

---

## 8. Metriche da monitorare

| Metrica | Dove | Frequenza |
|---------|------|-----------|
| Upvote PH | producthunt.com/posts/machina | Giornaliera (launch week) |
| Traffico sito | Umami Cloud (cloud.umami.is) | Settimanale |
| Iscritti newsletter | Brevo dashboard | Settimanale |
| Impressioni LinkedIn | LinkedIn Analytics | Dopo 7 giorni |
| Views / reactions dev.to | dev.to dashboard | Settimanale |
| Posizione SERP | Google Search Console (da configurare) | Mensile |
| Stars GitHub | github.com/machina-tools/machina | Settimanale |
| Referrer Umami | Sezione Referrers in Umami | Settimanale |

---

## 9. Note e decisioni prese

- **Lingua**: tutto in inglese — blog, UI, post social, commit. Scelta deliberata per massimizzare l'audience globale.
- **Identità account**: usato `contact@machina.chat` per tutti gli account di prodotto. Account PH è personale (@alex_wmb1) per autenticità.
- **LinkedIn personal vs. company**: si opera con un profilo personale "Machina Tools" (non Company Page) per ora — le Company Page hanno meno reach organico sugli account nuovi.
- **dev.to vs Medium**: scelto dev.to per l'audience tecnica nativa e il DA più alto nel segmento developer.
- **Reddit**: r/SideProject scelto su r/programming o r/webdev perché più tollerante ai post di self-promotion se presentati con valore.
