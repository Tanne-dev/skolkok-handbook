# My cooking Book

Private cooking notebook with editable recipes, recipe photo analysis, serving-size scaling, dinner suggestions and backup/restore.

## Runtime

This branch uses **Next.js on Vercel + Supabase Auth, Postgres and private Storage**. The Sites/Cloudflare deployment remains at its original source commit; do not publish this branch through Sites.

## Connect the dedicated Supabase project

1. Create a Supabase project in an appropriate EU region. Do not use an unrelated app's database.
2. Run `supabase/migrations/202610060001_skolkok.sql` in its SQL Editor.
3. Disable public sign-ups. In Authentication → Users, create the owner account with a password and confirmed email.
4. Add its user UUID to the allowlist using SQL: `insert into public.skolkok_members(user_id) values ('OWNER_USER_UUID');`
5. Set these variables in Vercel for the intended environments and in `.env.local` for local development:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (the project's public/publishable key, never a service-role key)
   - `SKOLKOK_OWNER_EMAIL` (the confirmed owner's email)
6. Redeploy. Sign in and verify a recipe and image can be saved, reloaded and backed up.

No service-role key is required. APIs verify approved emails with Supabase Auth; row-level security and the private image bucket additionally restrict access by user UUID and the member allowlist. Missing configuration leaves the app closed with a setup message.

## Local commands

Use Node 22.13+ or Node 24. After setting the environment and applying the migration:

```sh
npm ci
npm run dev
npm run build
npm start
```

Vercel: framework Next.js, root repository root, build `npm run build`, output `.next` (configured in `vercel.json`).

## Move existing data safely

Keep the original app running until migration is verified. In the old app, use **Sao lưu & khôi phục → Xuất sao lưu** to export recipes and images. In the new app, sign in and restore that file. Legacy files can still be imported. Existing recipes are preserved. Retry within the same restore session is idempotent. A fresh import creates new recipe IDs, so do not import a completed backup twice.

The backup format does not include the profile/avatar; set these again in the new app. Compare recipe counts, open several images, verify quantities, and export a fresh backup before switching daily usage. The old home-screen icon opens the old URL; add the Vercel URL as a new Safari home-screen app after validation.

Images upload directly to private Supabase Storage, up to 10 MB each. Recipe metadata in a restore request is capped at 4 MB (images are separate); split unusually large backups before import. No offline editing is provided.

## Status

Source migration is independent of provisioning. A successful Next.js build does not prove the database, storage policies or owner login are provisioned; validate those against the configured Supabase project before production use.

## AI recipe import (optional)

Add `OPENROUTER_API_KEY` as a server-only secret on Vercel Production (or
in `.env.local` for local development), then redeploy. The default vision
model is `google/gemini-2.5-flash-lite`. Set `OPENROUTER_RECIPE_MODEL` to
override it with a model that supports image input and structured outputs.

**Phân tích bằng AI** sends the source photo and/or pasted recipe text to
OpenRouter only when clicked. It fills the editable draft and generates a finished-dish illustration after
successful analysis, preserving any uploaded finished-dish photo. If image
generation fails, use the separate image button to retry. Nutrition notes are qualitative; numeric nutrition
requires verified ingredient data. Use **Tính nguyên liệu** to scale a
recipe by entering the number of portions you want to cook. The calculator runs locally
without calling OpenRouter.

## Share one recipe

Open a saved recipe and choose **Xuất công thức này**, then download the
JSON file. The recipient can open **Sao lưu & khôi phục** and import that
file as a separate copy. A recipe export includes only that recipe and
its attached photos; no other recipes or account settings are included.

To approve another person or your second account on the same deployment,
create a confirmed Supabase Auth user and add its UUID to
`skolkok_members`. Set the server-only Vercel variable
`SKOLKOK_ADDITIONAL_EMAILS` to the approved email addresses, separated by
commas, and redeploy. Keep public sign-ups disabled. The original
`SKOLKOK_OWNER_EMAIL` still works. Accounts have separate recipe, image,
profile, data.

**Gợi ý bữa tối** suggests saved main dishes and salads, optionally ranked by ingredients you have. It does not call OpenRouter.
