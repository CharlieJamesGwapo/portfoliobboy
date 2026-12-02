// Engineering write-ups. Every claim here comes from the documented project
// data elsewhere in this repo (case studies and the recorded call timeline);
// keep it that way when adding posts — no invented metrics or quotes.

export const blogPosts = [
  {
    slug: 'building-freelancepath',
    title: 'Building FreelancePath: a free, local-first workspace for aspiring freelancers',
    description: 'How FreelancePath gives aspiring virtual assistants and freelancers lessons, career exploration, practice challenges and document generators with no account, database or paid API, using Next.js, localStorage and a PWA.',
    published: '2026-11-29',
    tags: ['Next.js', 'Local-first', 'PWA', 'Fuse.js'],
    relatedCaseStudy: '/projects/freelancepath',
    blocks: [
      { type: 'p', text: 'FreelancePath is a free learning workspace for people who want to start working as virtual assistants or freelancers. It covers finding a direction, learning the basics, practising real tasks and building a first portfolio. It is live at freelancepath.vercel.app and needs no account. This post covers how it is designed.' },

      { type: 'image', src: '/projects/freelancepath/showcase.webp', alt: 'Promotional concept preview for the FreelancePath learning workspace.', caption: 'Promotional concept with illustrative data, not a production screenshot.' },

      { type: 'h2', text: 'Who it is for' },
      { type: 'p', text: 'The people starting out as freelancers are often not developers, may be working from a phone, and cannot pay for a course. They also need protection from the opposite of a course: offers that promise easy money. FreelancePath is designed around those constraints. It is free, works without sign-up, and makes no promises of earnings or employment.' },

      { type: 'h2', text: 'What it includes' },
      { type: 'list', items: [
        '38 lessons across 5 learning tracks.',
        '16 freelance careers to explore, from general virtual assistant to web developer.',
        '12 practice challenges and 3 capstones.',
        '15 document generators, such as a resume, a proposal and a first work report.',
        '21 curated resources.',
        'A portfolio you can export, plus JSON backups of your progress.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'Next.js and React with TypeScript.',
        'Tailwind CSS, Radix components and Motion for the interface.',
        'Fuse.js for search.',
        'localStorage for everything the learner creates.',
        'A progressive web app (PWA), hosted on Vercel.',
        'Playwright end-to-end tests.',
      ] },

      { type: 'h2', text: 'No account, no database, no paid API' },
      { type: 'p', text: 'The learner’s progress and workspace are stored in their own browser. There is no sign-up form between a visitor and the first lesson, no database of personal details to protect, and no running costs that would eventually force a paywall.' },
      { type: 'p', text: 'The cost of local-first is that browser data can be lost. FreelancePath answers that in two ways: a JSON backup of the learner’s progress, and a portfolio they can export and print, so the work that matters can leave the browser.' },

      { type: 'h2', text: 'Search and app-like delivery' },
      { type: 'p', text: 'Fuse.js provides fuzzy search in the browser, so learners can find what they need without typing an exact match and without a search server. Shipping it as a progressive web app means it can be installed like an app, which suits learners working on a phone.' },

      { type: 'h2', text: 'Honest by design' },
      { type: 'p', text: 'A beginner’s portfolio has a problem: there are no clients yet. FreelancePath lets learners build one from labelled sample projects, so it shows real skill without pretending to be client work. The same principle runs through the rest of the site: practice tasks use fictional client briefs, and the guidance on finding work points to researching legitimate platforms.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Design for the learner’s real constraints: no budget, maybe only a phone, no technical background.',
        'Local-first removes sign-up and running costs; exports and backups cover the risk.',
        'Teach honesty along with skills: labelled samples, no earnings promises.',
      ] },
      { type: 'p', text: 'FreelancePath uses the same no-account approach as ZERO → HERO DEV, applied to a non-technical audience.' },
    ],
    links: [
      { label: 'Open FreelancePath', href: 'https://freelancepath.vercel.app/', external: true },
      { label: 'Read the FreelancePath case study', href: '/projects/freelancepath' },
      { label: 'Read: Building ZERO → HERO DEV', href: '/blog/building-zero-to-hero-dev' },
    ],
  },
  {
    slug: 'building-zero-to-hero-dev',
    title: 'Building ZERO → HERO DEV: a coding curriculum that runs in the browser with no account',
    description: 'How ZERO → HERO DEV runs Python exercises in the browser with Pyodide and Web Workers, keeps progress local with JSON backups, organises its curriculum in MDX, and offers AI learning guides that make no model calls.',
    published: '2026-11-29',
    tags: ['Next.js', 'Pyodide', 'Web Workers', 'MDX'],
    relatedCaseStudy: '/projects/zero-to-hero-dev',
    blocks: [
      { type: 'p', text: 'ZERO → HERO DEV is a free learning platform that takes someone from their first line of code to building and shipping software. It is live at zerotoherodev.vercel.app, needs no account, and lets learners run code in the browser. This post covers the design decisions behind it.' },

      { type: 'image', src: '/projects/zero-to-hero-dev/showcase.webp', alt: 'Actual website screenshot of ZERO → HERO DEV.', caption: 'Actual website screenshot of ZERO → HERO DEV.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'Beginners lose momentum before they write any code. Installing a language, configuring an editor and creating yet another account are all reasons to stop. Many courses also teach a framework before explaining what a program actually does.' },
      { type: 'p', text: 'So the goals were: run code with no setup, ask for no account, and teach ideas in an order where each step has a reason.' },

      { type: 'h2', text: 'What it includes' },
      { type: 'list', items: [
        '8 learning paths, including a 12-level web development path from foundations to architecture.',
        'Programming exercises in JavaScript, TypeScript and Python, plus an HTML and CSS workshop.',
        '5 project briefs that grow in scope, from a personal portfolio to an authentication app.',
        'Progress saved in the browser, with JSON backups.',
        'AI learning guides and a prompt builder that make no model calls.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'Next.js 16 and React 19 with TypeScript.',
        'Tailwind CSS 4 for styling.',
        'MDX for the curriculum, so lessons are written as content with components inside them.',
        'Pyodide running in Web Workers for in-browser Python.',
        'Node.js tests.',
      ] },

      { type: 'h2', text: 'Running Python without a server' },
      { type: 'p', text: 'Pyodide is the Python interpreter compiled to WebAssembly, so Python code runs inside the learner’s own browser. There is no execution server to pay for, secure or scale, and a learner’s code never leaves their machine.' },
      { type: 'p', text: 'It runs inside a Web Worker rather than on the page itself. That keeps the interface responsive while code runs, and it means a learner’s infinite loop does not freeze the lesson they are reading.' },

      { type: 'h2', text: 'Progress without accounts' },
      { type: 'p', text: 'Progress is stored locally in the browser. That removes the sign-up step entirely, and there are no learner accounts to store. The trade-off is that browser storage can be cleared, so learners can export their progress as a JSON backup and restore it later or on another device.' },

      { type: 'h2', text: 'AI guides that do not call a model' },
      { type: 'p', text: 'The platform includes AI learning guides and a prompt builder, and neither calls a model from the platform. That keeps the site free to run, needs no API keys, and keeps the focus on the learner understanding the code rather than having it written for them.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Remove setup and sign-up, the two places beginners most often quit.',
        'Run untrusted learner code in the browser, in a worker, not on your server.',
        'Local progress plus an export is a fair trade for not needing accounts.',
      ] },
      { type: 'p', text: 'The platform is live, and the case study has the full stack.' },
    ],
    links: [
      { label: 'Open ZERO → HERO DEV', href: 'https://zerotoherodev.vercel.app/', external: true },
      { label: 'Read the ZERO → HERO DEV case study', href: '/projects/zero-to-hero-dev' },
    ],
  },
  {
    slug: 'building-idealink-student-feedback',
    title: 'Building IdeaLink: student feedback that reaches the right office',
    description: 'How IdeaLink routes student feedback at Andres Soriano Colleges of Bislig to the Admin, Registrar and Finance offices, with weekly submission limits, audit records, reports and email notifications, on React, Go and PostgreSQL.',
    published: '2026-11-29',
    tags: ['Go', 'React', 'PostgreSQL', 'Moderation'],
    relatedCaseStudy: '/projects/idealink',
    blocks: [
      { type: 'p', text: 'IdeaLink is a student feedback platform for Andres Soriano Colleges of Bislig (ASCB) in Bislig City, Surigao del Sur. Students submit feedback, and each administrative office reviews what concerns it. It is live at ascb-idealink.vercel.app. This post covers how it is designed.' },

      { type: 'image', src: '/projects/idealink/showcase.webp', alt: 'Actual website screenshot of the IdeaLink student feedback platform.', caption: 'Actual website screenshot of IdeaLink.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'A single feedback inbox for a whole school does not work well. A question about fees belongs to Finance, a records issue belongs to the Registrar, and general matters belong to administration. If everything lands in one place, someone has to sort it by hand, and feedback waits.' },
      { type: 'p', text: 'There is also the opposite risk: an open form can be flooded, which buries the feedback that matters.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Students submit feedback, within a weekly limit.',
        'Office-specific moderation for the Admin, Registrar and Finance offices, each with its own portal.',
        'An audit trail of moderation actions.',
        'Reports on feedback.',
        'Email notifications.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'React 19, TypeScript and Vite on the front end.',
        'A Go API built with Gin.',
        'PostgreSQL for feedback, moderation and audit data.',
        'JWT authentication for office accounts.',
        'Email over SMTP through Brevo.',
        'The front end on Vercel, the API on Railway, and GitHub Actions for automation.',
      ] },

      { type: 'h2', text: 'Route by office, not by inbox' },
      { type: 'p', text: 'The core design decision is that moderation belongs to offices. Admin, Registrar and Finance each have their own view, so staff in one office work on their own queue instead of searching a shared one.' },

      { type: 'h2', text: 'Limits, audit and follow-up' },
      { type: 'p', text: 'A weekly limit per student keeps the volume manageable and encourages students to put their main concern in one well-written submission rather than many small ones.' },
      { type: 'p', text: 'The audit trail records moderation actions, so the school can see what happened to a piece of feedback and who handled it. Reports turn the feedback into something leadership can review, and email notifications mean nobody has to keep the dashboard open to know something needs attention.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Send feedback to the office that owns it instead of a shared inbox.',
        'Limit submissions so the important ones are not buried.',
        'Record every moderation action, and notify people instead of making them check.',
      ] },
      { type: 'p', text: 'The site is live, and the case study has the architecture summary and stack.' },
    ],
    links: [
      { label: 'Open IdeaLink', href: 'https://ascb-idealink.vercel.app/', external: true },
      { label: 'Read the IdeaLink case study', href: '/projects/idealink' },
    ],
  },
  {
    slug: 'building-librewry-bistro-pos',
    title: 'Building the Librewry Bistro POS: a simple café system done well',
    description: 'How I built a role-aware café point-of-sale system for orders, inventory and sales reporting with PHP and MySQL, and why a deliberately simple stack was the right call.',
    published: '2026-11-29',
    tags: ['PHP', 'MySQL', 'Point of sale', 'RBAC'],
    blocks: [
      { type: 'p', text: 'From August to December 2022 I built the point-of-sale system for Librewry Bistro, a café, as a full-stack developer. It handles orders, inventory and sales reporting, with separate access for staff and administrators. It was my first point-of-sale system, and the source code is private, so this post covers the design.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Order management for day-to-day café service.',
        'Inventory tracking that follows the orders.',
        'Sales analytics for reviewing the business.',
        'Role-based access, so staff and administrators see what their job needs.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'PHP on the server.',
        'MySQL for orders, inventory and sales data.',
        'JavaScript, HTML and CSS for the interface.',
      ] },

      { type: 'h2', text: 'Why keep it simple' },
      { type: 'p', text: 'I chose a straightforward PHP and MySQL deployment model on purpose. A café needs a system that works every shift and that someone can maintain without a specialist. PHP and MySQL run on almost any hosting, are widely understood, and have few moving parts to break.' },
      { type: 'p', text: 'The effort went into the workflows instead: taking an order quickly at the counter, keeping stock in step with what is sold, and turning the day’s sales into numbers the owner can use.' },

      { type: 'h2', text: 'Roles from the start' },
      { type: 'p', text: 'Even in a small café, not everyone should be able to do everything. The system separates staff accounts from administrator accounts, so each person gets the access their job needs. Building role-based access in from the beginning was much simpler than adding it after the system was in use.' },

      { type: 'h2', text: 'What came next' },
      { type: 'p', text: 'Half a year later I built a second point-of-sale system, for Filtra Coffee, with a Go backend, PostgreSQL, Docker and payments as part of the same workflow. The stack grew, but the lesson from Librewry stayed: design around the shift staff actually work, from the first order to the closing report.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Pick the simplest stack the business can run and maintain.',
        'Spend the effort on the daily workflow, not the technology.',
        'Build roles in from day one.',
      ] },
    ],
    links: [
      { label: 'Read: Building the Filtra Coffee POS', href: '/blog/building-filtra-coffee-pos' },
      { label: 'See my experience', href: '/#experience' },
    ],
  },
  {
    slug: 'building-moist-alumni-tracking-system',
    title: 'Building the MOIST Alumni Tracking System: roles, audit trails and OTP for sensitive records',
    description: 'How I built a Laravel and MySQL platform for alumni registration, profiles and administrative reporting, with role-based access, audit trails and one-time codes over SMS and email for sensitive account actions.',
    published: '2026-11-29',
    tags: ['Laravel', 'MySQL', 'RBAC', 'OTP / 2FA'],
    relatedCaseStudy: '/projects/moist-alumni',
    blocks: [
      { type: 'p', text: 'From January to August 2025 I built the alumni online tracking system for Misamis Oriental Institute of Science and Technology (MOIST) in Balingasag, the institution where I studied information technology. It is a records platform for alumni registration, profile management and administrative reporting. The source code is private, so this post covers the design.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'Alumni records hold personal information, and they are only useful if they can be trusted. The institution needed one maintainable system where alumni could register and keep their own profiles up to date, and where administrators could work with verified records and produce reports, instead of scattered lists.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Alumni registration and profile updates.',
        'An administrative dashboard for managing records.',
        'Reporting and analytics on alumni data.',
        'One-time-code verification for sensitive account actions.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'A Laravel (PHP) application with JavaScript on the front end.',
        'MySQL as a relational data model for alumni records and reporting.',
        'Role-based access control for administrative work.',
        'An audit trail of administrative actions.',
        'One-time codes delivered over SMS and email.',
      ] },

      { type: 'h2', text: 'Three layers of trust' },
      { type: 'p', text: 'Most of the engineering went into making the records trustworthy, and it comes down to three questions.' },
      { type: 'p', text: 'Who may do this? Role-based access control decides what each account can see and change. An alumnus manages their own profile; administrative actions belong to administrative roles.' },
      { type: 'p', text: 'Is it really them? For sensitive account actions, the system sends a one-time code by SMS or email and requires it before going ahead. A stolen or guessed password alone is not enough to make those changes.' },
      { type: 'p', text: 'Who did what? Administrative workflows are auditable, so changes to records leave a trail. When a record looks wrong, there is a way to see how it got that way.' },

      { type: 'h2', text: 'Why a relational model' },
      { type: 'p', text: 'Alumni records relate to each other in many ways, and administrative reports cut across them. Keeping everything in one MySQL schema means reports come straight from the same records alumni and administrators edit, and the structure stays easy to maintain as needs change.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Decide who may act with roles, confirm it is really them with a one-time code, and record what they did with an audit trail.',
        'Keep records and reporting in one relational model, so the reports match the data.',
        'For personal records, trust is the feature; everything else is built on it.',
      ] },
      { type: 'p', text: 'The case study has the architecture summary and stack.' },
    ],
    links: [
      { label: 'Read the MOIST Alumni case study', href: '/projects/moist-alumni' },
      { label: 'Read: Modernising the Super Deal lending platform', href: '/blog/modernising-super-deal-lending-platform' },
    ],
  },
  {
    slug: 'building-my-portfolio-website',
    title: 'From a first portfolio to this one: treating a personal site like a product',
    description: 'What my 2021 portfolio taught me, and how this site is built now: a React and Vite single-page app with prerendered metadata for every route, automated tests, scheduled health checks and a bot-protected contact form.',
    published: '2026-11-29',
    tags: ['React', 'Vite', 'SEO', 'Vercel'],
    blocks: [
      { type: 'p', text: 'My first portfolio went up between January and April 2021. The site you are reading now is its successor. This post covers both: what the first one set out to do, and how the current one is built and kept running.' },

      { type: 'h2', text: 'The first version' },
      { type: 'p', text: 'The 2021 site was a responsive portfolio built with React, Next.js and Tailwind CSS. It had three goals:' },
      { type: 'list', items: [
        'Responsive project and profile pages that work on a phone as well as a desktop.',
        'Metadata and page structure so search engines could understand it.',
        'Continuous deployment from GitHub to Vercel, so a push was a release.',
      ] },
      { type: 'p', text: 'Those three ideas are still the foundation. What changed is how far each one goes.' },

      { type: 'h2', text: 'One app, a real page for every route' },
      { type: 'p', text: 'The current site is a React single-page app built with Vite. A single-page app normally serves the same HTML for every address, which means search engines and link previews see the same title everywhere.' },
      { type: 'p', text: 'To fix that, the build runs a prerender step after Vite. It reads one list of route metadata and writes a separate HTML file for each route, with its own title, description, social preview tags, canonical link and structured data, plus a sitemap. Every case study and every post on this blog gets its own page that way, while the interface itself still loads on demand in the browser.' },

      { type: 'h2', text: 'Tests for a personal site' },
      { type: 'p', text: 'It may seem like overkill, but the site has an automated test suite: Node tests for the data, routes, components and server code, Python tests for the generated resume, and Playwright end-to-end tests for the case studies and other pages. When I added this blog, the tests checked that every post has a route, metadata and a working page before anything went live.' },
      { type: 'p', text: 'A portfolio is the one project every recruiter opens. A broken link there costs more than almost anywhere else.' },

      { type: 'h2', text: 'Watching it after it ships' },
      { type: 'p', text: 'Deployment is still continuous from GitHub to Vercel, as it was in 2021. What is new is what happens afterwards:' },
      { type: 'list', items: [
        'A GitHub Actions workflow checks the live site every five minutes, including whether the contact form, analytics and voice demo are configured, and can send an alert when something fails.',
        'A weekly security workflow runs a dependency audit and the security test suites, and a separate read-only script can audit the deployed site’s security setup.',
        'The contact form is protected against bots with Vercel BotID before a message is accepted.',
      ] },

      { type: 'h2', text: 'More than a list of projects' },
      { type: 'p', text: 'The first site described projects. This one tries to show them: case study pages with architecture and trade-offs, a live AI voice demo, verify links for every Anthropic certificate, and now this blog. Each was added the same way, as a feature with its own data, route and tests.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Give every route its own HTML metadata, even in a single-page app.',
        'Test a portfolio like a product; it is the one everyone opens.',
        'Shipping is not the end: check the live site on a schedule.',
      ] },
    ],
    links: [
      { label: 'Back to the portfolio', href: '/' },
      { label: 'See my experience', href: '/#experience' },
    ],
  },
  {
    slug: 'building-massage-booking-app',
    title: 'Building a native Android app for booking massage services',
    description: 'How I built a native Android app for discovering and booking massage services with Java, Kotlin and Firebase, and why appointment booking is a different problem from live ride booking.',
    published: '2026-11-29',
    tags: ['Android', 'Kotlin', 'Java', 'Firebase'],
    relatedCaseStudy: '/projects/mobile-booking',
    blocks: [
      { type: 'p', text: 'From May to September 2021 I built a native Android app for discovering and booking massage services. It is the earliest of the booking apps on this site, and the one that set the patterns I reused in Jolly Ride and later in Biyaheng Bali. The source code is private, so this post covers the design.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Discovering massage services.',
        'Scheduling and booking an appointment.',
        'Messaging inside the app.',
        'Sign-in, with booking data kept in sync in real time.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'Native Android interfaces, built with Java and Kotlin tooling.',
        'Firebase for authentication, messaging and real-time data.',
      ] },
      { type: 'p', text: 'Firebase covered the parts every booking app needs but that are not the product itself: accounts, live data and messaging. That left the work on the Android side, in the screens and flows people use to find a service and book it.' },

      { type: 'h2', text: 'Appointments are not rides' },
      { type: 'p', text: 'Booking a massage and booking a ride look alike, but they stress different things. A ride is about the next few minutes: where the driver is and when they arrive. An appointment is about a slot in the future: picking a service, choosing a time that works, and being sure the booking is held.' },
      { type: 'p', text: 'So the flows here centre on scheduling rather than live tracking. Real-time data still matters, because a booking made or changed on one side should show up on the other without a refresh, and messaging lets the customer and the provider sort out details without leaving the app.' },

      { type: 'h2', text: 'What carried forward' },
      { type: 'p', text: 'The next project, Jolly Ride, moved the same ideas to React Native so one codebase could serve both iOS and Android. Scheduling, live status and in-app messaging carried over almost unchanged; what changed was the platform and the focus on live trips.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Decide whether a booking is about a future slot or the next few minutes; the flows follow from that.',
        'Let a hosted backend handle accounts, real-time data and messaging, and spend the effort on the booking flows.',
        'The patterns from a first booking app carry into the next ones.',
      ] },
      { type: 'p', text: 'There is no public listing to link to, but the mobile booking case study covers this app alongside Jolly Ride.' },
    ],
    links: [
      { label: 'Read the mobile booking case study', href: '/projects/mobile-booking' },
      { label: 'Read: Building Jolly Ride', href: '/blog/building-jolly-ride-app' },
    ],
  },
  {
    slug: 'building-jolly-ride-app',
    title: 'Building Jolly Ride: designing a ride-booking app around its states',
    description: 'How I built the Jolly Ride booking app for iOS and Android with React Native and Supabase, why the screens were designed around trip states, and what moving from native Android to one cross-platform codebase changed.',
    published: '2026-11-29',
    tags: ['React Native', 'Supabase', 'iOS', 'Android'],
    relatedCaseStudy: '/projects/mobile-booking',
    blocks: [
      { type: 'p', text: 'From October 2021 to February 2022 I built Jolly Ride, a ride-booking app for iOS and Android, as its mobile developer. It came right after a native Android booking app for massage services. This post covers how it was put together and what I learned designing it.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Ride booking and scheduling.',
        'Live trip updates while a ride is active.',
        'Messaging within the app.',
        'Sign-in and account data.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'React Native and JavaScript, from one codebase for iOS and Android.',
        'Supabase for authentication and live application data.',
      ] },
      { type: 'p', text: 'Supabase gave the app sign-in and a Postgres database with real-time updates, without a separate backend to build first. When shipping to two platforms, that let the effort go into the booking flows themselves.' },

      { type: 'h2', text: 'Design around states, not screens' },
      { type: 'p', text: 'A ride-booking app is mostly a set of states: no ride yet, a ride scheduled for later, a ride in progress, a conversation with the other side. The same screen has to look and behave differently in each of them, and the user should always be able to tell which one they are in.' },
      { type: 'p', text: 'So I designed the mobile-first states for active trips, scheduling and messaging before the individual screens. With live data underneath, a status change on one side shows up on the other without the user having to refresh.' },

      { type: 'h2', text: 'From native Android to one codebase' },
      { type: 'p', text: 'Just before Jolly Ride, from May to September 2021, I built a massage-booking app natively for Android with Java and Kotlin, using Firebase for authentication, messaging and real-time data. That app reached Android users only.' },
      { type: 'p', text: 'Jolly Ride had to reach both iOS and Android. React Native let one JavaScript codebase cover both, while the booking ideas carried over: scheduling, live status and messaging work the same whether the booking is for a massage or a ride.' },
      { type: 'p', text: 'Those ideas came back later in Biyaheng Bali, a much larger ride, delivery and local-store service I wrote about separately.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'List the states a booking can be in before designing screens.',
        'Use a hosted backend with real-time data when the product, not the server, is the hard part.',
        'Booking patterns carry across domains: scheduling, live status and messaging.',
      ] },
      { type: 'p', text: 'The source code is private and there is no public listing to link to, but the mobile booking case study covers Jolly Ride alongside the massage-booking app.' },
    ],
    links: [
      { label: 'Read the mobile booking case study', href: '/projects/mobile-booking' },
      { label: 'Read: Building Biyaheng Bali', href: '/blog/building-oneride-balingasag' },
    ],
  },
  {
    slug: 'building-ecycle-hub',
    title: 'Building E-Cycle Hub: keeping e-waste collection status live with Go, WebSockets and webhooks',
    description: 'How E-Cycle Hub connects e-waste registration, pickup scheduling and collection status through a Go API on Neon serverless Postgres, with WebSockets and webhooks keeping every client up to date.',
    published: '2026-11-29',
    tags: ['Go', 'WebSockets', 'Webhooks', 'Neon Postgres'],
    relatedCaseStudy: '/projects/ecycle-hub',
    blocks: [
      { type: 'p', text: 'E-Cycle Hub is a web app for recycling electronic waste responsibly. I built it as a full-stack developer from March to July 2022, and it is live at ecyclehub.vercel.app. This post covers what it does and how it keeps collection status current for everyone involved.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'Old phones, chargers and appliances contain materials that should not end up in ordinary trash, but people rarely know where to take them. E-Cycle Hub gives them one place to learn about e-waste, find drop-off points, register what they are recycling and see the rewards they earn for it.' },
      { type: 'p', text: 'Behind that is a coordination problem. A request starts with a user, moves through collection, and changes status along the way. The user and the people handling collection need to see the same status at the same time.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Accounts and registration of e-waste, with categorization by type.',
        'Pickup scheduling and drop-off point information.',
        'Live collection status for each request.',
        'Rewards for recycling, plus guides on why e-waste matters.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'A Go backend exposing REST APIs.',
        'Neon serverless Postgres as the database.',
        'Responsive web interfaces built with Next.js and Vue.',
        'WebSockets and webhooks for status updates.',
      ] },

      { type: 'h2', text: 'Keeping status live' },
      { type: 'p', text: 'REST handles the ordinary actions: creating an account, registering items, scheduling a pickup. Status is different, because it changes on someone else’s side. If every screen had to keep asking the server whether anything had changed, users would either see stale status or the app would make a lot of wasted requests.' },
      { type: 'p', text: 'So status updates are pushed instead. WebSockets carry changes to the clients that are open, and webhooks notify other systems when a collection’s status changes. The REST API stays the way to make a change; the push channels are how everyone else hears about it.' },

      { type: 'h2', text: 'Why serverless Postgres' },
      { type: 'p', text: 'Neon gives the Go API a standard PostgreSQL database without a database server to run and maintain. For a project-sized app, that kept the operational side small while keeping relational data for users, requests and their statuses.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Use REST for the actions people take, and push for the changes they need to hear about.',
        'Give users and collectors one shared status instead of separate views of the same request.',
        'Choose managed infrastructure when the project does not need you running a database.',
      ] },
      { type: 'p', text: 'The app is live, and the case study has the architecture summary and stack.' },
    ],
    links: [
      { label: 'Open E-Cycle Hub', href: 'https://ecyclehub.vercel.app/', external: true },
      { label: 'Read the E-Cycle Hub case study', href: '/projects/ecycle-hub' },
    ],
  },
  {
    slug: 'building-filtra-coffee-pos',
    title: 'Building the Filtra Coffee POS: one workflow from checkout to reporting',
    description: 'How I built a point-of-sale system that store staff used every day for sales, payments, inventory and reporting, with a Go backend, Next.js and Vue interfaces, PostgreSQL and Docker, and what changed from my first café POS.',
    published: '2026-11-29',
    tags: ['Go', 'PostgreSQL', 'Docker', 'Point of sale'],
    relatedCaseStudy: '/projects/filtra-pos',
    blocks: [
      { type: 'p', text: 'From June to December 2023 I built the point-of-sale system for Filtra Coffee as a full-stack developer. It went into production, and store staff used it every day for sales, payments, stock control and reporting. The client’s source code is private, so this post covers the design rather than the code.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'A coffee shop’s day touches four things at once: the sale at the counter, the payment, the stock that sale uses up, and the numbers someone reviews at the end of the day. If those live in separate tools, staff end up re-entering the same information and the reports stop matching what actually happened.' },
      { type: 'p', text: 'So the goal was one operational workflow, not four separate features.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Checkout: the daily sales flow at the counter.',
        'Payments, recorded as part of the same sale.',
        'Inventory tracking, so stock levels follow what is sold.',
        'Sales reporting for reviewing the business.',
      ] },

      { type: 'h2', text: 'How it is built' },
      { type: 'list', items: [
        'A Go API as the backend for every module.',
        'Web interfaces built with Next.js and Vue.',
        'PostgreSQL for sales, payments, inventory and reporting data.',
        'Docker for deployment.',
      ] },
      { type: 'p', text: 'Keeping all four modules behind one API and one database is what makes them a single workflow. A sale, its payment and the stock change are written to the same place, and the reports read from that same data instead of from a separate copy.' },

      { type: 'h2', text: 'Why containers' },
      { type: 'p', text: 'I containerized the application so it could be deployed and maintained the same way every time. For a system staff rely on during opening hours, a setup that can be rebuilt from a known definition is easier to update and easier to recover than one configured by hand on a single machine.' },

      { type: 'h2', text: 'What changed from my first café POS' },
      { type: 'p', text: 'Filtra was my second point-of-sale system. The first, for Librewry Bistro in late 2022, was a PHP and MySQL application for orders, inventory and sales reporting, with role-based access for staff and administrators and a deliberately simple deployment.' },
      { type: 'p', text: 'For Filtra I moved to a Go backend, PostgreSQL and Docker, and added payments as a module of the same workflow. The core lesson carried over from the first project: design around the shift staff actually work, from first sale to closing report, rather than around separate screens.' },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Treat sales, payments, stock and reports as one workflow with one source of data.',
        'Put every module behind the same API so they cannot drift apart.',
        'Containerize anything people depend on during opening hours, so deploys are repeatable.',
      ] },
      { type: 'p', text: 'The Filtra case study has the architecture summary and stack.' },
    ],
    links: [
      { label: 'Read the Filtra case study', href: '/projects/filtra-pos' },
      { label: 'Read: Building OMJI internet billing', href: '/blog/building-omji-internet-billing' },
    ],
  },
  {
    slug: 'rooche-digital-client-dashboards',
    title: 'Three practices from building client dashboards at Rooche Digital',
    description: 'What I relied on while building dashboards and backend services for Rooche Digital clients: contract-first FastAPI services, row-level security with Supabase and Firebase, and preview deploys with pytest quality gates.',
    published: '2026-11-29',
    tags: ['FastAPI', 'Supabase', 'CI/CD', 'Dashboards'],
    blocks: [
      { type: 'p', text: 'From January to March 2026 I worked remotely as a full-stack developer at Rooche Digital Company, building client dashboards, web applications and the backend services behind them, plus internal tooling. The work spanned Python and JavaScript stacks: FastAPI and Node.js on the backend, and React, Next.js and Angular on the front end. The client projects are private, so instead of a case study, this post is about three practices that carried across all of them.' },

      { type: 'h2', text: '1. Write the API contract first' },
      { type: 'p', text: 'I built the backend services as FastAPI microservices, with Pydantic models validating every request and response. FastAPI turns those models into an OpenAPI description of each REST endpoint, so the documentation is generated from the same code that does the validation and cannot quietly drift away from it.' },
      { type: 'p', text: 'That matters most when the front end and the backend are built in parallel. The front end can work against the documented contract before the endpoint is finished, and a request that does not match the contract is rejected with a clear error instead of failing somewhere deeper. I also built GraphQL endpoints alongside the REST APIs.' },

      { type: 'h2', text: '2. Put access rules in the database' },
      { type: 'p', text: 'The dashboards were multi-user. I integrated Firebase and Supabase for authentication, and used row-level security so the database itself decides which rows each user may read or change.' },
      { type: 'p', text: 'With row-level security, a forgotten check in one API route cannot leak another customer’s data, because the rule lives below every route. The same setup gave the dashboards real-time sync between users, and I added WebSocket and webhook integrations so dashboards updated live when data changed elsewhere.' },

      { type: 'h2', text: '3. Let every change prove itself before it merges' },
      { type: 'p', text: 'I maintained CI/CD pipelines across GitLab, Buddy and Bitbucket. Each followed the same idea:' },
      { type: 'list', items: [
        'Preview deployments, so changes could be checked in a real environment before release.',
        'pytest quality gates, so a change that broke the tests could not be merged.',
      ] },
      { type: 'p', text: 'Preview deploys also open review up to people who do not read code: they open a link instead of a diff.' },

      { type: 'h2', text: 'The stack' },
      { type: 'list', items: [
        'Python with FastAPI, Pydantic and pytest, plus Node.js services.',
        'React, Next.js and Angular dashboards.',
        'PostgreSQL, Firebase and Supabase.',
        'REST with OpenAPI, GraphQL, WebSockets and webhooks.',
        'Docker, with CI/CD on GitLab, Buddy and Bitbucket.',
      ] },

      { type: 'h2', text: 'The short version' },
      { type: 'list', items: [
        'Generate API documentation from the code that validates requests, so the two cannot disagree.',
        'Enforce data access in the database, not only in the API.',
        'Give every change a preview link and a test gate before it can merge.',
      ] },
      { type: 'p', text: 'You can see this role alongside the rest of my work in the experience section of this site.' },
    ],
    links: [
      { label: 'See my experience', href: '/#experience' },
      { label: 'Read: Building the Zalio CRM', href: '/blog/building-zalio-crm' },
    ],
  },
  {
    slug: 'building-omji-internet-billing',
    title: 'Building OMJI: internet access and billing for cafes, hotspots and small ISPs',
    description: 'How the OMJI billing system handles prepaid sessions, vouchers, per-station usage and reports, and how it talks to MikroTik routers across branches through a WireGuard hub without exposing them to the internet.',
    published: '2026-11-29',
    tags: ['Billing', 'MikroTik', 'WireGuard', 'Node.js'],
    relatedCaseStudy: '/projects/omji-billing',
    blocks: [
      { type: 'p', text: 'OMJI is an internet access and billing system for internet cafes, hotspots and small internet service providers. I built it as OMJI’s founding engineer, with the main build running from April to June 2026. This post covers what it does and how it connects a web app to the network equipment in each branch.' },

      { type: 'image', src: '/projects/omji-billing/showcase.webp', alt: 'Promotional concept preview of the OMJI Internet Access & Billing System', caption: 'Promotional concept with illustrative data, not a production screenshot.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'An internet operator has to manage customer sessions, prepaid vouchers, billing, the stations or PCs people use, and reports on all of it. OMJI brings those into one system that the staff at the counter can run from a browser or a tablet.' },

      { type: 'h2', text: 'What it does' },
      { type: 'list', items: [
        'Time-based billing: prepaid sessions with per-minute charging, backed by a usage ledger.',
        'Vouchers: batches of printable voucher codes for walk-in customers.',
        'Station management: usage and revenue tracked per PC.',
        'Plan changes and billing operations for subscribers.',
        'Reports: daily and weekly revenue, peak hours and top users.',
        'Role-based access with per-account permissions, including a dedicated accounting role.',
      ] },

      { type: 'h2', text: 'Talking to the routers' },
      { type: 'p', text: 'The billing system has to control real network access, not just record it. OMJI connects to MikroTik routers through the RouterOS API, which powers the captive portal and authenticates customers when they start a session.' },
      { type: 'p', text: 'A small Go agent runs on the client PCs to support per-station tracking.' },

      { type: 'h2', text: 'Reaching many branches safely' },
      { type: 'p', text: 'An operator with several branches has routers in different places, on different connections. Opening each router’s management API to the internet would be the easy fix and a serious security risk.' },
      { type: 'p', text: 'Instead, OMJI uses a VPN hub written in Go. Each branch router connects out to the hub over WireGuard, and the backend reaches the routers through a relay on the hub secured with mutual TLS. The routers’ management ports are never exposed publicly, and every branch joins the same hub.' },

      { type: 'h2', text: 'Shipping it repeatably' },
      { type: 'p', text: 'Small operators do not have a DevOps team, so deployment has to be simple and predictable:' },
      { type: 'list', items: [
        'The whole stack runs with Docker Compose.',
        'Database changes ship as SQL migrations written to be safe on a live database, and the backend applies pending migrations on start-up before it serves any traffic.',
        'The web admin is joined by a cross-platform mobile app built with Expo.',
      ] },

      { type: 'h2', text: 'The stack' },
      { type: 'list', items: [
        'Node.js and TypeScript for the backend services.',
        'Go for the PC agent and the WireGuard VPN hub.',
        'MikroTik RouterOS API for captive portal and access control.',
        'WireGuard and mutual TLS for multi-branch connectivity.',
        'A SQL database with versioned migrations, deployed with Docker Compose.',
      ] },

      { type: 'h2', text: 'What I would tell another team' },
      { type: 'list', items: [
        'Bill from a usage ledger, not from a running total, so every charge can be traced back to the session that caused it.',
        'Never expose network equipment just to manage it. Have devices connect out to a hub you control.',
        'Make migrations safe to re-run and apply them before serving traffic, so a deploy cannot leave the app and the database out of step.',
        'Give finance staff their own role with only the permissions they need.',
      ] },
      { type: 'p', text: 'You can visit the public OMJI website or read the case study on this site.' },
    ],
    links: [
      { label: 'Visit omji-net.com', href: 'https://www.omji-net.com/', external: true },
      { label: 'Read the OMJI billing case study', href: '/projects/omji-billing' },
      { label: 'Read: Building Biyaheng Bali', href: '/blog/building-oneride-balingasag' },
    ],
  },
  {
    slug: 'modernising-super-deal-lending-platform',
    title: 'Modernising a regulated lending platform at Super Deal',
    description: 'Two years on an Australian fintech lending platform: building lending web and mobile apps, moving Go and Node.js services to .NET, and automating partner feeds, webhooks and reconciliation on AWS Lambda.',
    published: '2026-11-29',
    tags: ['Fintech', '.NET', 'AWS Lambda', 'Migration'],
    relatedCaseStudy: '/projects/fintech-lending',
    blocks: [
      { type: 'p', text: 'From January 2024 to December 2025 I worked remotely as a full-stack developer for Super Deal, an Australian fintech lending platform. The work had two sides: building the lending web and mobile applications customers use, and helping modernise the services behind them as part of a major data and platform migration. The source code is private, so this post focuses on the shape of the work rather than its internals.' },

      { type: 'h2', text: 'Building the lending applications' },
      { type: 'p', text: 'I developed lending web and mobile applications, with Vue.js interfaces that talk to Node.js and C#/.NET services through REST APIs.' },

      { type: 'h2', text: 'Moving services to .NET' },
      { type: 'p', text: 'The platform had services written in Go and Node.js. Part of the migration was standardising those services on .NET. I developed C#/.NET microservices as part of that work.' },
      { type: 'p', text: 'A migration like this is not only a rewrite. The work crossed boundaries between services and with partner systems, so it had to account for every interface involved: JSON-RPC, WebSockets, webhooks, partner feeds and even email parsing.' },

      { type: 'h2', text: 'Automating partner and banking workflows' },
      { type: 'p', text: 'A lending platform exchanges a lot of data with banks and partners. I built AWS Lambda workflows for those third-party integrations:' },
      { type: 'list', items: [
        'Processing partner data feeds.',
        'Webhooks for banking and loan events.',
        'Event-driven integrations between services.',
        'Reconciliation and reporting automation, so records on both sides can be checked against each other.',
      ] },

      { type: 'h2', text: 'Making the platform safer to change' },
      { type: 'p', text: 'In a regulated product, how you ship matters as much as what you ship. Alongside the migration, the delivery standardised how services behave and how changes reach production:' },
      { type: 'list', items: [
        'Standardised logging and error handling across services.',
        'Automated tests.',
        'Staged deployments through CI/CD.',
        'Rollback support, so a bad release can be undone quickly.',
      ] },

      { type: 'h2', text: 'The stack' },
      { type: 'list', items: [
        'Vue.js interfaces for the lending applications.',
        'C#/.NET services, alongside the Go and Node.js services being migrated.',
        'AWS Lambda for integration and automation workflows.',
        'PostgreSQL, REST APIs, JSON-RPC and WebSockets.',
      ] },

      { type: 'h2', text: 'What I would tell another team' },
      { type: 'list', items: [
        'Standardise logging and error handling early in a migration. It is much easier to compare an old service with its replacement when both report problems the same way.',
        'List every interface a service touches, including the unglamorous ones like partner feeds and email parsing, before you move it.',
        'Automate reconciliation. When money is involved, a scheduled check that both sides agree is worth more than a manual audit.',
        'Ship in stages with a rollback ready. In finance, being able to undo a release quickly is part of the feature.',
      ] },
      { type: 'p', text: 'You can read a summary of this work in the fintech lending case study on this site.' },
    ],
    links: [
      { label: 'Read the fintech lending case study', href: '/projects/fintech-lending' },
      { label: 'See my experience', href: '/#experience' },
    ],
  },
  {
    slug: 'building-zalio-crm',
    title: 'Building the Zalio CRM: one inbox for every gym lead',
    description: 'How the Zalio CRM module joins SMS, WhatsApp, email, web forms, phone calls and AI voice enquiries into one lead record, with response-time alerts, duplicate handling, bookings and retention workflows.',
    published: '2026-11-29',
    tags: ['CRM', 'Next.js', 'Realtime', 'Integrations'],
    relatedCaseStudy: '/projects/zalio-crm',
    blocks: [
      { type: 'p', text: 'Zalio is a modular operations platform for gyms, covering CRM, member retention, campaigns, memberships and analytics. I was the lead engineer on its CRM module, with more than 2,000 commits. This post covers what that module does and the engineering problems behind it.' },

      { type: 'image', src: '/projects/zalio.webp', alt: 'Zalio public product website', caption: 'The public Zalio product website. The CRM itself is private, so its interface is not shown here.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'Gym teams handle enquiries, follow up with leads, book appointments and try to keep members from leaving. Those enquiries arrive by SMS, WhatsApp, email, web forms and phone calls. When each channel lives in a different tool, it is easy for a lead to wait too long for a reply, or to be contacted twice by two people who did not know about each other.' },

      { type: 'h2', text: 'One inbox for every channel' },
      { type: 'p', text: 'The centre of the module is an omnichannel inbox. SMS, WhatsApp and email conversations sit side by side, attached to the lead they belong to, and the inbox updates in real time so the whole team sees new messages as they arrive.' },
      { type: 'p', text: 'On top of that sit response-time SLA alerts: if a lead has waited longer than the team’s target for a reply, the CRM flags it, so slow responses get noticed before the lead goes cold.' },

      { type: 'h2', text: 'Keeping one record per person' },
      { type: 'p', text: 'The same person can message on WhatsApp, fill in a form and then call. Without care, that becomes three leads. The CRM deduplicates incoming leads and gives the team a merge workflow for combining records that belong to the same person.' },
      { type: 'p', text: 'Web forms come in through webhooks, and webhook providers can deliver the same submission more than once. The form webhooks are replay-safe, so a repeated delivery does not create a duplicate lead. Form submissions are also connected to Meta conversion events, so ad performance can be measured against real enquiries.' },

      { type: 'h2', text: 'Calls, bookings and the AI voice agent' },
      { type: 'list', items: [
        'Browser calling through Twilio, so staff can call a lead straight from the CRM.',
        'Google Calendar bookings, so an appointment can be made from the same screen as the conversation.',
        'Consent-safe intake of enquiries from Alex, the AI voice agent, so phone enquiries land in the same inbox as every other lead.',
      ] },
      { type: 'p', text: 'I wrote about how Alex itself works in a separate post.' },

      { type: 'h2', text: 'Retention, not just leads' },
      { type: 'p', text: 'A gym’s CRM does not stop at signing someone up. The module includes a form builder, campaigns, and retention and reactivation workflows for following up with existing and former members.' },

      { type: 'h2', text: 'The stack' },
      { type: 'list', items: [
        'Next.js 16 and React 19 for the CRM application.',
        'PostgreSQL for lead, conversation and booking data.',
        'Twilio for calling, and Google Calendar for bookings.',
        'Playwright for end-to-end tests of the workflows.',
      ] },

      { type: 'h2', text: 'What I would tell another team' },
      { type: 'list', items: [
        'Model the person first and the channel second. Every message, call, form and booking should hang off one lead record.',
        'Assume webhooks will be delivered more than once, and make every handler safe to replay.',
        'Detect duplicates automatically, and give the team a simple way to merge records.',
        'Measure response time inside the tool the team already uses, so a slow reply is visible while it can still be fixed.',
      ] },
      { type: 'p', text: 'The CRM source code is private, but you can take the public Zalio product tour or read the full case study on this site.' },
    ],
    links: [
      { label: 'Take the Zalio product tour', href: 'https://zalio.ai/', external: true },
      { label: 'Read the Zalio CRM case study', href: '/projects/zalio-crm' },
      { label: 'Read: How I built Alex', href: '/blog/building-alex-ai-voice-agent' },
    ],
  },
  {
    slug: 'building-oneride-balingasag',
    title: 'Building Biyaheng Bali: rides, deliveries and local stores in one app for Balingasag',
    description: 'How Biyaheng Bali brings motorcycle rides, parcel delivery, ride sharing and local-store orders into one service: a React Native app, a Go and Gin API, PostgreSQL, and WebSocket rider tracking.',
    published: '2026-11-29',
    tags: ['Mobile', 'React Native', 'Go', 'Real-time tracking'],
    relatedCaseStudy: '/projects/oneride',
    blocks: [
      { type: 'p', text: 'Biyaheng Bali is a transport and errands service for Balingasag, a town in Misamis Oriental. Its customer app is live on Google Play. I started building it in April 2026, and my work connects the mobile apps with the API, the web clients and the administrative tools behind them. This post explains how the pieces fit together.' },

      { type: 'h2', text: 'One app instead of four' },
      { type: 'p', text: 'Passengers, riders, families and local stores need transport, parcel delivery, scheduled pickups and local shopping. Biyaheng Bali puts all of that into one service:' },
      { type: 'list', items: [
        'Pasundo: book a motorcycle ride.',
        'Pasugo: send a parcel or have something delivered.',
        'Pasabay: share a ride.',
        'Local-store orders: browse nearby stores and order for delivery.',
      ] },
      { type: 'p', text: 'Each service has the same basic needs: an address on a map, a fare, a rider, a trip that changes state, and a record the customer can come back to. That shared shape is what makes it practical to run them as one platform.' },

      { type: 'h2', text: 'What customers and riders see' },
      { type: 'p', text: 'These eight official Google Play screenshots show customer and rider workflows: service discovery, fare review, rider selection, PIN verification, trip tracking, parcel details, store checkout and the rider request console. Demonstration accounts and example values are shown; these are published product screens, not evidence of a live trip or completed sale.' },
      { type: 'screens' },

      { type: 'h2', text: 'The architecture' },
      { type: 'list', items: [
        'React Native and Expo for the customer and rider apps.',
        'React and TypeScript for the web and administrative clients.',
        'A Go and Gin API as the single backend for every client.',
        'PostgreSQL with GORM for the data layer.',
        'OTP and JWT for sign-in and authentication.',
        'Maps for addresses and routes, and WebSockets for live rider tracking.',
      ] },
      { type: 'p', text: 'Every client, from the customer app to the admin dashboard, talks to the same API. That keeps the business rules for bookings, fares and orders in one place instead of copying them into each app.' },

      { type: 'h2', text: 'Keeping live tracking tied to the trip' },
      { type: 'p', text: 'The hardest part of a service like this is that rides, deliveries, scheduled pickups and store orders all run through customer, rider, store and admin workflows at once. Live tracking and distance-based fares have to stay connected to the trip they belong to.' },
      { type: 'p', text: 'Rider locations travel over WebSockets, so the customer’s map updates while the trip is in progress, without the app repeatedly asking the server for new positions. Fares are estimated from distance before the customer books, and bookings can also be scheduled ahead or set to recur.' },

      { type: 'h2', text: 'Everything around the trip' },
      { type: 'p', text: 'A trip is only one part of running the service. The platform also covers:' },
      { type: 'list', items: [
        'Multiple payment methods.',
        'Ratings after a trip or order.',
        'An SOS feature for safety.',
        'Rider and store operations, plus dashboards for the people running the service day to day.',
      ] },

      { type: 'h2', text: 'What I would tell another team' },
      { type: 'list', items: [
        'If several services share the same shape (a map, a fare, a rider and a status), build that shape once and let each service add only what is different.',
        'Put one API in front of every client, so the mobile apps and the admin tools can never disagree about the rules.',
        'Treat live tracking as part of the trip lifecycle, not a separate feature bolted on top.',
        'The operations side (rider, store and admin tools) is as much of the product as the customer app.',
      ] },
      { type: 'p', text: 'The current app name and these published screenshots were checked against the official Google Play listing on 3 December 2026. You can open the listing or read the full case study on this site.' },
    ],
    links: [
      { label: 'Get Biyaheng Bali on Google Play', href: 'https://play.google.com/store/apps/details?id=com.oneridebalingasag.app&hl=en', external: true },
      { label: 'Read the Biyaheng Bali case study', href: '/projects/oneride' },
      { label: 'Visit the Biyaheng Bali website', href: 'https://landing-oneride.vercel.app/', external: true },
    ],
  },
  {
    slug: 'building-alex-ai-voice-agent',
    title: 'How I built Alex, an AI voice agent that answers real phone calls',
    description: 'The architecture behind Alex and the Hasti callback demo: Twilio SIP, LiveKit Agents and GPT-Live, a restart-safe call queue, consent-aware intake and a durable handoff to the CRM.',
    published: '2026-11-29',
    tags: ['AI voice', 'LiveKit', 'Twilio SIP', 'CRM integration'],
    relatedCaseStudy: '/projects/alex-hasti',
    blocks: [
      { type: 'p', text: 'Alex is the AI voice agent behind the callback demo on hasti.com.au. You leave your number, your phone rings, and you talk to an AI receptionist that can answer questions, collect your details and pass the enquiry on to the business. This post walks through how that works, from the first SIP message to the record that lands in the CRM.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'Businesses need a first response that can answer an enquiry, collect the caller’s details and hand the next step to their CRM, even when nobody on the team is free to pick up the phone. The enquiry then has to land in the same place as every other lead, or it gets forgotten.' },

      { type: 'h2', text: 'The stack' },
      { type: 'p', text: 'Alex runs on a self-hosted voice runtime that I built. These are the main pieces:' },
      { type: 'list', items: [
        'Twilio SIP trunk for real phone numbers and the public telephone network.',
        'LiveKit Agents as the real-time voice runtime that holds each call session.',
        'OpenAI GPT-Live for the conversation itself.',
        'Python for the agent and call operations, with n8n for workflow automation.',
      ] },
      { type: 'p', text: 'The voice path is simple to describe: Twilio SIP → LiveKit Agents → GPT-Live. The work is in everything around it.' },

      { type: 'h2', text: 'Anatomy of a real call' },
      { type: 'p', text: 'Here is the signalling timeline from a real outbound test call, with phone numbers, IP addresses and credentials removed.' },
      { type: 'callFlow' },
      { type: 'p', text: 'Two details matter here. First, Alex offers G.722 HD audio, but the phone network answered with PCMU (G.711), so the agent has to work well on ordinary narrowband phone audio, not just a clean browser microphone. Second, ten of the first fifteen seconds were ringing. As soon as media starts, Alex opens with a researched question instead of a long scripted greeting.' },

      { type: 'h2', text: 'Keeping calls reliable' },
      { type: 'p', text: 'A demo call is easy. A queue of calls that keeps going when things fail is the real job.' },
      { type: 'list', items: [
        'Restart-safe call queue: queued calls survive a process restart, and the queue can be paused and resumed without losing its place.',
        'Voicemail detection is deliberately conservative.',
        'Transfers and recordings are part of the call lifecycle, not bolted on afterwards.',
      ] },

      { type: 'h2', text: 'The public callback experience' },
      { type: 'p', text: 'Anyone on the internet can request a call from Hasti, which makes it a target for abuse. The callback flow is guarded before a single call is placed:' },
      { type: 'list', items: [
        'Callback requests are verified.',
        'Consent is captured before the enquiry is handed to the CRM.',
        'Per-IP rate limits stop the form being used to spam phone numbers.',
        'During the call, the page shows live call status and captions, and the visitor can hang up from the browser at any time.',
      ] },

      { type: 'h2', text: 'Handing the enquiry to the CRM' },
      { type: 'p', text: 'The call only matters if the business can act on it. Each enquiry goes into a durable outbox before it is sent on to the CRM, so a temporary CRM or network failure delays the handoff instead of losing the lead.' },
      { type: 'p', text: 'After the call, an operator sees a call summary that cites the transcript, so every claim in the summary can be checked against what the caller actually said. Follow-up emails go out with reply tracking. The Zalio CRM takes Alex’s voice enquiries alongside its SMS, WhatsApp, email and form leads.' },

      { type: 'h2', text: 'What I would tell another team' },
      { type: 'list', items: [
        'Design for restarts from day one. A voice queue that forgets its calls when a process dies is not production-ready.',
        'Keep evidence. Summaries that cite the transcript are far easier to trust and audit than free-form AI notes.',
        'When the AI talks to the public, put verification, consent and rate limits in place before the first real call.',
        'Hand off durably. An outbox between the voice system and the CRM turns outages into delays rather than lost leads.',
      ] },
      { type: 'p', text: 'You can try the callback yourself on hasti.com.au, read the full case study, or listen to the recorded demos in the Voice Studio on this site.' },
    ],
    links: [
      { label: 'Try the Hasti callback demo', href: 'https://hasti.com.au/', external: true },
      { label: 'Read the Alex / Hasti case study', href: '/projects/alex-hasti' },
      { label: 'Listen in the Voice Studio', href: '/#voice-demo' },
    ],
  },
]

const wordsIn = (post) => post.blocks.flatMap((block) => block.text ? [block.text] : block.items || []).join(' ').split(/\s+/).filter(Boolean).length

export const readingMinutes = (post) => Math.max(1, Math.round(wordsIn(post) / 220))

export const formatPostDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const findPost = (slug) => blogPosts.find((post) => post.slug === slug) || null
