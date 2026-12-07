# Fitme — Adaptive Personal Fitness

Fitme is an offline-first, multi-goal fitness planner. The adaptive engines run locally in the browser; no AI API or internet connection is required to generate the initial workout and nutrition plans.

## Adaptive workout engine
- Supports 2–6 training days per week with different splits for each schedule.
- Selects exercises based on the user's equipment (bodyweight, dumbbells, barbell, bench, bands, machines, pull-up bar and cardio equipment).
- Adjusts exercise volume for beginner experience, changes rep ranges for strength/endurance goals, emphasizes back/shoulders for V-taper goals, and adds conditioning for endurance, general fitness and fat-loss plans.
- Includes an 8-week progression structure, with an easier week 8, form cues and rest guidance.
- Applies basic keyword-based exclusions for common limitation terms entered during onboarding. This is a convenience filter, not clinical injury screening; users with injuries or medical conditions should get exercise clearance and individualized advice.

## Adaptive nutrition engine
- Estimates adult energy needs using a Mifflin-St Jeor style BMR equation and activity multipliers.
- Uses goal-based starting adjustments for muscle gain, fat loss, recomposition, V-taper, strength, endurance and maintenance.
- Estimates protein, carbohydrate and fat targets, and generates sample meals from a small food database.
- Adapts suggestions to dietary pattern, food budget, food preferences and listed allergies; includes rough serving sizes, per-meal macro estimates and a grocery list.
- For users under 18, it does not set calorie or macro targets or recommend weight-loss deficits.
- Progress trend guidance waits for at least three check-ins and discourages reacting to single measurements.

All calorie, macro and food values are estimates. Portion sizes, brands and preparation methods vary. The app is not medical nutrition therapy and does not diagnose health conditions. BMI is a screening measure, not a direct body-fat measurement or diagnosis.

## First-run flow
1. Body profile: age, sex for energy estimation, height, weight, optional waist, activity, experience, training days, equipment and limitations.
2. Select one of eight fitness goals.
3. Nutrition preferences: dietary pattern, budget, preferred foods and allergies.
4. Fitme generates the workout and nutrition plans locally. Guest data stays on the device.

## Supabase backend
Project: `Fitme` (`cdzzczaufjhwmkldhdyl`) in `ap-southeast-1`.

Tables: `profiles`, `nutrition_targets`, `meal_logs`, `workout_logs`, `progress_entries`, `saved_plans`, and `generated_plans`.

RLS is enabled on user-owned tables. Authenticated users can only access their own rows. The frontend uses a publishable key only; never put a service-role key in client code.

When signed in, Fitme syncs profile details, nutrition estimates, generated plans, workout completions and progress check-ins. Meal log UI and detailed food logging are still future work; the sample meal plan is generated locally and stored in the browser.

## Run locally
```bash
npm install
npm start
```
Open the local address printed by `serve`.

## Android wrapper
Requires Android Studio and Android SDK:
```bash
npm install
npx cap add android
npx cap sync android
npx cap open android
```
Build an APK from Android Studio. An APK is not included in this source package.

## Offline and AI notes
- Workout and nutrition engines are deterministic JavaScript rules and work offline after the app assets are cached.
- The built-in coach is also rule-based, not a generative language model.
- A fully offline LLM is a separate future feature; its model size and performance must be tested against target Android devices.
- Exercise demonstration links open YouTube search results and require internet.

## Release checklist
Before a public launch, test on supported phones, review exercise safety and nutrition calculations with qualified professionals, configure Supabase Auth email confirmation/password policies, add explicit meal logging and user data export/deletion flows, and complete Android signing/privacy disclosures. This source is not a medical device or a substitute for professional care.

## Fitme v1.3.0 — meal and performance tracking
- Added an offline food journal with a curated food database (including common Filipino foods), serving multipliers, per-entry macro estimates, daily totals and removal controls.
- Meal entries are stored locally first and synced to `meal_logs` when a user is authenticated and online.
- Added a set-by-set exercise log for each generated workout session. It records exercise, set number, reps and load, shows recent performance and a conservative progression hint.
- Exercise sets are stored locally first and synced to the new `exercise_performance` table when signed in and online.
- Added an install prompt, SVG app icon and service-worker caching for the tracking module.
- Supabase Auth email/password sign-up and sign-in are already wired in the onboarding account panel. For production, configure the Supabase Auth Site URL and allowed redirect URLs to the final HTTPS domain, test email confirmation/password reset, and configure a custom SMTP provider before broad public signup.

## Release validation and limitations
- `node --check` passed for the app, backend and tracker scripts.
- Existing adaptive engine test suite: 6/6 passed.
- Supabase migration for exercise performance completed; RLS is enabled with per-user ownership policies. Latest Supabase security/performance/health issue scan returned no warnings.
- Physical Android handset testing has not been performed in this environment. A real device, Android SDK/ADB and Android Studio are required for that acceptance test.
- Android SDK/ADB/Gradle are not installed in this build environment, so an APK has not been built or signed. Configure a private release keystore on a trusted machine; never commit the keystore or passwords to source control.
- Vercel project `fitme-fitness` has been created and its deployment protection is disabled, but no deployment has been published yet. Connect the source repository or upload the project files to Vercel before configuring the Supabase Auth production redirect URL.
