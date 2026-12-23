import { loadEnv } from "../../config/env/loadEnv.js";
import { hashPassword } from "../../modules/auth/password/hashPassword.js";
import { closePool, createPool } from "../pool/index.js";

const SEED_PASSWORD = "Password123!";

async function seedDatabase(): Promise<void> {
  const env = loadEnv();
  const pool = createPool(env);
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const passwordHash = await hashPassword(SEED_PASSWORD);

    // 1. Seed Users (1 Admin + 3 Builders)
    const usersToSeed = [
      {
        email: "dennis@thestartuplens.com",
        displayName: "Dennis Opoku Asiedu",
        role: "admin",
      },
      {
        email: "kwame@kudopos.test",
        displayName: "Kwame Mensah",
        role: "builder",
      },
      {
        email: "aminata@terangaledger.test",
        displayName: "Aminata Diallo",
        role: "builder",
      },
      {
        email: "tunde@omnihealth.test",
        displayName: "Tunde Adebayo",
        role: "builder",
      },
    ];

    const userIds: Record<string, string> = {};
    for (const u of usersToSeed) {
      const res = await client.query<{ id: string }>(
        `INSERT INTO users (email, password_hash, display_name, provider, role)
         VALUES ($1, $2, $3, 'email', $4::user_role)
         ON CONFLICT (email) DO UPDATE SET display_name = EXCLUDED.display_name
         RETURNING id`,
        [u.email, passwordHash, u.displayName, u.role],
      );
      userIds[u.email] = res.rows[0].id;
    }

    // 2. Seed Builders
    const buildersToSeed = [
      {
        email: "kwame@kudopos.test",
        username: "kwame-mensah",
        displayName: "Kwame Mensah",
        role: "Founder & CTO",
        bio: "Building offline-first POS and solar micro-grid tools for informal traders and rural farmers in West Africa.",
        country: "Ghana",
        city: "Accra",
        avatarUrl:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
        skills: ["IoT Hardware", "Embedded Systems", "Fintech"],
        lookingFor: ["Beta Testers", "Feedback", "Early Users"],
        startupName: "KudoPOS",
        stage: "MVP",
        featured: true,
        badges: ["Verified Builder", "Hardware Track"],
      },
      {
        email: "aminata@terangaledger.test",
        username: "aminata-diallo",
        displayName: "Aminata Diallo",
        role: "Co-Founder & CEO",
        bio: "Designing offline-resilient credit scoring and mobile bookkeeping for unbanked informal merchants across Senegal.",
        country: "Senegal",
        city: "Dakar",
        avatarUrl:
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400",
        skills: ["Machine Learning", "Fintech", "Risk Analysis"],
        lookingFor: ["Early Users", "Feedback", "Design Partner"],
        startupName: "Teranga Ledger",
        stage: "Launched",
        featured: true,
        badges: ["Verified Builder", "Launched MVP"],
      },
      {
        email: "tunde@omnihealth.test",
        username: "tunde-adebayo",
        displayName: "Tunde Adebayo",
        role: "Lead AI Engineer",
        bio: "Bringing on-device medical imaging triage to primary care clinics with limited internet connectivity outside Lagos.",
        country: "Nigeria",
        city: "Lagos",
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
        skills: ["AI / ML", "Mobile Apps", "HealthTech"],
        lookingFor: ["Co-founder", "Beta Testers", "Technical Collaborator"],
        startupName: "OmniHealth AI",
        stage: "MVP",
        featured: true,
        badges: ["Verified Builder", "AI Researcher"],
      },
    ];

    const builderIds: Record<string, string> = {};
    for (const b of buildersToSeed) {
      const res = await client.query<{ id: string }>(
        `INSERT INTO builders (
           user_id, username, display_name, role, bio, country, city,
           avatar_url, skills, looking_for, startup_name, stage, featured, badges
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::text[], $10::looking_for_tag[], $11, $12::stage, $13, $14::text[])
         ON CONFLICT (user_id) DO UPDATE SET
           display_name = EXCLUDED.display_name,
           bio = EXCLUDED.bio,
           looking_for = EXCLUDED.looking_for
         RETURNING id`,
        [
          userIds[b.email],
          b.username,
          b.displayName,
          b.role,
          b.bio,
          b.country,
          b.city,
          b.avatarUrl,
          b.skills,
          b.lookingFor,
          b.startupName,
          b.stage,
          b.featured,
          b.badges,
        ],
      );
      builderIds[b.username] = res.rows[0].id;
    }

    // 3. Seed Startups (Published)
    const startupsToSeed = [
      {
        founderEmail: "kwame@kudopos.test",
        builderUsername: "kwame-mensah",
        name: "KudoPOS",
        slug: "kudopos",
        tagline:
          "No internet? No power? Makola market traders can still record sales.",
        description:
          "KudoPOS is a battery-powered pocket device that records payments offline until connectivity returns, ensuring informal traders in Accra and Kumasi never lose a customer to network blackouts.",
        problem:
          "During power outages in Accra, mobile money fails and shop owners lose daily revenue to walk-away customers.",
        solution:
          "A battery-powered offline Bluetooth ledger with 48-hour battery life and automatic cloud sync when signal returns.",
        category: "Fintech",
        stage: "MVP",
        country: "Ghana",
        city: "Accra",
        founders: [
          {
            name: "Kwame Mensah",
            role: "Founder & CTO",
            avatarUrl:
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
          },
        ],
        coverImageUrl:
          "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1200",
        metrics: { users: "180 traders", growth: "+24% MoM" },
        needsRightNow: ["Beta Testers", "Pilot Markets in Kumasi"],
        cheersCount: 42,
        featured: true,
      },
      {
        founderEmail: "aminata@terangaledger.test",
        builderUsername: "aminata-diallo",
        name: "Teranga Ledger",
        slug: "teranga-ledger",
        tagline:
          "Offline-first bookkeeping and micro-credit trust for informal retail.",
        description:
          "Teranga Ledger uses local SQLite caching and SMS sync so neighborhood shopkeepers in Senegal can track daily inventory and build verifiable credit histories.",
        problem:
          "When cellular signals drop outside Dakar, cloud-only accounting apps fail and micro-lenders cannot verify cashflow.",
        solution:
          "An offline-first mobile ledger with lightweight SMS sync and automated cashflow scoring for local lenders.",
        category: "Fintech",
        stage: "Launched",
        country: "Senegal",
        city: "Dakar",
        founders: [
          {
            name: "Aminata Diallo",
            role: "Co-Founder & CEO",
            avatarUrl:
              "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400",
          },
        ],
        coverImageUrl:
          "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1200",
        metrics: { users: "1,240 shops", mrr: "$4,800" },
        needsRightNow: ["Design Partner", "Microfinance Pilots"],
        cheersCount: 68,
        featured: true,
      },
      {
        founderEmail: "tunde@omnihealth.test",
        builderUsername: "tunde-adebayo",
        name: "OmniHealth AI",
        slug: "omnihealth-ai",
        tagline: "On-device diagnostic triage built for low-bandwidth clinics.",
        description:
          "OmniHealth AI runs lightweight diagnostic imaging models directly on affordable Android smartphones so rural nurses can triage urgent cases without waiting for cloud servers.",
        problem:
          "Primary care clinics hours outside Lagos face unreliable connectivity and shortages of specialist radiologists.",
        solution:
          "Quantized computer vision models running directly on smartphone hardware for instant offline triage.",
        category: "Health",
        stage: "MVP",
        country: "Nigeria",
        city: "Lagos",
        founders: [
          {
            name: "Tunde Adebayo",
            role: "Lead AI Engineer",
            avatarUrl:
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
          },
        ],
        coverImageUrl:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200",
        metrics: { users: "14 clinics", growth: "3 pilots active" },
        needsRightNow: ["Clinical Advisors", "Co-founder (Operations)"],
        cheersCount: 51,
        featured: true,
      },
    ];

    const startupIds: Record<string, string> = {};
    for (const s of startupsToSeed) {
      const res = await client.query<{ id: string }>(
        `INSERT INTO startups (
           founder_uid, name, slug, tagline, description, problem, solution,
           category, stage, country, city, founder_ids, founders,
           cover_image_url, metrics, needs_right_now, cheers_count, featured, status
         )
         VALUES (
           $1, $2, $3, $4, $5, $6, $7,
           $8::category, $9::stage, $10, $11, $12::uuid[], $13::jsonb,
           $14, $15::jsonb, $16::text[], $17, $18, 'published'::startup_status
         )
         ON CONFLICT (slug) DO UPDATE SET
           tagline = EXCLUDED.tagline,
           status = 'published'::startup_status
         RETURNING id`,
        [
          userIds[s.founderEmail],
          s.name,
          s.slug,
          s.tagline,
          s.description,
          s.problem,
          s.solution,
          s.category,
          s.stage,
          s.country,
          s.city,
          [builderIds[s.builderUsername]],
          JSON.stringify(s.founders),
          s.coverImageUrl,
          JSON.stringify(s.metrics),
          s.needsRightNow,
          s.cheersCount,
          s.featured,
        ],
      );
      startupIds[s.slug] = res.rows[0].id;

      await client.query(
        `UPDATE builders
         SET startup_ids = ARRAY(SELECT DISTINCT unnest(startup_ids || ARRAY[$1::uuid]))
         WHERE id = $2`,
        [res.rows[0].id, builderIds[s.builderUsername]],
      );
    }

    // 4. Seed Journey Entries (only if empty to stay idempotent)
    const existingJourneys = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM journey_entries`,
    );
    if (Number(existingJourneys.rows[0].count) === 0) {
      const journeys = [
        {
          builderUsername: "kwame-mensah",
          startupSlug: "kudopos",
          title: "First 20 Makola market stalls onboarded",
          description:
            "Tested the 48-hour battery enclosure through two peak afternoon blackouts with zero dropped transactions.",
          type: "milestone",
          date: "2026-10-12",
        },
        {
          builderUsername: "kwame-mensah",
          startupSlug: "kudopos",
          title: "Switched Bluetooth stack for faster receipt sync",
          description:
            "Cut reconnection latency from 9 seconds down to under 2 seconds on budget Android handsets.",
          type: "update",
          date: "2026-11-03",
        },
        {
          builderUsername: "aminata-diallo",
          startupSlug: "teranga-ledger",
          title: "Launched SMS fallback sync across Saint-Louis",
          description:
            "Traders with intermittent 3G can now push daily closing totals over compressed SMS packets.",
          type: "launch",
          date: "2026-09-20",
        },
        {
          builderUsername: "tunde-adebayo",
          startupSlug: "omnihealth-ai",
          title: "Quantized triage model runs under 600ms offline",
          description:
            "Shrunk model footprint by 72% so nurses can run screening on $100 clinic phones.",
          type: "milestone",
          date: "2026-11-18",
        },
      ];

      for (const j of journeys) {
        await client.query(
          `INSERT INTO journey_entries (builder_id, startup_id, title, description, type, date)
           VALUES ($1, $2, $3, $4, $5::journey_type, $6)`,
          [
            builderIds[j.builderUsername],
            startupIds[j.startupSlug],
            j.title,
            j.description,
            j.type,
            j.date,
          ],
        );
      }
    }

    // 5. Seed Stories (includes real YouTube video IDs from @thestartuplens2)
    const storiesToSeed = [
      {
        title:
          "Before The Valuation: Why 14 African Builders Refused Early Seed Checks to Protect Product Velocity",
        slug: "before-the-valuation-why-african-builders-refused-early-seed-checks",
        excerpt:
          "While headlines celebrate multimillion-dollar funding announcements, a quieter cohort of founders across Accra, Nairobi, and Lagos are deliberately delaying capital raises to master unit economics on the ground.",
        content:
          "Across Africa's leading technology capitals, founders are choosing product durability and grounded distribution over premature fundraising.",
        coverImageUrl:
          "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1600",
        youtubeVideoId: "JApPpRit2PE",
        author: {
          name: "Dennis Opoku Asiedu",
          avatarUrl:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
          role: "Founder & Editor",
        },
        category: "founder",
        readingTime: 7,
        featured: true,
        published: true,
      },
      {
        title:
          "From Accra to Kigali: Inside the Distributed Hardware R&D Underground",
        slug: "from-accra-to-kigali-solar-hardware-underground",
        excerpt:
          "Hardware ventures in Africa were long written off as too capital intensive. A new generation of modular IoT fabricators is proving that thesis wrong with local micro-foundries.",
        content:
          "From solar sensors to offline payment terminals, African hardware builders are designing rugged tools tailored directly to local infrastructure.",
        coverImageUrl:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1200",
        youtubeVideoId: "wPO70MD4w0M",
        author: {
          name: "Kwame Mensah",
          avatarUrl:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
          role: "Hardware Contributor",
        },
        category: "ecosystem",
        readingTime: 8,
        featured: false,
        published: true,
      },
      {
        title:
          "The Offline Web Protocol: How Senegal's Micro-Lenders Navigate Connectivity Blanks",
        slug: "offline-web-protocol-senegal-micro-lenders",
        excerpt:
          "When cellular signals drop in rural Saint-Louis, Teranga Ledger doesn't pause. Here is how local SQLite caching and SMS sync are reshaping financial trust.",
        content:
          "Offline-first engineering is not an edge case across African markets — it is the foundation of reliable digital commerce.",
        coverImageUrl:
          "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1200",
        youtubeVideoId: null,
        author: {
          name: "Aminata Diallo",
          avatarUrl:
            "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200",
          role: "Guest Contributor",
        },
        category: "startup",
        readingTime: 5,
        featured: false,
        published: true,
      },
      {
        title:
          "Customer Acquisition Realities: What $50 CAC Actually Means in West African Retail",
        slug: "customer-acquisition-realities-west-african-retail",
        excerpt:
          "An unvarnished breakdown of WhatsApp-commerce conversion funnels, agent commissions, and why hyper-local referral loops beat paid social ads.",
        content:
          "Trust travels through community networks faster than paid impressions, especially when onboarding first-time SME merchants.",
        coverImageUrl:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200",
        youtubeVideoId: null,
        author: {
          name: "Amina Bello",
          avatarUrl:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
          role: "Growth Research Lead",
        },
        category: "insight",
        readingTime: 6,
        featured: false,
        published: true,
      },
    ];

    for (const st of storiesToSeed) {
      await client.query(
        `INSERT INTO stories (
           title, slug, excerpt, content, cover_image_url, youtube_video_id,
           author, category, reading_time, featured, published
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8::story_category, $9, $10, $11)
         ON CONFLICT (slug) DO UPDATE SET
           youtube_video_id = EXCLUDED.youtube_video_id,
           published = true`,
        [
          st.title,
          st.slug,
          st.excerpt,
          st.content,
          st.coverImageUrl,
          st.youtubeVideoId,
          JSON.stringify(st.author),
          st.category,
          st.readingTime,
          st.featured,
          st.published,
        ],
      );
    }

    // 6. Seed Founder Drops
    const dropsToSeed = [
      {
        title: "The Six-Month Pivot",
        slug: "the-six-month-pivot",
        quote:
          "I spent six months building something nobody actually wanted because I fell in love with the code instead of the trader's daily workflow.",
        founderName: "Kwame Mensah",
        founderRole: "Founder & CTO",
        startupName: "KudoPOS",
        avatarUrl:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
        videoThumbnailUrl:
          "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
        duration: "02:14",
      },
      {
        title: "Offline Data Trust",
        slug: "offline-data-trust",
        quote:
          "If your app breaks when 3G drops, you haven't built for African reality. We redesigned our entire schema on a bus notebook.",
        founderName: "Aminata Diallo",
        founderRole: "Co-Founder & CEO",
        startupName: "Teranga Ledger",
        avatarUrl:
          "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=400",
        videoThumbnailUrl:
          "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800",
        duration: "01:45",
      },
      {
        title: "Diagnosing Without Cloud",
        slug: "diagnosing-without-cloud",
        quote:
          "In primary care clinics four hours outside Lagos, latency is life or death. The model must run directly on a $100 phone.",
        founderName: "Tunde Adebayo",
        founderRole: "Lead AI Engineer",
        startupName: "OmniHealth AI",
        avatarUrl:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
        videoThumbnailUrl:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
        duration: "03:02",
      },
    ];

    for (const d of dropsToSeed) {
      await client.query(
        `INSERT INTO founder_drops (
           title, slug, quote, founder_name, founder_role, startup_name,
           avatar_url, video_thumbnail_url, duration
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
         ON CONFLICT (slug) DO NOTHING`,
        [
          d.title,
          d.slug,
          d.quote,
          d.founderName,
          d.founderRole,
          d.startupName,
          d.avatarUrl,
          d.videoThumbnailUrl,
          d.duration,
        ],
      );
    }

    // 7. Seed Events (only if empty to stay idempotent)
    const existingEvents = await client.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM events`,
    );
    if (Number(existingEvents.rows[0].count) === 0) {
      const events = [
        {
          title: "Lagos Early Builders Pitch & Product Jam",
          date: "OCT 24, 2026",
          time: "17:00 WAT",
          location: "Victoria Island, Lagos",
          country: "Nigeria",
          type: "In-Person",
          category: "Demo Day",
          description:
            "10 early-stage builders demoing live software and hardware MVPs before peer engineers and angel syndicates.",
          flyerUrl:
            "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1200",
          registrationUrl: "https://lu.ma",
          registrationPlatform: "Luma",
          featured: true,
        },
        {
          title: "Accra Hardware & CleanTech Roundtable",
          date: "NOV 05, 2026",
          time: "15:00 GMT",
          location: "Impact Hub, Accra",
          country: "Ghana",
          type: "In-Person",
          category: "Workshop",
          description:
            "Deep-dive session on supply chains, solar distribution, and offline-first hardware engineering in West Africa.",
          flyerUrl:
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=1200",
          registrationUrl: "https://www.eventbrite.com",
          registrationPlatform: "Eventbrite",
          featured: false,
        },
        {
          title: "Build in Public: Pan-African Virtual Showcase",
          date: "NOV 14, 2026",
          time: "18:00 CAT",
          location: "Online / Live Stream",
          country: "Pan-African",
          type: "Virtual",
          category: "Live Showcase",
          description:
            "Founders across Nairobi, Kigali, and Dakar share live metrics, pivots, and raw product demos.",
          flyerUrl:
            "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&q=80&w=1200",
          registrationUrl: "https://lu.ma",
          registrationPlatform: "Luma",
          featured: false,
        },
        {
          title: "Ghana AI & Offline-First Build Weekend",
          date: "DEC 12, 2026",
          time: "09:00 GMT",
          location: "East Legon, Accra",
          country: "Ghana",
          type: "In-Person",
          category: "Hackathon",
          description:
            "48-hour builder sprint focused on local-language AI tools, USSD commerce, and offline-first mobile apps.",
          flyerUrl:
            "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200",
          registrationUrl: "https://devpost.com",
          registrationPlatform: "Devpost",
          featured: false,
        },
        {
          title: "Nairobi HealthTech & AI Diagnostics Forum",
          date: "DEC 02, 2026",
          time: "14:00 EAT",
          location: "Kilimani, Nairobi",
          country: "Kenya",
          type: "In-Person",
          category: "Summit",
          description:
            "Connecting clinical AI researchers with rural healthcare distribution partners and seed investors.",
          flyerUrl:
            "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1200",
          registrationUrl: "https://www.eventbrite.com",
          registrationPlatform: "Eventbrite",
          featured: false,
        },
        {
          title: "Kigali Founders & Operators Coffee Meetup",
          date: "DEC 19, 2026",
          time: "10:00 CAT",
          location: "Norrsken House, Kigali",
          country: "Rwanda",
          type: "In-Person",
          category: "Meetup",
          description:
            "Casual Saturday morning meetup for early-stage builders, designers, and engineers to swap notes and find collaborators.",
          flyerUrl:
            "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200",
          registrationUrl: "https://www.meetup.com",
          registrationPlatform: "Meetup",
          featured: false,
        },
      ];

      for (const e of events) {
        await client.query(
          `INSERT INTO events (
             title, date, time, location, country, type, category,
             description, flyer_url, registration_url, registration_platform, featured
           )
           VALUES ($1, $2, $3, $4, $5, $6::event_type, $7::event_category, $8, $9, $10, $11, $12)`,
          [
            e.title,
            e.date,
            e.time,
            e.location,
            e.country,
            e.type,
            e.category,
            e.description,
            e.flyerUrl,
            e.registrationUrl,
            e.registrationPlatform,
            e.featured,
          ],
        );
      }
    }

    // 8. Seed a sample connection & newsletter subscriber
    await client.query(
      `INSERT INTO connections (from_uid, from_name, to_username, to_name, message, status)
       VALUES ($1, 'Kwame Mensah', 'aminata-diallo', 'Aminata Diallo', 'Would love to swap notes on offline SQLite sync for informal traders!', 'pending'::connection_status)
       ON CONFLICT DO NOTHING`,
      [userIds["kwame@kudopos.test"]],
    );

    await client.query(
      `INSERT INTO newsletter_subscribers (email, source)
       VALUES ('dennis@thestartuplens.com', 'seed')
       ON CONFLICT (email) DO NOTHING`,
    );

    await client.query("COMMIT");
    process.stdout.write(
      `Seed complete!\n` +
        `Test login accounts (password: ${SEED_PASSWORD}):\n` +
        `  - Admin:   dennis@thestartuplens.com\n` +
        `  - Builder: kwame@kudopos.test (kwame-mensah)\n` +
        `  - Builder: aminata@terangaledger.test (aminata-diallo)\n` +
        `  - Builder: tunde@omnihealth.test (tunde-adebayo)\n`,
    );
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await closePool(pool);
  }
}

seedDatabase().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Seed failed";
  process.stderr.write(`${message}\n`);
  process.exit(1);
});
