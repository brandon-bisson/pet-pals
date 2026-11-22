# Sprint 2 Tickets

> **Sprint goal**: Make PetPals friendlier and easier to use for everyone, and give users more ways to engage with pets.
>
> **How to use these tickets**:
> - **Independent path**: Work from the checkboxes. They tell you *what* to build, not *how*.
> - **Guided path**: Open the **🧭 Guided path** accordion under each section for step-by-step hints. Try the independent path first and open the hints when you get stuck. No shame in either!

| Priority | Ticket | Size | Depends on |
|---|---|---|---|
| Must | Feature 13: Accessibility & Mobile Upgrades | M | – |
| Must | Feature 14: Animal Sound on Image Click | S | Feature 1 (Card) |
| Must | Feature 15: Personality Badges | S | Feature 1 (Card) |
| Should | Feature 16: Owner Profile Avatars | M | Features 6, 7, 12 (Auth, Owner page, Registration) |
| Should | Feature 17: Comments on Pet Profiles | M | Features 5, 6, 12 (Pet page, Auth, Registration) |
| Should | Feature 18: Newsletter Sign-up | M | – |
| Stretch | Feature 19: "Which Pet Suits You?" Quiz | M–L | Feature 2 (`getPets`) |
| Should | Feature 20: Deployment Research: Render + Cloudinary (Chris) | M | – |
| Should | Feature 21: Community Feed: Photo Posts (Dave's idea, part 1) | L | Features 6, 12 (Auth, Registration) |
| Stretch | Feature 22: Community Feed: Reactions (Dave's idea, part 2) | M | Feature 21 |

#### Labels
Each ticket lists the GitHub labels to add when it's turned into an issue.

| Label | Meaning | Exists on GitHub? |
|---|---|---|
| `enhancement` | New feature or request | ✅ |
| `accessibility` | Removes a barrier for people with disabilities | ✅ |
| `documentation` | Docs / write-ups | ✅ |
| `good first issue` | Small, well-scoped, a good warm-up | ✅ |
| `frontend` | Touches `client/` | ➕ needs creating |
| `backend` | Touches `server/` routes/functions | ➕ needs creating |
| `database` | New migration, seed or table | ➕ needs creating |
| `auth` | Needs Auth0 / `checkJwt` (Features 6 & 12) | ➕ needs creating |
| `research` | Investigation spike: the output is a recommendation, not (only) code | ➕ needs creating |
| `deployment` | Hosting, build, environment config | ➕ needs creating |
| `priority: must` / `priority: should` / `priority: stretch` | Sprint priority | ➕ needs creating |
| `size: S` / `size: M` / `size: L` | Rough effort (S ≈ 1–2h, M ≈ half day, L ≈ full day) | ➕ needs creating |

---

### Feature 13: Accessibility & Mobile Upgrades
**Labels**: `enhancement` `accessibility` `frontend` `priority: must` `size: M`

> **Technical Terms**:
> - WCAG: Web Content Accessibility Guidelines, the international standard for accessible websites
> - Touch target: The clickable/tappable area of a button or link (WCAG recommends at least 44×44px)
> - Focus indicator: The visible outline that shows keyboard users where they are on the page
> - Plain language: Writing that most people (including kids and non-native speakers) understand the first time they read it

**User Story**: As a user with low vision, a phone, or difficulty reading small text, I want PetPals to be easy to read, tap and understand so that I can use every page comfortably.

> **Tip**: Install the [WAVE browser extension](https://wave.webaim.org/extension/) before you start. Take a screenshot of the WAVE summary on each page *before* you change anything, so you can show the before/after in your PR.

#### Frontend:
- [ ] **Accessibility audit**:
  - Run WAVE on Home (`/`), Gallery (`/gallery`), Pet (`/pets/1`), Owner (`/owners/owner1`) and Add Pet (`/add-pet`).
  - Navigate every page using only the keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`).
  - List every issue you find in the PR description, and fix the errors (red icons in WAVE).
- [ ] **Larger touch targets & focus**:
  - Every button and link should be at least 44×44px.
  - Every interactive element needs a clearly visible focus indicator.
- [ ] **Text scaling**:
  - Text must still be readable and the layout must not break at 200% browser zoom.
  - Add a text-size toggle (e.g. `A` / `A+` / `A++`) to the NavBar that makes all text on the site bigger.
- [ ] **Mobile responsiveness**:
  - Check every page at 375px (phone), 768px (tablet) and 1280px (desktop). Fix anything that overflows, overlaps or needs horizontal scrolling.
- [ ] **Plain language**:
  - Review page headings, button labels, empty states and error messages. Use short sentences and everyday words. Avoid jargon (e.g. "Submit" → "Add my pet").

<details>
<summary>🧭 <strong>Guided path</strong>: step-by-step hints (click to open)</summary>

1. **Audit first, fix second.** Create a checklist in your PR description like:
   ```md
   | Page | WAVE errors | Contrast errors | Keyboard OK? |
   |---|---|---|---|
   | Home | 2 | 5 | ❌ carousel arrows not reachable |
   ```
2. **Touch targets.** The project uses Tailwind. In `client/components/Button.tsx` the button uses `pb-1.5 pt-2` (quite small). Add `min-h-11 min-w-11` (44px) and a bit more padding. Do the same for `DesktopLink` in `client/components/layout/NavBar.tsx`.
3. **Focus indicator.** `Button.tsx` has `focus:outline-none focus:ring-0`, which **removes** the focus outline. Replace it with something visible, e.g. `focus-visible:ring-4 focus-visible:ring-accent`.
4. **Text-size toggle.**
   - Tailwind sizes (`text-sm`, `p-4` …) are in `rem`, which is relative to the font size of the `<html>` element. So changing `document.documentElement.style.fontSize` scales the whole site.
   - Create `client/components/TextSizeToggle.tsx` with three buttons that set the font size to `100%`, `112.5%` and `125%`.
   - Give each button an `aria-label` (e.g. "Larger text") and mark the active one with `aria-pressed`.
   - Stretch: save the choice in `localStorage` and read it back on load.
5. **Mobile.** In Chrome DevTools, click the device icon (`Cmd+Shift+M`) and pick "iPhone SE" (375px). Fix the layout with Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`). Tailwind is mobile-first: unprefixed classes apply to phones, and `md:` overrides for bigger screens.
6. **Images.** Check that every `<img>` has meaningful `alt` text (e.g. `alt="Sir Whiskers, a ginger cat"` rather than `alt="image"`).

</details>

**Files**:
- `client/styles/tailwind.css` (global styles)
- `client/components/Button.tsx`
- `client/components/TextSizeToggle.tsx` (new)
- `client/components/layout/NavBar.tsx`
- `client/pages/*.tsx` (layout and wording fixes only, no new functionality)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Buttons and links are found by their accessible name (`getByRole('button', { name: /larger text/i })`); every rendered `<img>` has non-empty `alt` text
- [ ] **Medium**
  - **Frontend**: Clicking the text-size toggle changes `document.documentElement.style.fontSize`; the active size has `aria-pressed="true"`
- [ ] **Hard**
  - **Frontend**: The chosen text size persists after re-render (mock `localStorage`); toggle is fully usable with keyboard only (`userEvent.tab()` + `userEvent.keyboard('{Enter}')`)

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change
- [ ] PR description includes WAVE before/after screenshots

---

### Feature 14: Animal Sound on Image Click
**Labels**: `enhancement` `frontend` `good first issue` `priority: must` `size: S`

> **Technical Terms**:
> - `HTMLAudioElement`: Browser API for playing sound, e.g. `new Audio('/sounds/cat.mp3').play()`
> - Static assets: Files in `public/` that are served as-is (e.g. `public/sounds/cat.mp3` → `/sounds/cat.mp3`)
> - Autoplay: Playing media without the user asking. Avoid it, because it's an accessibility issue

**User Story**: As a user, I want to hear an animal's sound when I click its sound button so that browsing pets feels fun and playful.

#### Frontend:
- [ ] **Add sound files**:
  - Add one short (1–3 second) sound file per species in the seed data (Cat, Dog, Hamster, Rabbit, Ferret) to `public/sounds/`.
  - Only use royalty-free sounds (e.g. [freesound.org](https://freesound.org) with a CC0 licence). Note the source in your PR.
- [ ] **Play the sound**:
  - Each Card gets a "🔊" sound button near the pet's image.
  - Clicking it plays the sound for that pet's species. Clicking it must **not** also open the pet's profile.
  - Unknown species → no button (or a disabled one), and no errors.
  - Sound only plays when the user asks for it. No autoplay.
- [ ] **Accessibility**:
  - The sound button works with a keyboard and has a label a screen reader can read (e.g. "Play Sir Whiskers' sound").
- [ ] **Stretch**: Add a mute toggle that stops all sounds.

<details>
<summary>🧭 <strong>Guided path</strong>: step-by-step hints (click to open)</summary>

1. **Watch out: the whole Card is already a `<button>`.** In `client/components/Card.tsx`, everything is inside `<button onClick={onClick}>`. You **can't** put another `<button>` inside a button (invalid HTML, and screen readers get confused). Instead, put your sound button as a **sibling** of the main button, inside the outer `<div className="group relative ...">`, and position it with `absolute` (e.g. `absolute right-4 top-4 z-10`).
2. **Map species to sounds.** The Card already has a `colours` object keyed by lowercase species. Follow the same pattern:
   ```ts
   const sounds: Record<string, string> = {
     cat: '/sounds/cat.mp3',
     dog: '/sounds/dog.mp3',
     // ...
   }
   const sound = sounds[pet.species.toLowerCase()]
   ```
3. **Play it.**
   ```ts
   const handlePlaySound = () => {
     if (!sound) return
     new Audio(sound).play()
   }
   ```
   `play()` returns a Promise that can reject (e.g. if the browser blocks it), so add a `.catch(() => {})` or a `try/catch` with `await`.
4. **Only render the button if there's a sound**: `{sound && <button ...>🔊</button>}`.
5. **Accessible label**: emojis aren't good labels on their own. Use `aria-label={`Play ${pet.name}'s sound`}` and wrap the emoji in `<span aria-hidden="true">🔊</span>`.
6. **Testing tip**: jsdom can't play audio. Spy on it instead:
   ```ts
   const play = vi
     .spyOn(window.HTMLMediaElement.prototype, 'play')
     .mockResolvedValue()
   ```

</details>

**Files**:
- `client/components/Card.tsx`
- `public/sounds/` (new: one audio file per species)
- `client/components/__tests__/Card.test.tsx` (new)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Render Card with a Cat → sound button is visible with label "Play <name>'s sound"; clicking it calls `HTMLMediaElement.prototype.play`
- [ ] **Medium**
  - **Frontend**: Card with an unknown species (e.g. `'Dragon'`) → no sound button and no error; clicking the sound button does **not** call the Card's `onClick`
- [ ] **Hard**
  - **Frontend**: Keyboard (`Tab` + `Enter`) triggers the sound; `play()` rejecting doesn't crash the component; mute toggle prevents `play()` being called

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 15: Personality Badges
**Labels**: `enhancement` `accessibility` `frontend` `good first issue` `priority: must` `size: S`

> **Technical Terms**:
> - Badge (or chip): A small visual label, usually with an icon and a colour
> - Lookup table: An object that maps keys to values (e.g. tag → emoji)

**User Story**: As a user who prefers pictures to reading (including younger users), I want to see visual personality badges above a pet's bio (e.g. 🎾 Playful, 😴 Lazy) so that I can understand a pet's personality at a glance.

> **Tip**: `client/components/Card.tsx` already splits `pet.personalityTags` into a `traits` array and shows them as plain chips under "Known for being", **below** the bio. This ticket upgrades those chips into reusable badges with emojis and moves them **above** the bio. No backend changes are needed.

#### Frontend:
- [ ] **Build the PersonalityBadge component**:
  - Create a reusable `PersonalityBadge` component that takes a single tag and shows an emoji + the tag name.
  - Cover every tag in `server/db/seeds/pets.js` (e.g. playful, lazy, curious, loud, friendly, energetic, dramatic …).
  - Unknown tags show a neutral fallback badge (e.g. 🐾) instead of breaking.
  - Tags are matched regardless of case or extra spaces (`' Playful'` → playful).
- [ ] **Use the badges**:
  - Replace the existing chips on the Card with `PersonalityBadge`, positioned above the bio.
  - Show the badges on the Pet profile page too.
- [ ] **Accessibility**:
  - Screen readers should read the tag name, not "face with sleepy eyes".

<details>
<summary>🧭 <strong>Guided path</strong>: step-by-step hints (click to open)</summary>

1. **Create** `client/components/PersonalityBadge.tsx`:
   ```tsx
   const badges: Record<string, string> = {
     playful: '🎾',
     lazy: '😴',
     curious: '🔍',
     // ...add every tag from the seeds
   }

   interface Props {
     tag: string
   }

   export default function PersonalityBadge({ tag }: Props) {
     const cleanTag = tag.trim().toLowerCase()
     const emoji = badges[cleanTag] || '🐾'
     // return a <span> with the emoji and the tag name
   }
   ```
2. **Accessibility**: hide the emoji from screen readers with `<span aria-hidden="true">{emoji}</span>` and keep the tag name as visible text. The screen reader then just reads "playful".
3. **Capitalise for display**: `cleanTag[0].toUpperCase() + cleanTag.slice(1)`.
4. **In `Card.tsx`**: find the `traits.map(...)` block, swap the `<span>` for `<PersonalityBadge key={trait} tag={trait} />`, and move the whole block above the white speech-bubble `<div>` that holds the bio. Keep the existing hover animation if you like it.
5. **Empty tags**: `traits` already filters out empty strings, so `''` won't render a badge. Keep that `.filter`.

</details>

**Files**:
- `client/components/PersonalityBadge.tsx` (new)
- `client/components/Card.tsx`
- `client/pages/Pet.tsx`
- `client/components/__tests__/PersonalityBadge.test.tsx` (new)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: `<PersonalityBadge tag="playful" />` renders "Playful" and 🎾; Card renders one badge per tag
- [ ] **Medium**
  - **Frontend**: Unknown tag → fallback 🐾 badge; empty `personalityTags` → no badges rendered
- [ ] **Hard**
  - **Frontend**: `' Playful '` and `'PLAYFUL'` render the same badge; emoji has `aria-hidden="true"`

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 16: Owner Profile Avatars
**Labels**: `enhancement` `frontend` `backend` `auth` `priority: should` `size: M`

> **Technical Terms**:
> - Avatar: A small (usually round) profile picture
> - Multipart upload: Format for sending files (like images) to the server
> - Authorisation: Checking a logged-in user is *allowed* to do something (e.g. only edit their *own* profile)

**User Story**: As an owner, I want to upload a profile picture so that other pet lovers can recognise me.

> **Tip**: The `owners` table **already has** a `profile_image` column (seeded with `/images/Default.webp`), and `getOwnerById()` already aliases it to `profileImage`. **No migration is needed.** Reuse the upload approach from Features 9/10. See `docs/multer.md`.

> **Depends on**: Feature 6 (`checkJwt` in `server/auth0.ts`), Feature 7 (Owner page) and Feature 12 (`authId` on owners + `useCurrentOwner`). If these aren't merged into `dev` yet, build the route **without** `checkJwt` first and add it once they are.

#### Backend:
- [ ] **Database Function**: Implement `updateOwnerAvatar(id, imagePath)` in `server/db/functions/owners.ts`. It updates `profile_image` and returns the updated owner (camelCase).
- [ ] **Route**: Add `PATCH /api/v1/owners/:id/avatar` to `server/routes/ownerRoutes.ts`.
  - Protected with `checkJwt`. An owner can only change **their own** avatar.
  - Accepts a single image file using Multer.
  - Responds 200 with the updated owner, 400 if no file or not an image, 403 if it's someone else's profile, 404 if the owner doesn't exist.

#### Frontend:
- [ ] **API & hook**:
  - Implement `updateOwnerAvatar()` in `client/apis/owners.ts` (sends the file + Auth0 token).
  - Create `client/hooks/use-update-avatar.ts` (default export `useUpdateAvatar`, with **useMutation**) that refreshes the owner data on success.
- [ ] **Show avatars**:
  - Show the owner's avatar (round) on the Owner page.
  - Show the logged-in owner's avatar next to their name in the NavBar.
  - Fall back to `/images/Default.webp` if there's no image.
- [ ] **Upload UI**:
  - On the Owner page, show a "Change photo" control, but **only** to the owner who is logged in and viewing their own page.
  - Show a preview, loading state and error message.

<details>
<summary>🧭 <strong>Guided path: Backend</strong> (click to open)</summary>

1. **Install Multer** if Features 9/10 haven't already: `npm install multer` and `npm install -D @types/multer`.
2. **DB function** (in `server/db/functions/owners.ts`):
   ```ts
   export async function updateOwnerAvatar(id: string, imagePath: string) {
     await db('owners').where({ id }).update({ profile_image: imagePath })
     return getOwnerById(id)
   }
   ```
   Note how snake_case (`profile_image`) stays in the DB layer and `getOwnerById` returns camelCase.
3. **Multer setup** at the top of `ownerRoutes.ts`. Follow `docs/multer.md`. Store files in `public/images/avatars/` and use `fileFilter` to reject anything whose `file.mimetype` doesn't start with `image/`.
4. **Route**:
   ```ts
   router.patch('/:id/avatar', checkJwt, upload.single('avatar'), async (req, res) => { ... })
   ```
   - `req.file` is `undefined` if nothing (or a rejected file) was uploaded → 400.
   - Compare the logged-in user (`req.auth?.sub`) with the owner's `authId` → 403 if they don't match.
   - Save the **public URL** in the DB (`/images/avatars/<filename>`), not the full disk path.
5. **Route order**: `/:id/avatar` is two segments, so it won't clash with `GET /:id`. See "Route ordering gotcha" in `AGENTS.md`.
6. Keep the try/catch shape the other routes use: `console.error` + `res.status(500).json({ error: 'Failed to update avatar' })`.

</details>

<details>
<summary>🧭 <strong>Guided path: Frontend</strong> (click to open)</summary>

1. **API function**: build a `FormData`, then send it with superagent:
   ```ts
   export async function updateOwnerAvatar(id: string, file: File, token: string) {
     const res = await request
       .patch(`${baseUrl}/${id}/avatar`)
       .set('Authorization', `Bearer ${token}`)
       .attach('avatar', file)
     return res.body as Owner
   }
   ```
   The field name (`'avatar'`) must match `upload.single('avatar')` on the server.
2. **Hook**: copy the shape of `client/hooks/use-adopt-pet.ts`. Get the token with `getAccessTokenSilently()` from `useAuth0()`, and in `onSuccess` invalidate the owner query so the new image shows up.
3. **Is this my page?** Compare the owner from `useCurrentOwner()` with the `ownerId` URL param (`/owners/:ownerId`). Only show the upload control when they match.
4. **File input**: `<input type="file" accept="image/*" />` with a visible `<label>` ("Change photo"). Preview with `URL.createObjectURL(file)`.
5. **Avatar styling**: `className="h-24 w-24 rounded-full object-cover"`, with `alt={`${owner.name}'s profile picture`}`.

</details>

**Files**:
- `server/db/functions/owners.ts` (updateOwnerAvatar function)
- `server/routes/ownerRoutes.ts`
- `client/apis/owners.ts` (updateOwnerAvatar function)
- `client/hooks/use-update-avatar.ts` (custom hook)
- `client/pages/Owner.tsx`
- `client/components/layout/NavBar.tsx`
- `public/images/avatars/` (new: upload destination)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/owners/:id` → owner with `profileImage`; Owner page renders the avatar with alt text
  - **Backend**: DB `updateOwnerAvatar()` updates `profile_image`; Route: `PATCH /api/v1/owners/:id/avatar` with an image (`.attach()` in supertest) → 200 updated owner
- [ ] **Medium**
  - **Frontend**: Owner with no `profileImage` → default avatar shown; "Change photo" hidden when viewing someone else's page
  - **Backend**: No file → 400; non-image file → 400; unknown owner → 404
- [ ] **Hard**
  - **Frontend**: Nock PATCH 500 → error message shown, old avatar still displayed
  - **Backend**: Different user's JWT → 403; DB throws → `PATCH /api/v1/owners/:id/avatar` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 17: Comments on Pet Profiles
**Labels**: `enhancement` `frontend` `backend` `database` `auth` `priority: should` `size: M`

> **Technical Terms**:
> - One-to-many relationship: One pet has many comments
> - Foreign key: A column that points to a row in another table (e.g. `comments.pet_id` → `pets.id`)
> - Join: Combining rows from two tables in one query (e.g. a comment + its author's name)
> - Query invalidation: Telling TanStack Query some cached data is stale so it refetches

**User Story**: As a logged-in user, I want to leave a comment on a pet's profile so that I can share kind words or ask the owner a question.

> **Depends on**: Feature 5 (Pet page), Feature 6 (`checkJwt`) and Feature 12 (owners have an `authId`). If auth isn't merged yet, build `GET` first, then `POST` without `checkJwt`, and add protection once it lands.

#### Backend:
- [ ] **Database Schema**:
  - Create a new migration for a `comments` table: `id` (auto-increment), `pet_id` (FK → `pets.id`), `owner_id` (FK → `owners.id`), `body` (text), plus timestamps.
  - Create a seed file with at least 3 example comments on different pets.
  - Add a `Comment` interface (camelCase: `petId`, `ownerId`, `authorName`, `authorImage`, `createdAt`) in `models/comments.ts`.
- [ ] **Database Functions**: In a new `server/db/functions/comments.ts`:
  - `getCommentsByPetId(petId)`: returns the pet's comments, newest first, including the author's name and profile image.
  - `addComment(data)`: inserts a comment and returns it.
- [ ] **Routes**: In `server/routes/petRoutes.ts`:
  - `GET /api/v1/pets/:id/comments` → 200 with an array (an empty array is fine).
  - `POST /api/v1/pets/:id/comments` → protected with `checkJwt`; 201 with the new comment; 400 if the body is empty or over 500 characters; 404 if the pet doesn't exist.

#### Frontend:
- [ ] **API & hooks**:
  - `getComments()` and `addComment()` in `client/apis/comments.ts`.
  - `client/hooks/use-comments.ts` (default export `useComments`, with **useQuery**).
  - `client/hooks/use-add-comment.ts` (default export `useAddComment`, with **useMutation**) that refreshes the comment list on success.
- [ ] **Comments section on the Pet page**:
  - List comments with the author's avatar, name, date and text.
  - Loading state, empty state ("Be the first to say hi to <pet name>!") and error state.
- [ ] **Comment form**:
  - Logged-in users see a labelled textarea + "Post comment" button. Logged-out users see "Log in to comment".
  - Show a character counter (`123 / 500`), disable the button while posting or when empty, and clear the form after success.

<details>
<summary>🧭 <strong>Guided path: Backend</strong> (click to open)</summary>

1. **Migration**: `npm run knex -- migrate:make comments`, then:
   ```js
   export function up(knex) {
     return knex.schema.createTable('comments', (table) => {
       table.increments('id').primary()
       table.integer('pet_id').references('pets.id').onDelete('CASCADE')
       table.string('owner_id').references('owners.id')
       table.text('body')
       table.timestamps(true, true)
     })
   }
   ```
   Note: `owner_id` is a **string** because `owners.id` is a string (e.g. `'owner1'`).
2. **Seed**: `npm run knex -- seed:make comments`. Seeds run in alphabetical order, and `comments.js` runs **before** `owners.js` and `pets.js`! Rename seeds or delete in the right order so the foreign keys exist (e.g. delete `comments` first inside the pets seed, or prefix files `01_owners.js`, `02_pets.js`, `03_comments.js`).
3. Then: `npm run knex -- migrate:latest` and `npm run knex -- seed:run`.
4. **Join query**, aliasing to camelCase (the DB naming convention in `AGENTS.md`):
   ```ts
   db('comments')
     .join('owners', 'comments.owner_id', 'owners.id')
     .where('comments.pet_id', petId)
     .select(
       'comments.id',
       'comments.pet_id as petId',
       'comments.body',
       'comments.created_at as createdAt',
       'owners.name as authorName',
       'owners.profile_image as authorImage',
     )
     .orderBy('comments.created_at', 'desc')
   ```
5. **POST route**: validate **before** touching the DB. `const body = req.body.body?.trim()` → `if (!body || body.length > 500) return res.status(400).json({ error: '...' })`. Look up the owner from the JWT (`req.auth?.sub` → `getOwnerByAuthId()`) rather than trusting an `ownerId` sent by the client.
6. **Route order**: `/:id/comments` is two segments, so it doesn't clash with `GET /:id`.

</details>

<details>
<summary>🧭 <strong>Guided path: Frontend</strong> (click to open)</summary>

1. **API**: follow the pattern in `client/apis/pets.ts`. `POST` needs `.set('Authorization', `Bearer ${token}`)`.
2. **Query key**: use `['comments', petId]` so each pet has its own cache.
3. **Mutation**: in `useAddComment`'s `onSuccess`, call `queryClient.invalidateQueries({ queryKey: ['comments', petId] })`. Look at `client/hooks/use-adopt-pet.ts` for an example.
4. **Logged in?** `const { isAuthenticated } = useAuth0()`.
5. **Controlled textarea**: `const [body, setBody] = useState('')`, with `<label htmlFor="comment">Your comment</label>`.
6. **Dates**: `new Date(comment.createdAt).toLocaleDateString('en-NZ')`.
7. **Component split** (suggestion): `CommentList.tsx` and `CommentForm.tsx` in `client/components/`, both rendered by `Pet.tsx`. Smaller components are easier to test.

</details>

**Files**:
- `server/db/migrations/<timestamp>_comments.js` (new)
- `server/db/seeds/comments.js` (new)
- `server/db/functions/comments.ts` (new)
- `server/routes/petRoutes.ts`
- `models/comments.ts` (new: `Comment` interface)
- `client/apis/comments.ts` (new: getComments, addComment functions)
- `client/hooks/use-comments.ts` (custom hook)
- `client/hooks/use-add-comment.ts` (custom hook)
- `client/components/CommentList.tsx` (new)
- `client/components/CommentForm.tsx` (new)
- `client/pages/Pet.tsx`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/pets/:id/comments` → list; comments render with author name and text
  - **Backend**: DB `getCommentsByPetId()` returns seeded comments newest first; Route: `GET /api/v1/pets/:id/comments` → 200 JSON
- [ ] **Medium**
  - **Frontend**: Nock empty array → "Be the first…" message; logged out → "Log in to comment" instead of the form; submit disabled when empty
  - **Backend**: `POST` with empty body → 400; body over 500 chars → 400; unknown pet → 404
- [ ] **Hard**
  - **Frontend**: Nock POST 500 → error message shown and typed text is **not** lost
  - **Backend**: `POST` without JWT → 401; DB throws → `GET`/`POST /api/v1/pets/:id/comments` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 18: Newsletter Sign-up
**Labels**: `enhancement` `frontend` `backend` `database` `priority: should` `size: M`

> **Technical Terms**:
> - Unique constraint: A database rule that stops the same value (e.g. an email) being saved twice
> - Input validation: Checking data is in the right format before saving it
> - Environment variables: Secret config (like API keys) stored in `.env`, never committed to git
> - HTTP 409 Conflict: Status code for "this already exists"

**User Story**: As a visitor, I want to sign up for a "Pet of the Week" newsletter so that I hear about new pets looking for a home.

#### Backend:
- [ ] **Database Schema**:
  - Create a new migration for a `subscribers` table: `id`, `email` (unique, required) and timestamps.
- [ ] **Database Function**: Implement `addSubscriber(email)` in a new `server/db/functions/subscribers.ts`.
- [ ] **Route**: Create `server/routes/subscriberRoutes.ts` with `POST /api/v1/subscribers` and register it in `server/server.ts`.
  - Emails are trimmed and lowercased before saving (`' Kia@Ora.nz '` → `'kia@ora.nz'`).
  - Responds 201 on success, 400 for a missing/invalid email and 409 if already subscribed.

#### Frontend:
- [ ] **API & hook**:
  - `subscribe()` in `client/apis/subscribers.ts`.
  - `client/hooks/use-subscribe.ts` (default export `useSubscribe`, with **useMutation**).
- [ ] **Sign-up form**:
  - A `NewsletterForm` component on the Home page (or in the site footer): labelled email input + "Sign me up" button.
  - Friendly messages for success ("You're in! 🐾"), already subscribed and other errors.
  - Button disabled while submitting.

#### Stretch (only if you finish early):
- [ ] Send a real welcome email using [Nodemailer](https://nodemailer.com) or [Resend](https://resend.com). The API key goes in `.env` (already ignored by git) and must **never** be committed.

<details>
<summary>🧭 <strong>Guided path: Backend</strong> (click to open)</summary>

1. **Migration**: `npm run knex -- migrate:make subscribers`:
   ```js
   table.increments('id').primary()
   table.string('email').notNullable().unique()
   table.timestamps(true, true)
   ```
   Then `npm run knex -- migrate:latest`.
2. **DB function**:
   ```ts
   export async function addSubscriber(email: string) {
     const [subscriber] = await db('subscribers')
       .insert({ email })
       .returning(['id', 'email', 'created_at as createdAt'])
     return subscriber
   }
   ```
3. **New router**: copy the shape of `server/routes/ownerRoutes.ts` (`express.Router()`, `export default router`), then in `server/server.ts` add `server.use('/api/v1/subscribers', subscriberRoutes)` next to the others.
4. **Validation**: a simple check is enough: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)`.
5. **Detecting duplicates**: SQLite throws an error whose message contains `UNIQUE constraint failed` when you insert a duplicate. Catch it and return 409. All other errors → 500, following the try/catch shape the other routes use.

</details>

<details>
<summary>🧭 <strong>Guided path: Frontend</strong> (click to open)</summary>

1. **API**: `request.post('/api/v1/subscribers').send({ email })`.
2. **Reading the error status**: superagent puts it on the error: `error.status === 409`. In the component, `const { mutate, isPending, isSuccess, error } = useSubscribe()`.
3. **Form**: use `<input type="email" id="newsletter-email" required />` with `<label htmlFor="newsletter-email">Your email</label>`. `type="email"` gives you a phone keyboard with `@` for free.
4. **Messages**: put them in an element with `role="status"` (success) or `role="alert"` (error) so screen readers announce them.
5. **Stretch (Nodemailer)**: `npm install nodemailer`, create a transporter using env vars (`process.env.SMTP_USER` etc.), and send the email *after* `addSubscriber()` succeeds. If the email fails, still return 201, because the sign-up worked.

</details>

**Files**:
- `server/db/migrations/<timestamp>_subscribers.js` (new)
- `server/db/functions/subscribers.ts` (new)
- `server/routes/subscriberRoutes.ts` (new)
- `server/server.ts` (register the new router)
- `client/apis/subscribers.ts` (new: subscribe function)
- `client/hooks/use-subscribe.ts` (custom hook)
- `client/components/NewsletterForm.tsx` (new)
- `client/pages/Home.tsx`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `POST /api/v1/subscribers` → 201; success message shown
  - **Backend**: DB `addSubscriber()` inserts row; Route: `POST /api/v1/subscribers` → 201 JSON
- [ ] **Medium**
  - **Frontend**: Nock 409 → "You're already subscribed" message; button disabled while pending
  - **Backend**: Invalid email → 400; duplicate email → 409; `' Kia@Ora.nz '` saved as `'kia@ora.nz'`
- [ ] **Hard**
  - **Frontend**: Nock 500 → generic error message; email input keeps its value
  - **Backend**: DB throws (non-duplicate error) → `POST /api/v1/subscribers` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change
- [ ] No API keys or secrets committed

---

### Feature 19 (Stretch): "Which Pet Suits You?" Quiz
**Labels**: `enhancement` `frontend` `priority: stretch` `size: L`

> **Technical Terms**:
> - Scoring algorithm: Turning answers into points to rank results
> - Pure function: A function that always returns the same output for the same input and doesn't change anything outside itself (easy to test!)

**User Story**: As a visitor who isn't sure what kind of pet I want, I want to answer a few quick questions so that PetPals can recommend pets that might suit my lifestyle.

> **Why a quiz and not an AI chatbot?** A rule-based quiz can be built and tested in one day, costs nothing and needs no API keys. It's a great first version, and could be upgraded to AI in a later sprint.

#### Frontend:
- [ ] **Quiz page**:
  - New page at `/quiz` with 4–5 multiple-choice questions (e.g. "How active are you?", "Do you have a garden?", "Calm or playful?", "How much time do you have each day?").
  - One question per screen with Back / Next buttons and progress ("Question 2 of 5").
  - Add a "Pet Quiz" link to the NavBar (desktop **and** mobile menus).
- [ ] **Scoring**:
  - A pure function `scorePets(answers, pets)` ranks pets by how well their `species` and `personalityTags` match the answers.
  - Only `available` pets are recommended.
- [ ] **Results**:
  - Show the top 3 matches as Cards, with a short "Why we picked this pet" line, a "Start again" button and a friendly message if nothing matches.

<details>
<summary>🧭 <strong>Guided path</strong>: step-by-step hints (click to open)</summary>

1. **Store questions as data**, not JSX. Each answer adds points to tags or species:
   ```ts
   const questions = [
     {
       question: 'How active are you?',
       answers: [
         { label: 'I love long walks and running', tags: ['energetic', 'playful'] },
         { label: 'I prefer the couch', tags: ['lazy', 'cuddly'] },
       ],
     },
     // ...
   ]
   ```
   Look at the real tags in `server/db/seeds/pets.js` so your answers actually match pets.
2. **State**: `const [step, setStep] = useState(0)` and `const [chosenTags, setChosenTags] = useState<string[]>([])`.
3. **Scoring** in `client/lib/scorePets.ts`: for each pet, count how many of its tags appear in `chosenTags`, sort by score (highest first) and take the top 3. Filter out `adoptionStatus !== 'available'`.
4. **Data**: reuse the existing hook `client/hooks/use-get-pets.ts` (`useGetPets()`). Don't call the API directly from the page.
5. **Route**: add `<Route path="/quiz" element={<Quiz />} />` in `client/routes.tsx` (above the `*` NotFound route), and add `{ name: 'Pet Quiz', to: '/quiz' }` to the `links` array in `NavBar.tsx`. That updates both menus.
6. **Accessibility**: use a `<fieldset>` + `<legend>` for each question and radio buttons for the answers.

</details>

**Files**:
- `client/pages/Quiz.tsx` (new)
- `client/lib/scorePets.ts` (new: scoring function)
- `client/routes.tsx` (`/quiz` route)
- `client/components/layout/NavBar.tsx`
- `client/lib/__tests__/scorePets.test.ts` (new)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: `scorePets()` ranks the pet with the most matching tags first; Quiz page renders the first question
- [ ] **Medium**
  - **Frontend**: `scorePets()` excludes non-`available` pets; no matches → friendly "no pets found" message; Back button keeps previous answers
- [ ] **Hard**
  - **Frontend**: Nock `GET /api/v1/pets` + full quiz flow with `userEvent` → 3 result Cards render; Nock 500 → error UI

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 20: Deployment Research: Render + Cloudinary
**Labels**: `research` `deployment` `documentation` `priority: should` `size: M`
**Assignee**: Chris

> **Technical Terms**:
> - Research spike: A time-boxed investigation. The output is knowledge and a recommendation, not a finished feature
> - Ephemeral filesystem: Disk storage that is wiped whenever the server restarts or redeploys
> - Persistent disk: Storage that survives restarts and redeploys
> - Environment variables: Config/secrets set on the host (e.g. Render dashboard) instead of in the code
> - CDN (Content Delivery Network): Servers around the world that serve images/files quickly

**User Story**: As the PetPals team, we want to know how to deploy the app with persistent data and image storage so that pets, owners and uploaded photos aren't lost when the server restarts.

> **Why this matters**: Right now, uploaded images (Features 9, 10, 16) are saved into `public/images/`, and the production database is a SQLite file at `/app/storage/prod.sqlite3` (see `server/db/knexfile.js`). On many hosts the filesystem is **ephemeral**, so both could be **wiped on every redeploy**. This spike finds out whether that's true on Render and how to fix it.

> **Time-box**: Max half a day. If you get stuck, write down what you found and what's still unknown. That is a valid result for a spike.

#### Research questions:
- [ ] **Render (hosting)**:
  - How do we deploy an Express + Vite app on Render? Which build command and start command do we use (we already have `npm run build` and `npm start`)?
  - What does the **free tier** include and what are its limits (e.g. sleeping after inactivity, build minutes)?
  - Is the filesystem ephemeral? What happens to our SQLite file on redeploy? What would a persistent disk cost?
  - How do we set environment variables (`NODE_ENV=production`, Auth0 settings, Cloudinary keys)?
- [ ] **Cloudinary (image storage)**:
  - What does the free tier include (storage, bandwidth)?
  - How would our upload flow change? Compare (a) Multer → our server → Cloudinary vs (b) browser uploads directly to Cloudinary (unsigned upload preset).
  - What do we store in the DB instead of a local path (the Cloudinary `secure_url`)?
  - How do we keep the API secret out of git?
- [ ] **Database**:
  - Can SQLite work on Render, or do we need a hosted database (e.g. Render Postgres)? What would switching to Postgres mean for our Knex code and migrations?
- [ ] **Alternatives** (brief): Is there another host that would suit us better? One or two sentences each is enough.

#### Deliverables:
- [ ] A short write-up in `docs/deployment.md` covering: findings for each research question, costs/limits, a **recommendation**, and step-by-step deploy instructions the team could follow.
- [ ] **Stretch**: a proof of concept. Upload one image to Cloudinary from a tiny script or route on a separate branch and show the returned URL working.
- [ ] Present the findings to the team in the sprint review (5 min).

<details>
<summary>🧭 <strong>Guided path</strong>: where to start (click to open)</summary>

1. **Read the official docs first**, not blog posts (they go out of date quickly):
   - Render: [Deploy a Node Express app](https://render.com/docs/deploy-node-express-app), [Free instances](https://render.com/docs/free), [Persistent disks](https://render.com/docs/disks), [Environment variables](https://render.com/docs/configure-environment-variables)
   - Cloudinary: [Node.js SDK quick start](https://cloudinary.com/documentation/node_quickstart), [Upload presets](https://cloudinary.com/documentation/upload_presets)
2. **Check our own setup**: `package.json` scripts (`build`, `start`), `server/server.ts` (how production serves the client) and `server/db/knexfile.js` (the production DB path).
3. **Things to look out for**: on Render's free tier, check whether the filesystem is ephemeral and whether persistent disks need a paid plan. If so, SQLite + local images won't survive redeploys, and that's the key finding for the team.
4. **Cloudinary + Multer**: there are packages like `multer-storage-cloudinary` that let Multer upload straight to Cloudinary. Check they're maintained (last publish date, weekly downloads) before recommending one.
5. **Secrets**: Cloudinary gives you `CLOUDINARY_URL` (or cloud name + API key + secret). Locally it goes in `.env` (already in `.gitignore`), and on Render it goes in the dashboard's environment variables.
6. **Write-up template** for `docs/deployment.md`:
   ```md
   # Deployment Research
   ## TL;DR recommendation
   ## Render: findings
   ## Cloudinary: findings
   ## Database options
   ## Costs & limits
   ## Step-by-step deploy guide
   ## Open questions
   ```

</details>

**Files**:
- `docs/deployment.md` (new: research write-up)
- *(Read only)* `package.json`, `server/server.ts`, `server/db/knexfile.js`, `docs/multer.md`

**Definition of Done**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - Write-up answers every research question, with links to sources
- [ ] **Medium**
  - Clear recommendation with costs/limits, plus a step-by-step deploy guide someone else could follow
- [ ] **Hard**
  - Working proof of concept: an image uploaded to Cloudinary and its URL displayed in the app (on a separate branch)

**PR Checklist**:
- [ ] No API keys or secrets committed
- [ ] Sources linked for every claim about pricing/limits
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 21: Community Feed: Photo Posts
**Labels**: `enhancement` `frontend` `backend` `database` `auth` `priority: should` `size: L`

> **Technical Terms**:
> - Feed: A list of posts shown newest first (like Instagram or Facebook)
> - MVP (Minimum Viable Product): The smallest version of a feature that is still useful
> - Nullable foreign key: A link to another table that is allowed to be empty (a post *may* be about a pet, but doesn't have to be)

**User Story**: As a logged-in owner, I want to share photos of my pets with a short caption in a community feed so that other pet lovers can see what my pets are up to.

> **Idea by Dave.** This ticket is **part 1** of the community feed: photo posts only. Reactions are part 2 (Feature 22). **Video stories are out of scope** for this sprint (see the Parking Lot).

> **Depends on**: Feature 6 (`checkJwt`) and Feature 12 (owners have an `authId`). The image upload works like Features 9/10/16. See `docs/multer.md`. If Chris's deployment research (Feature 20) recommends Cloudinary, the upload can be switched over later, so keep the upload code in one place.

#### Backend:
- [ ] **Database Schema**:
  - Create a new migration for a `posts` table: `id` (auto-increment), `owner_id` (FK → `owners.id`), `pet_id` (FK → `pets.id`, **nullable**), `caption` (text), `image_url` (text), plus timestamps.
  - Create a seed file with at least 4 example posts (use images already in `public/images/`).
  - Add a `Post` interface in `models/posts.ts` (camelCase: `ownerId`, `petId`, `imageUrl`, `authorName`, `authorImage`, `petName`, `createdAt`).
- [ ] **Database Functions**: In a new `server/db/functions/posts.ts`:
  - `getPosts()`: all posts, newest first, including the author's name and avatar and the pet's name (if there is one).
  - `addPost(data)`: inserts a post and returns it.
- [ ] **Routes**: Create `server/routes/postRoutes.ts` and register it in `server/server.ts` at `/api/v1/posts`:
  - `GET /api/v1/posts` → 200 with an array (an empty array is fine).
  - `POST /api/v1/posts` → protected with `checkJwt`; accepts one image + `caption` + optional `petId`; 201 with the new post; 400 if there's no image, the file isn't an image, or the caption is over 280 characters; 403 if `petId` is a pet the user doesn't own.

#### Frontend:
- [ ] **API & hooks**:
  - `getPosts()` and `addPost()` in `client/apis/posts.ts`.
  - `client/hooks/use-posts.ts` (default export `usePosts`, with **useQuery**).
  - `client/hooks/use-add-post.ts` (default export `useAddPost`, with **useMutation**) that refreshes the feed on success.
- [ ] **Feed page** at `/feed`:
  - Posts shown newest first: photo, caption, author avatar + name, date, and a link to the pet's profile if the post is about a pet.
  - Loading state, empty state ("No posts yet. Share the first one! 📸") and error state.
  - Responsive: one column on phones, a grid on bigger screens.
  - Add a "Feed" link to the NavBar.
- [ ] **New post form** (logged-in users only; logged-out users see "Log in to share a photo"):
  - Image picker with preview, caption textarea with a character counter (`0 / 280`), and an optional "Which pet is this?" dropdown of the user's own pets.
  - Disable the button while posting, and clear the form after success.

<details>
<summary>🧭 <strong>Guided path: Backend</strong> (click to open)</summary>

1. **Migration**: `npm run knex -- migrate:make posts`:
   ```js
   table.increments('id').primary()
   table.string('owner_id').references('owners.id')
   table.integer('pet_id').references('pets.id').nullable().onDelete('SET NULL')
   table.text('caption')
   table.text('image_url')
   table.timestamps(true, true)
   ```
   `onDelete('SET NULL')`: if a pet is deleted, the post stays but is no longer linked to it.
2. **Seed order**: seed files run alphabetically, so `posts.js` would run **before** `pets.js`. Use the same fix the team chose for Feature 17 (e.g. numbered seed files).
3. **Query**: use a **left join** for pets, because `pet_id` can be empty and a normal (inner) join would drop those posts:
   ```ts
   db('posts')
     .join('owners', 'posts.owner_id', 'owners.id')
     .leftJoin('pets', 'posts.pet_id', 'pets.id')
     .select(
       'posts.id',
       'posts.caption',
       'posts.image_url as imageUrl',
       'posts.pet_id as petId',
       'posts.created_at as createdAt',
       'owners.name as authorName',
       'owners.profile_image as authorImage',
       'pets.name as petName',
     )
     .orderBy('posts.created_at', 'desc')
   ```
4. **Upload**: reuse the Multer setup from Features 9/10/16, saving to `public/images/posts/`. With multipart forms, text fields arrive as **strings** in `req.body`, so turn `petId` into a number (`Number(req.body.petId)`) and treat `''` as no pet.
5. **Ownership check**: get the logged-in owner from the JWT (`req.auth?.sub` → `getOwnerByAuthId()`). If a `petId` was sent, load the pet and check that `pet.ownerId === owner.id`, otherwise return 403. Never trust an `ownerId` sent by the browser.
6. **New router**: copy the shape of `ownerRoutes.ts` and keep the same try/catch + `console.error` + generic `{ error: '...' }` pattern.

</details>

<details>
<summary>🧭 <strong>Guided path: Frontend</strong> (click to open)</summary>

1. **API**: send the form as multipart with superagent:
   ```ts
   request
     .post('/api/v1/posts')
     .set('Authorization', `Bearer ${token}`)
     .field('caption', caption)
     .field('petId', petId ?? '')
     .attach('image', file)
   ```
   The `'image'` name must match `upload.single('image')` on the server.
2. **Query key**: `['posts']`. In `useAddPost`, invalidate it in `onSuccess` (see `client/hooks/use-adopt-pet.ts`).
3. **Component split** (suggestion): `client/pages/Feed.tsx` (page), `client/components/PostCard.tsx` (one post) and `client/components/NewPostForm.tsx` (form). Smaller pieces are easier to test and can be built in parallel.
4. **"Which pet?" dropdown**: reuse the owner's pets from Feature 7 (`getPetsByOwnerId`) through a hook, not a direct API call.
5. **Image preview**: `URL.createObjectURL(file)`, with descriptive `alt` text on posted images (e.g. use the caption, or `"Photo shared by <name>"`).
6. **Route + nav**: add `<Route path="/feed" element={<Feed />} />` to `client/routes.tsx` (above `*`), and `{ name: 'Feed', to: '/feed' }` to the `links` array in `NavBar.tsx`.

</details>

**Files**:
- `server/db/migrations/<timestamp>_posts.js` (new)
- `server/db/seeds/posts.js` (new)
- `server/db/functions/posts.ts` (new)
- `server/routes/postRoutes.ts` (new)
- `server/server.ts` (register the new router)
- `models/posts.ts` (new: `Post` interface)
- `client/apis/posts.ts` (new: getPosts, addPost functions)
- `client/hooks/use-posts.ts` (custom hook)
- `client/hooks/use-add-post.ts` (custom hook)
- `client/pages/Feed.tsx` (new)
- `client/components/PostCard.tsx` (new)
- `client/components/NewPostForm.tsx` (new)
- `client/routes.tsx` (`/feed` route)
- `client/components/layout/NavBar.tsx`
- `public/images/posts/` (new: upload destination)

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/posts` → list; feed renders photo, caption and author name for each post
  - **Backend**: DB `getPosts()` returns seeded posts newest first (including a post with no pet); Route: `GET /api/v1/posts` → 200 JSON
- [ ] **Medium**
  - **Frontend**: Nock empty array → "No posts yet" message; logged out → "Log in to share a photo" instead of the form; caption counter updates as you type
  - **Backend**: `POST` without an image → 400; caption over 280 chars → 400; valid post → 201
- [ ] **Hard**
  - **Frontend**: Nock POST 500 → error message shown, and the caption and image are **not** lost
  - **Backend**: `POST` without JWT → 401; `petId` belonging to another owner → 403; DB throws → `GET`/`POST /api/v1/posts` → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

### Feature 22 (Stretch): Community Feed: Reactions
**Labels**: `enhancement` `frontend` `backend` `database` `auth` `priority: stretch` `size: M`

> **Technical Terms**:
> - Toggle: One action that switches something on or off (click once to react, click again to remove it)
> - Composite unique constraint: A rule that a *combination* of columns can only appear once (one user can only give one ❤️ per post)
> - Aggregate query: A query that counts or sums rows (`COUNT ... GROUP BY`)

**User Story**: As a logged-in user, I want to react to posts in the community feed with ❤️, 😂 or 🐾 so that I can show some love without having to write a comment.

> **Idea by Dave.** This is **part 2** of the community feed. Start only once Feature 21's `GET /api/v1/posts` route is merged into `dev`.

#### Backend:
- [ ] **Database Schema**:
  - Create a new migration for a `reactions` table: `id`, `post_id` (FK → `posts.id`, delete reactions when the post is deleted), `owner_id` (FK → `owners.id`), `type` (one of `'love'`, `'haha'`, `'paw'`), plus timestamps.
  - The same owner can't add the same reaction type to the same post twice.
- [ ] **Database Functions**: In `server/db/functions/posts.ts` (or a new `reactions.ts`):
  - `toggleReaction(postId, ownerId, type)`: adds the reaction if it doesn't exist, removes it if it does.
  - Update `getPosts()` so each post includes its reaction counts, e.g. `reactions: { love: 3, haha: 0, paw: 1 }`.
- [ ] **Route**: `POST /api/v1/posts/:id/reactions` with `{ type }`. Protected with `checkJwt`. Responds 200 with the post's updated counts, 400 for an unknown `type` and 404 if the post doesn't exist.

#### Frontend:
- [ ] **API & hook**: `toggleReaction()` in `client/apis/posts.ts`, and `client/hooks/use-toggle-reaction.ts` (default export `useToggleReaction`, with **useMutation**).
- [ ] **Reaction buttons** on each `PostCard`:
  - Three buttons (❤️ 😂 🐾), each showing its count.
  - Highlight the ones the logged-in user has already given.
  - Logged-out users can see the counts but the buttons are disabled.
  - The count updates straight away (optimistic update), and rolls back if the request fails.

<details>
<summary>🧭 <strong>Guided path: Backend</strong> (click to open)</summary>

1. **Composite unique constraint** in the migration:
   ```js
   table.integer('post_id').references('posts.id').onDelete('CASCADE')
   table.string('owner_id').references('owners.id')
   table.string('type')
   table.unique(['post_id', 'owner_id', 'type'])
   ```
2. **Toggle logic**:
   ```ts
   const existing = await db('reactions').where({ post_id, owner_id, type }).first()
   if (existing) {
     await db('reactions').where({ id: existing.id }).del()
   } else {
     await db('reactions').insert({ post_id, owner_id, type })
   }
   ```
3. **Counting**: a single query for all posts:
   ```ts
   db('reactions')
     .select('post_id as postId', 'type')
     .count('id as count')
     .groupBy('post_id', 'type')
   ```
   Then in JavaScript, merge the counts into each post (start every post at `{ love: 0, haha: 0, paw: 0 }`).
4. **Validate `type`** against a list: `const allowed = ['love', 'haha', 'paw']`, and return 400 if it isn't one of them.
5. **"Did I react?"**: to highlight the user's own reactions, the GET route needs to know who is asking. Simplest option: a separate protected route `GET /api/v1/posts/my-reactions` that returns `[{ postId, type }]`. **Route order**: define it **above** any `GET /:id` route in `postRoutes.ts` (see "Route ordering gotcha" in `AGENTS.md`).

</details>

<details>
<summary>🧭 <strong>Guided path: Frontend</strong> (click to open)</summary>

1. **Keep the emojis in one place**: `const reactionTypes = [{ type: 'love', emoji: '❤️', label: 'Love' }, ...]`, then `.map()` over it to render the buttons.
2. **Accessibility**: each button gets an `aria-label` like `"Love, 3 reactions"` and `aria-pressed={iReacted}`. Wrap the emoji in `<span aria-hidden="true">`.
3. **Optimistic update** with TanStack Query: in `onMutate`, cancel the `['posts']` query, save the old data, and change the count in the cache. In `onError`, put the old data back. In `onSettled`, invalidate `['posts']`. Search the TanStack Query docs for "Optimistic Updates". Feature 4 (favourites) uses the same idea.

</details>

**Files**:
- `server/db/migrations/<timestamp>_reactions.js` (new)
- `server/db/functions/posts.ts` (toggleReaction, updated getPosts)
- `server/routes/postRoutes.ts`
- `models/posts.ts` (reaction counts on `Post`)
- `client/apis/posts.ts` (toggleReaction function)
- `client/hooks/use-toggle-reaction.ts` (custom hook)
- `client/components/PostCard.tsx`

**Tests**:
Select your level and tick the box before your PR.
Include bullet points from the previous levels.

- [ ] **Easy**
  - **Frontend**: Nock `GET /api/v1/posts` with counts → each post shows ❤️ 😂 🐾 with the right numbers
  - **Backend**: DB `toggleReaction()` adds a reaction, and calling it again removes it; `getPosts()` includes counts
- [ ] **Medium**
  - **Frontend**: Clicking ❤️ increases the count straight away; logged out → buttons disabled
  - **Backend**: Unknown `type` → 400; unknown post → 404; `POST /api/v1/posts/:id/reactions` → 200 updated counts
- [ ] **Hard**
  - **Frontend**: Nock POST 500 → count rolls back to the previous value
  - **Backend**: Without JWT → 401; DB throws → 500

**PR Checklist**:
- [ ] Cleared up `TODO` comments in the code you touched
- [ ] Removed stray `console.log`s
- [ ] Commit history has descriptive, meaningful messages
- [ ] PR description accurately describes the change

---

## Parking Lot (future sprints)

| Idea | Why it's parked | Stepping stone this sprint |
|---|---|---|
| **Community feed: video stories** | Needs video hosting/storage and processing, which SQLite and our server aren't set up for. | Feature 21 (Photo posts) + Feature 20 (Cloudinary can also host video) |
| **7-second cat videos** | Same video hosting problem as above. Could become part of video stories later. | Feature 14 (Sounds) scratches the same "fun" itch |
| **AI chatbot for adoption advice** | Needs a paid API key, secure secret handling and careful prompt design. | Feature 19 (Quiz) can be upgraded to AI later |
