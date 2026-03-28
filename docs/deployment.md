# CreatorOS Deployment Notes

## Vercel
- Create one Vercel project for the CreatorOS application.
- Use Preview deployments for branch validation and Production for the live platform.
- Configure environment variables separately for Development, Preview, and Production.
- `postinstall` runs `prisma generate`, so Vercel will build the Prisma client automatically.

## Required Services
- Vercel for hosting
- PostgreSQL for primary data
- Object storage for lesson/media assets
- Email provider for onboarding and transactional messages
- Payment provider credentials and webhook secrets

## Required Environment Variables
- `DATABASE_URL`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_PLATFORM_DOMAIN`
- `PREVIEW_CUSTOMER_EMAIL`
- object storage credentials
- email provider credentials
- payment provider credentials and webhook secrets

## Preview Identity
- Until real customer auth is wired, previews use `PREVIEW_CUSTOMER_EMAIL` to resolve the student identity for lesson comments, progress writes, and course-completion reviews.
- Set this to the seeded Perseus preview student in Vercel Preview and Development.
- This is a temporary preview-only bridge, not the final auth model.

## Initial Tenant Rollout
1. Stand up CreatorOS on Vercel with the Perseus tenant as seed data.
2. Connect production Postgres.
3. Run `npm run db:push` and `npm run db:seed` against the target database.
4. Verify the Perseus tenant loads from Prisma-backed reads, not in-memory fallback.
5. Import Perseus content and customer/access data.
6. Cut over the `courses.perseusarcaneacademy.com` domain after validation.

## Current State
- UI is live and repository-backed.
- The repository currently falls back to seeded tenant data when no database-backed read model is available.
- Lesson comments, lesson progress, and final course reviews now validate tenant/course/lesson context and require an active entitlement on the preview customer profile before writing.
- This keeps the app runnable while the persistence layer and real auth model are completed.
