# The Startup Lens — Test & Seed Data Reference

This file lists all realistic test records seeded into Supabase Postgres by [`backend/src/db/seed/seedDatabase.ts`](backend/src/db/seed/seedDatabase.ts).

To re-run the seed safely anytime (idempotent):

```powershell
cd D:\The-Startup-Lens\backend
npm run db:seed
```

---

## 1. Test Login Accounts

All seeded accounts share the password: **`Password123!`**

| Role | Name | Email | Builder Username |
| :--- | :--- | :--- | :--- |
| `admin` | Dennis Opoku Asiedu | `dennis@thestartuplens.com` | — |
| `builder` | Kwame Mensah | `kwame@kudopos.test` | `kwame-mensah` |
| `builder` | Aminata Diallo | `aminata@terangaledger.test` | `aminata-diallo` |
| `builder` | Tunde Adebayo | `tunde@omnihealth.test` | `tunde-adebayo` |

---

## 2. Seeded Builders (`builders`)

| Username | Name | Role | Location | Startup | Stage | Looking For | Skills |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `kwame-mensah` | Kwame Mensah | Founder & CTO | Accra, Ghana | KudoPOS | `MVP` | `Beta Testers`, `Feedback`, `Early Users` | IoT Hardware, Embedded Systems, Fintech |
| `aminata-diallo` | Aminata Diallo | Co-Founder & CEO | Dakar, Senegal | Teranga Ledger | `Launched` | `Early Users`, `Feedback`, `Design Partner` | Machine Learning, Fintech, Risk Analysis |
| `tunde-adebayo` | Tunde Adebayo | Lead AI Engineer | Lagos, Nigeria | OmniHealth AI | `MVP` | `Co-founder`, `Beta Testers`, `Technical Collaborator` | AI / ML, Mobile Apps, HealthTech |

- Test routes: `/builders`, `/builders/kwame-mensah`, `/builders/aminata-diallo`, `/builders/tunde-adebayo`

---

## 3. Seeded Startups (`startups`, status: `published`)

| Name | Slug | Category | Stage | Location | Metrics | Cheers | Needs Right Now |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| **KudoPOS** | `kudopos` | `Fintech` | `MVP` | Accra, Ghana | `180 traders`, `+24% MoM` | 42 | Beta Testers, Pilot Markets in Kumasi |
| **Teranga Ledger** | `teranga-ledger` | `Fintech` | `Launched` | Dakar, Senegal | `1,240 shops`, `$4,800` MRR | 68 | Design Partner, Microfinance Pilots |
| **OmniHealth AI** | `omnihealth-ai` | `Health` | `MVP` | Lagos, Nigeria | `14 clinics`, `3 pilots active` | 51 | Clinical Advisors, Co-founder (Operations) |

- Test routes: `/startups`, `/startups/kudopos`, `/startups/teranga-ledger`, `/startups/omnihealth-ai`

---

## 4. Seeded Journey Entries / Build Logs (`journey_entries`)

| Builder | Startup | Type | Date | Title |
| :--- | :--- | :--- | :--- | :--- |
| `kwame-mensah` | `kudopos` | `milestone` | `2026-10-12` | First 20 Makola market stalls onboarded |
| `kwame-mensah` | `kudopos` | `update` | `2026-11-03` | Switched Bluetooth stack for faster receipt sync |
| `aminata-diallo` | `teranga-ledger` | `launch` | `2026-09-20` | Launched SMS fallback sync across Saint-Louis |
| `tunde-adebayo` | `omnihealth-ai` | `milestone` | `2026-11-18` | Quantized triage model runs under 600ms offline |

---

## 5. Seeded Stories (`stories`, `published: true`)

| Slug | Category | Read Time | YouTube Video ID | Featured |
| :--- | :--- | :---: | :--- | :---: |
| `before-the-valuation-why-african-builders-refused-early-seed-checks` | `founder` | 7 min | `JApPpRit2PE` | Yes |
| `from-accra-to-kigali-solar-hardware-underground` | `ecosystem` | 8 min | `wPO70MD4w0M` | No |
| `offline-web-protocol-senegal-micro-lenders` | `startup` | 5 min | — | No |
| `customer-acquisition-realities-west-african-retail` | `insight` | 6 min | — | No |

- Test routes: `/stories`, `/stories/from-accra-to-kigali-solar-hardware-underground`

---

## 6. Seeded Founder Drops (`founder_drops`)

| Slug | Title | Founder | Startup | Duration |
| :--- | :--- | :--- | :--- | :---: |
| `the-six-month-pivot` | The Six-Month Pivot | Kwame Mensah | KudoPOS | `02:14` |
| `offline-data-trust` | Offline Data Trust | Aminata Diallo | Teranga Ledger | `01:45` |
| `diagnosing-without-cloud` | Diagnosing Without Cloud | Tunde Adebayo | OmniHealth AI | `03:02` |

- Test routes: `/founder-drops`, `/founder-drops/the-six-month-pivot`

---

## 7. Seeded Events (`events`)

| Title | Category | Format | Date & Time | Location | Platform | Featured |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| Lagos Early Builders Pitch & Product Jam | `Demo Day` | `In-Person` | OCT 24, 2026 · 17:00 WAT | Victoria Island, Lagos | Luma | Yes |
| Accra Hardware & CleanTech Roundtable | `Workshop` | `In-Person` | NOV 05, 2026 · 15:00 GMT | Impact Hub, Accra | Eventbrite | No |
| Build in Public: Pan-African Virtual Showcase | `Live Showcase` | `Virtual` | NOV 14, 2026 · 18:00 CAT | Online / Live Stream | Luma | No |
| Ghana AI & Offline-First Build Weekend | `Hackathon` | `In-Person` | DEC 12, 2026 · 09:00 GMT | East Legon, Accra | Devpost | No |
| Nairobi HealthTech & AI Diagnostics Forum | `Summit` | `In-Person` | DEC 02, 2026 · 14:00 EAT | Kilimani, Nairobi | Eventbrite | No |
| Kigali Founders & Operators Coffee Meetup | `Meetup` | `In-Person` | DEC 19, 2026 · 10:00 CAT | Norrsken House, Kigali | Meetup | No |

- Test route: `/events`

---

## 8. Other Seeded Records

- **Connection (`connections`):** `kwame-mensah` → `aminata-diallo` (`pending`) — *"Would love to swap notes on offline SQLite sync for informal traders!"*
- **Newsletter Subscriber (`newsletter_subscribers`):** `dennis@thestartuplens.com` (`source: "seed"`)

---

## 9. Quick End-to-End Test Checklist

1. Log in at `http://localhost:3000/login` using `kwame@kudopos.test` / `Password123!`.
2. Open `http://localhost:3000/dashboard` — verify peer matches (`aminata-diallo`, `tunde-adebayo`), build logs, and connections load from Postgres.
3. Post a new build log and confirm it appears on `/builders/kwame-mensah`.
4. Open `/startups/kudopos` and click **Cheer them on** — refresh to confirm the count persists.
5. Open `/stories/from-accra-to-kigali-solar-hardware-underground` — confirm the aligned YouTube video loads and plays.
6. Test `/events` filters (`Category`, `Format`, `Location`, `Search`) and external registration buttons.
7. Test `/submit`, `/contact`, and the footer newsletter signup.
