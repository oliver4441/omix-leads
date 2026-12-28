export const articles = [
  {
    slug: 'modular-software-systems',
    title: 'What We Mean by Modular Software Systems',
    category: 'Engineering',
    excerpt: 'Why we design software as connected modules instead of isolated features.',
    readTime: '4 min read',
    date: '2026-08-16',
    sections: [
      ['The idea', 'Modular software separates responsibilities into focused components with clear interfaces. This makes systems easier to evolve without forcing every change through the entire application.'],
      ['Integration first', 'At OMIX, integration is part of architecture from the beginning. APIs, data, authentication, payments and deployment boundaries should be explicit rather than patched in later.'],
      ['Why it matters', 'A modular system can replace or extend one part without redesigning everything around it. That is particularly useful for products that need to grow from an MVP into a production platform.']
    ]
  },
  {
    slug: 'building-veyra',
    title: 'Building Veyra as a Product Platform',
    category: 'Products',
    excerpt: 'A product note on building a cinematic streaming experience as a scalable web platform.',
    readTime: '5 min read',
    date: '2026-08-16',
    sections: [
      ['Product direction', 'Veyra is designed around discovery, rich media presentation and a focused viewing experience rather than treating the interface as a generic content catalogue.'],
      ['Architecture', 'The platform separates presentation, application services, data and external integrations so individual layers can evolve independently.'],
      ['Next', 'The product continues to evolve through incremental releases, performance work and integrations rather than a single large rewrite.']
    ]
  },
  {
    slug: 'school-management-platforms',
    title: 'Why School Management Platforms Need Better Workflows',
    category: 'Business Technology',
    excerpt: 'A look at the workflow problem behind modern school management software.',
    readTime: '4 min read',
    date: '2026-08-16',
    sections: [
      ['The problem', 'Schools manage interconnected data across learners, staff, classes, timetables, finance, communication and reporting. Fragmented tools create duplicated work and inconsistent information.'],
      ['The platform approach', 'Decimal approaches school management as one connected system, allowing operational workflows to share the same underlying data and permissions.'],
      ['The goal', 'The objective is not simply to digitise forms. It is to reduce administrative friction while giving schools reliable information for daily decisions.']
    ]
  },
  {
    slug: 'why-choose-omix',
    title: 'Why Choose OMIX for Your Digital Product?',
    category: 'Why OMIX',
    excerpt: 'What separates an integrated product engineering partner from a company that simply delivers a website.',
    readTime: '6 min read',
    date: '2026-08-16',
    sections: [
      ['We think beyond the interface', 'A useful product is more than a polished frontend. We consider the data model, APIs, authentication, integrations, deployment and operational workflow that make the product actually work.'],
      ['Integration is part of the design', 'OMIX is built around Optimal Modular Integration Experts. External services, payments, business workflows and internal systems are treated as architecture concerns rather than last-minute add-ons.'],
      ['You get a path beyond the MVP', 'We prefer modular foundations that can be extended as requirements become clearer. The aim is to avoid rebuilding the entire system every time the business grows.'],
      ['We build products, not just deliverables', 'Our own products such as Veyra and Decimal give us direct experience with the trade-offs involved in shipping and operating software.'],
      ['A practical choice', 'OMIX is a strong fit when you need one technical partner to move from problem definition through architecture, implementation, integration and deployment.']
    ]
  },
  {
    slug: 'omix-vs-generic-agency',
    title: 'OMIX vs. a Generic Web Agency: What Is the Difference?',
    category: 'Why OMIX',
    excerpt: 'When a business needs software infrastructure rather than a brochure site, the delivery model matters.',
    readTime: '5 min read',
    date: '2026-08-16',
    sections: [
      ['Website delivery vs. system delivery', 'A conventional agency may optimise for pages and visual presentation. OMIX approaches a digital engagement as a system when the workflow requires data, roles, APIs, payments or automation.'],
      ['One architecture across the project', 'Frontend, backend, database and third-party services should have explicit boundaries. This reduces duplicated logic and makes future changes safer.'],
      ['Operations after launch', 'Deployment, domains, integrations, monitoring and maintenance are part of the lifecycle. A production system should not become an orphan after the final design review.'],
      ['When an agency is enough', 'If you only need a simple brochure site, a specialised design agency may be the right choice. OMIX becomes more valuable as the software itself becomes part of the business operation.']
    ]
  },
  {
    slug: 'built-to-integrate',
    title: 'Built to Integrate: Why We Make Integration a First-Class Requirement',
    category: 'Why OMIX',
    excerpt: 'Modern businesses depend on connected services. Architecture should acknowledge that from day one.',
    readTime: '5 min read',
    date: '2026-08-16',
    sections: [
      ['The modern stack is connected', 'Payments, messaging, identity, analytics, storage and business tools rarely live in one system. Integration boundaries are therefore part of normal product architecture.'],
      ['Designing clear contracts', 'Stable APIs, validation, authentication and predictable error handling make integrations easier to test and replace.'],
      ['Reducing vendor lock-in', 'A modular integration layer can isolate external providers. That makes it easier to change a service when pricing, capabilities or business requirements change.'],
      ['The OMIX principle', 'We design systems so the pieces can communicate without becoming inseparable. That is the practical meaning behind our integration-first approach.']
    ]
  },
  {
    slug: 'transparent-software-delivery',
    title: 'What a Transparent Software Delivery Process Looks Like',
    category: 'Why OMIX',
    excerpt: 'How clear scope, visible milestones and production validation reduce surprises during a software project.',
    readTime: '4 min read',
    date: '2026-08-16',
    sections: [
      ['Start with the problem', 'Before implementation, define the users, workflow, constraints, integrations and outcome. This creates a reference point for technical decisions.'],
      ['Make progress visible', 'Work should be divided into meaningful milestones so stakeholders can evaluate direction before everything is finished.'],
      ['Validate the live system', 'A project is not complete when code compiles. Domains, authentication, data flows, integrations and the production experience need validation.'],
      ['Keep the system maintainable', 'Documentation, modular code and a clear deployment path reduce the cost of the next change after launch.']
    ]
  },
  {
    slug: 'introducing-bifrost',
    title: 'Introducing Bifrost: One Gateway for AI Model Routing',
    category: 'Products',
    excerpt: 'Bifrost is a new OMIX product for routing AI workloads across models and providers through a unified gateway.',
    readTime: '5 min read',
    date: '2026-09-08',
    sections: [
      ['The problem', 'Modern AI applications increasingly depend on multiple models and providers. Teams end up maintaining separate integrations, credentials, model configurations and failure-handling paths for each provider.'],
      ['The Bifrost approach', 'Bifrost is designed as a routing and orchestration layer between applications or agents and AI model providers. Instead of coupling every application directly to one model, workloads can pass through one programmable gateway.'],
      ['Why routing matters', 'Different models have different strengths, costs, latency profiles and availability. A routing layer makes it possible to choose models based on workload requirements instead of hard-coding a single provider into every application.'],
      ['Built for agents and applications', 'Bifrost is intended to fit both conventional software and AI-agent workflows. The goal is a shared infrastructure layer that can sit underneath multiple applications, agents and development environments.'],
      ['The next layer of the OMIX ecosystem', 'Bifrost joins the OMIX product ecosystem alongside products such as Aide, Veyra, Decimal and Omni Analytics. It represents OMIX moving further into infrastructure for software teams building with AI.']
    ]
  }
  },
  {
    slug: 'follow-omix-digital-solutions',
    title: 'Follow OMIX Digital Solutions: Our Official Social Channels',
    category: 'Why OMIX',
    excerpt: 'Where to follow OMIX for product announcements, engineering work, company updates and new releases — with links to our official channels.',
    readTime: '4 min read',
    date: '2026-12-28',
    sections: [
      ['Why we publish across social channels', 'OMIX Digital Solutions builds software products, SaaS platforms, business systems and digital infrastructure. Our social channels provide a public record of what we are building, what we release, the ideas behind our work and how the company evolves. The OMIX Journal remains the deeper, long-form source; social channels help readers discover updates and follow ongoing work.'],
      ['Facebook — company updates and community', 'Follow OMIX on Facebook for company announcements, product updates and community-facing information. Official profile: https://facebook.com/100513223107010'],
      ['TikTok — short-form product and build updates', 'Our TikTok channel is used for shorter updates, demonstrations and snapshots of work in progress. Official profile: https://www.tiktok.com/@marvelmiscellany123'],
      ['YouTube — video and demonstrations', 'Subscribe on YouTube for video updates, product walkthroughs and demonstrations as they become available. Official channel: https://www.youtube.com/@OMIXDIGITAL'],
      ['LinkedIn — professional and company updates', 'Connect with the OMIX founder and follow professional updates, company developments and technology work. Official profile: https://www.linkedin.com/in/gideon-langat-5b32b3301'],
      ['GitHub — software and open development', 'Explore public repositories and development activity from the OMIX engineering ecosystem. Official GitHub profile: https://github.com/oliver4441'],
      ['Use official links', 'Use the links on this page and the OMIX website to reach our official profiles. Be cautious of accounts using similar names that are not linked from our official domains. For project enquiries, use the contact options on https://omixsystems.store.']
    ]
  }
]

export const categories = [...new Set(articles.map(article => article.category))]
