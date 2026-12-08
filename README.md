<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f2027,50:203a43,100:2c5364&height=190&section=header&text=Yared%20Wubie&fontSize=54&fontColor=ffffff&fontAlignY=36&desc=Senior%20Golang%20Backend%20Developer&descSize=19&descAlignY=58" alt="Yared Wubie, Senior Golang Backend Developer" width="100%" />

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=20&duration=3000&pause=900&color=00ADD8&center=true&vCenter=true&width=640&height=40&lines=Go+microservices+at+10k%2B+requests+per+minute;Payments%3A+Stripe%2C+ePay%2C+Telebirr%2C+CBE%2C+StarPay;Offline-first+Flutter+apps;Docker%2C+Kubernetes%2C+Prometheus%2C+Grafana" alt="Go microservices, payment integrations with Stripe, ePay, Telebirr, CBE and StarPay, offline-first Flutter apps, and the infrastructure they run on" />

**Senior Golang Backend Developer** · Microservices · Flutter · Full Stack · DevOps

Addis Ababa, Ethiopia (UTC+3) · Open to international remote roles

<a href="https://www.linkedin.com/in/yared-wubie-3ababa297/"><img src="https://img.shields.io/badge/LinkedIn-Yared%20Wubie-0A66C2?style=for-the-badge" alt="LinkedIn: Yared Wubie" /></a>
<a href="mailto:yaredwu02@gmail.com"><img src="https://img.shields.io/badge/Email-yaredwu02%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email: yaredwu02@gmail.com" /></a>
<a href="https://portfolio-v001-beige.vercel.app"><img src="https://img.shields.io/badge/Portfolio-Visit%20site-203A43?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" /></a>

</div>

## About me

I am a backend engineer with 5 years of experience building production systems in Go: microservices, concurrent data pipelines, payment integrations, and the infrastructure they run on. I currently build backend services at Technolab Interactive PLC. Before that I spent over two years at Kifiya Financial Technology, moving from Mobile Developer to Full Stack Developer to Lead Developer.

- **Backend first:** Go (Gin, Fiber, GORM), PostgreSQL, Redis, Kafka, RabbitMQ, REST and gRPC, WebSockets.
- **Payments:** Stripe, ePay, Telebirr, CBE, and StarPay integrations, with wallets, escrow, refunds, and payouts built around them.
- **Full product delivery:** Flutter mobile apps with offline-first storage, and Next.js and React frontends.
- **Deployment and operations:** Docker, Nginx, systemd, Kubernetes, AWS, with Prometheus and Grafana monitoring.
- **Domains:** fintech, logistics, ride-hailing, travel, booking, and insurance.

## Results

| Result | Where it came from |
| --- | --- |
| **65% faster API responses** | Go microservices for a Partner Relationship Management (PRM) platform |
| **10k+ requests per minute** | Loan data processing service built with Gin and GORM |
| **500k+ records processed daily** | Redis caching with gzip compression, retries with exponential backoff, and scheduled jobs |
| **Data sync cut from hours to minutes** | Concurrent bank API fetches with goroutines and WaitGroups |
| **Tender processing cut from 14 days to 3** | B2B Tender Management System with real-time chat and multi-level approvals |

## Payment integrations

Payments are the part of backend work I do most often. I have integrated international and Ethiopian providers into production systems, on both the paying-in and paying-out side.

| Provider | What I built | Used in |
| --- | --- | --- |
| **Stripe** | Checkout, webhooks, and refunds | Travel marketplace |
| **ePay Ethiopia** | Checkout, signed webhooks, payment reconciliation, and merchant account onboarding | Travel marketplace, booking platform |
| **Telebirr** | In-app payments and payment notifications | Ride-hailing platform |
| **CBE (Commercial Bank of Ethiopia)** | CBE Birr mini-app payments and wallet top-ups from the bank | Logistics platform, ride-hailing platform |
| **StarPay** | Wallet top-ups with signed callbacks and payment verification | Ride-hailing platform |

What I build around the providers:

- **Money that is counted once:** wallet credits are idempotent, so a provider callback delivered many times is credited a single time. I cover this with concurrency tests against a real PostgreSQL database.
- **Wallets and ledgers:** driver and provider wallets, escrow that holds funds until a booking is completed or disputed, platform fee splits, and refunds.
- **Payouts:** withdrawal requests, payout accounts, and scheduled automatic payouts.
- **Multi-currency:** USD bookings charged in ETB at an exchange rate locked on the booking.

## Tech stack

<div align="center">

<img src="https://skillicons.dev/icons?i=go,ts,js,dart,kotlin,nodejs,express,nestjs,nextjs,react,tailwind,flutter,firebase&perline=13" alt="Go, TypeScript, JavaScript, Dart, Kotlin, Node.js, Express, NestJS, Next.js, React, Tailwind CSS, Flutter, Firebase" />

<img src="https://skillicons.dev/icons?i=postgres,mongodb,redis,kafka,rabbitmq,docker,kubernetes,nginx,aws,prometheus,grafana,linux,githubactions&perline=13" alt="PostgreSQL, MongoDB, Redis, Kafka, RabbitMQ, Docker, Kubernetes, Nginx, AWS, Prometheus, Grafana, Linux, GitHub Actions" />

</div>

| Area | Tools |
| --- | --- |
| **Languages** | Go, TypeScript, JavaScript, Dart, SQL, Kotlin |
| **Backend** | Gin, Fiber, GORM, goroutines and WaitGroups, Node.js, Express, NestJS, REST, gRPC, WebSockets, Swagger/OpenAPI |
| **Data and messaging** | PostgreSQL, MongoDB, Redis (cache, sessions, rate limiting), Kafka, RabbitMQ |
| **Mobile** | Flutter (Bloc, GetX, Provider), sqflite, Hive, Google Maps, Kotlin MethodChannel bridges |
| **Frontend** | Next.js, React, Tailwind CSS, Zustand |
| **Auth** | JWT, Firebase Auth, Google, Apple and Facebook login, SMS OTP, role-based access control |
| **Payments** | Stripe, ePay Ethiopia, Telebirr, CBE and CBE Birr, StarPay, wallets, escrow, payouts |
| **DevOps and cloud** | Docker Compose, Kubernetes and Helm, Nginx, systemd, AWS (EKS, ECR, EC2, S3, RDS), GitHub Actions, Linux |
| **Observability** | Prometheus, Grafana dashboards and alerts, health checks, audit logging |

## Production work

These are company and client systems, so the source code is private. I am happy to walk through the architecture and my part in each one.

**Logistics and fleet management platform**<br />
`Go` `Gin` `GORM` `PostgreSQL` `React` `Flutter` `Docker` `Nginx`

- Multi-sided platform (admin, corporate, branch, owner, driver) covering contracts, dispatch, GPS tracking, fuel, and revenue.
- CBE Birr payments through an in-app mini-app, with payment receipts.
- Flutter driver and owner apps with background GPS, live maps, and bilingual Amharic/English PDF contracts.
- Deployed with Docker, Nginx, and systemd, with Prometheus and Grafana monitoring, audit logging, rate limiting, and role-based access.

**Travel marketplace backend**<br />
`Go` `PostgreSQL` `Redis` `Kafka` `Stripe` `ePay` `Firebase`

- Stripe and ePay payments for tours, guides, and lodging: checkout, webhooks, refunds, and automatic reconciliation of payments whose webhook never arrived.
- Escrow and provider wallets with platform fee splits, withdrawal requests, and Telebirr, M-Pesa, and CBE payout methods.
- Real-time WebSocket chat with FCM push as a fallback, and Google, Apple, and Facebook login.
- Kafka pipelines for audit and notifications, fraud detection, QR check-in, and admin moderation.

**Ride-hailing platform**<br />
`Go` `Gin` `GORM` `PostgreSQL` `Redis` `WebSockets` `Flutter (BLoC)` `Kubernetes`

- Driver-matching engine that scores distance, ETA, acceptance rate, rating, cancellations, location freshness, and demand against supply.
- Driver wallet with top-ups through Telebirr, CBE, and StarPay, and a platform fee deducted automatically when a ride completes.
- Real-time driver tracking and ride dispatch over WebSockets with FCM push, plus a 30-second dispatch and retry scheduler.
- Ride products beyond the basic trip: corporate rides with billing and PDF invoices, hourly rental, booking for someone else, referrals, and SOS with emergency contacts.
- Admin back office with role-based permissions, a platform event log, audit logging, and rate limiting.
- Passenger and driver Flutter apps with map booking and foreground location.
- GitHub Actions for build, tests, and staging deploys. Docker Compose and Helm deployments, with Grafana dashboards for API latency and dispatch metrics.

**Salon and spa booking platform**<br />
`Go` `PostgreSQL` `Redis` `Kafka` `ePay` `Firebase`

- Provider onboarding with KYC, staff scheduling, and an escrow ledger that holds funds until completion or dispute.
- ePay payments with advance and remaining-balance instalments, multi-service orders paid in one checkout, and pay links sent by SMS so someone else can pay for a booking.
- Merchant account onboarding through ePay Connect, provider wallets, configurable platform fees, and scheduled automatic payouts.
- Social login, FCM push, Kafka notifications, and Redis rate limiting and sessions.

**PRM Loan Analytics: fintech microservice**<br />
`Go` `Gin` `GORM` `PostgreSQL` `Redis` `AWS`

- Concurrent bank API fetches that cut data sync from hours to minutes.
- Redis analytics over 500k+ daily records, with per-bank fallback.
- Custom query engine (bank, organisation, region, gender, product) and CI/CD to AWS ECR and EC2.

**COSAP: community savings group platform**<br />
`Node.js` `Express` `Sequelize` `PostgreSQL` `Flutter (GetX)` `AWS`

- Savings group (VSLA) platform for meetings, attendance, savings, loans, repayments, and group financial analytics.
- Offline Flutter app with a local queue that syncs when a meeting closes.

## Open source

| Repository | What it does | Stack |
| --- | --- | --- |
| [universal-auth-ms](https://github.com/yarie4481/universal-auth-ms) | Self-hosted authentication microservice with a stable REST API for any client. Hexagonal architecture, JWT with JWKS, per-application Google and GitHub OAuth, AES-256-GCM secret encryption, and a Next.js admin console. | NestJS, TypeScript, Prisma, PostgreSQL, Docker |
| [go-gym-backend](https://github.com/yarie4481/go-gym-backend) | Gym management API: members, plans, memberships, classes, attendance, and payments, with a Prometheus and Grafana monitoring stack. | Go, Gin, GORM, PostgreSQL, Docker Compose |
| [gym-frontend](https://github.com/yarie4481/gym-frontend) | Web dashboard for the gym management API. [Live demo](https://gym-frontend-yared2.vercel.app) | Next.js, React, TypeScript, Tailwind CSS |
| [goscraper](https://github.com/yarie4481/goscraper) | Go module that extracts page metadata, links, and images, and reports word count and reading time. | Go |
| [ethiopian_calendar_picker](https://github.com/yarie4481/ethiopian_calendar_picker) | Flutter date picker for the Ethiopian calendar, with Amharic labels and conversion to and from Gregorian dates. | Flutter, Dart |
| [amharic-caller-announcer](https://github.com/yarie4481/amharic-caller-announcer) | Android app that announces incoming callers in Amharic using text-to-speech. | Flutter, Kotlin |

## GitHub activity

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=yarie4481&theme=dark&hide_border=true" />
  <img src="https://streak-stats.demolab.com?user=yarie4481&theme=default&hide_border=true" alt="GitHub contribution totals and streak for yarie4481" />
</picture>

</div>

More than 3,400 contributions since December 2023: 210 in 2024, 1,402 in 2025, and 1,792 in 2026 (as of 7 December 2026). About 98% of my contributions in the last 12 months went to private company and client repositories, so the public repositories above are a small part of the work.

## Experience

| Role | Company | Period |
| --- | --- | --- |
| Senior Golang Backend Developer | Technolab Interactive PLC | Apr 2026 – Present |
| Lead Developer | Kifiya Financial Technology PLC | Oct 2025 – Mar 2026 |
| Full Stack Developer | Kifiya Financial Technology PLC | Dec 2024 – Sep 2025 |
| Mobile Developer | Kifiya Financial Technology PLC | Dec 2023 – Nov 2024 |
| Full Stack Developer | Beta Tech-Hub and Solutions | 2021 – 2023 |
| Full Stack, Mobile and DevOps Engineer | Freelance (remote) | 2022 – Present |

**Education and certifications**

- B.Sc. in Information Technology, Aksum University (2016 – 2020)
- CCNA Certification, Addis Ababa University (2024)
- MERN Stack Certification, SAGE Training Institute (2023)

## Contact

I am open to senior backend and full stack roles with international teams, working remotely from UTC+3.

- Email: [yaredwu02@gmail.com](mailto:yaredwu02@gmail.com)
- LinkedIn: [linkedin.com/in/yared-wubie-3ababa297](https://www.linkedin.com/in/yared-wubie-3ababa297/)
- Portfolio: [portfolio-v001-beige.vercel.app](https://portfolio-v001-beige.vercel.app)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f2027,50:203a43,100:2c5364&height=90&section=footer" alt="" width="100%" />
