# SPIKEZONE v0.2 prototype

This is a mobile-first Next.js prototype exported from v0 and patched locally.

## Included
- Home
- My Marks
- Ranking
- Add Result
- Compete
- Achievements
- Profile
- SPIKE SCORE detail
- U12/U14/U16 categories added to the type system and ranking filter

## Scoring
Points use the official World Athletics Scoring Tables (2025 revised edition), implemented as
formulas in `lib/score-engine.ts` + `lib/wa-scoring-coefficients.ts`. They reproduce the printed
tables in `lib/World-Athletics-Scoring-Tables-2025.pdf` row for row, including the separate
short-track (indoor) tables. Events without an official table (80m, 150m, 80mH, 300mH,
1500m SC, 1000m/2000m race walk) score 0 for now.

The current demo also uses sample athletes/results and localStorage rather than a production database/auth system.

## Next production steps
1. Implement FAA category/event eligibility by season, sex and modality.
2. Add Supabase authentication/database.
3. Implement real friend relationships, challenges and rankings.
4. Add privacy/parental safeguards for minors.
5. Test iOS and Android builds.
