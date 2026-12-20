# Campora

Campora is a responsive Nigerian property marketplace for discovering, buying, renting, and listing homes.

## What is included

- Buy and rent search with location, property type, price, and bedroom filters
- Property cards, detail view, and browser-persisted saved homes
- Responsive homepage and owner/agent listing form
- Firebase-ready listing publishing with anonymous authentication
- **Base64-only image flow:** sample property photos are `data:image/...;base64` strings. Listing uploads are read as Base64 data URLs and sent to Firebase Storage with `uploadString(..., "data_url")` — no remote image URL is uploaded by the client.

## Run locally

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Configure Firebase

1. Create a Firebase project and register a Web app.
2. Copy `.env.example` to `.env.local`, then populate every `NEXT_PUBLIC_FIREBASE_*` field from the Firebase app settings.
3. In **Firebase Authentication**, enable the **Anonymous** sign-in provider.
4. Create a Firestore database and a Storage bucket.
5. Deploy the included `firestore.rules` and `storage.rules` with the Firebase CLI, or paste them into the Firebase Console rules editors.

```bash
npm install -g firebase-tools
firebase login
firebase use YOUR_PROJECT_ID
firebase deploy --only firestore:rules,storage
```

Once configured, submitted photos are converted in the browser to Base64 data URLs. Firebase Storage decodes those data URLs when `uploadString` stores them, and Firestore keeps the Storage path and download URL alongside the pending property record.

> Firebase has practical size limits, so Campora permits up to five images of 4 MB each. Use compressed property photos for faster uploads.

## Quality checks

```bash
npm run typecheck
npm run build
```
