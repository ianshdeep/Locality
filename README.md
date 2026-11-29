# LoCality

LoCality connects customers with service providers in their area. Customers can discover nearby services, view provider details, manage bookings, and maintain a customer profile. Providers can publish and edit service listings, choose a map location, upload business photos, and manage booking requests.

## Tech stack

- React and Vite
- Firebase Authentication
- Cloud Firestore
- Leaflet and OpenStreetMap
- Cloudinary for provider photos

## Requirements

Install a current Node.js LTS release and npm.

## Local setup

1. Clone this repository and open its root folder (`Locality`).
2. Install dependencies:

   ```sh
   npm install
   ```

3. Copy `.env.example` to `.env.local` and replace the Firebase values with the Web app configuration from your Firebase project. Set the Cloudinary cloud name and unsigned upload preset too.
4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open the local URL printed by Vite.

Vite reads `.env.local` only at startup. Restart the dev server after changing environment values.

## Firebase setup

- Register a Firebase Web app and set the `VITE_FIREBASE_*` variables in `.env.local`.
- Enable Email/Password and Google under **Authentication → Sign-in method**.
- Create a Cloud Firestore database.
- Publish the rules from `firestore.rules` using **Firestore Database → Rules**.
- Add your local and production hostnames to Firebase Authentication's authorized domains.

The client Firebase config is included at runtime through Vite environment variables. Firebase API keys identify the client project; use Firestore security rules to protect data. Never commit service-account credentials or private keys.

## Cloudinary setup

- Create an unsigned upload preset named `locality_provider_images` (or update `VITE_CLOUDINARY_UPLOAD_PRESET` to your preset name).
- Restrict uploads to images and set an upload size limit in Cloudinary.
- Set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` in `.env.local`.
- Provider listings support up to five JPG, PNG, or WebP photos, each up to 5 MB.

Do not put a Cloudinary API secret in frontend code or in a `VITE_*` variable. Unsigned presets are public; restrict the preset's allowed formats, size, and upload behavior.

## Available commands

```sh
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

## Project layout

```text
Locality/
├── public/                 # Static assets and legacy vendor libraries
├── src/
│   ├── component/
│   │   ├── customer/       # Public pages, layout, navigation, signup
│   │   └── dashboard/      # Customer and provider dashboards
│   ├── assets/             # Imported app assets
│   ├── cloudinary.js       # Browser image-upload helper
│   ├── firebase.js         # Firebase Auth and Firestore setup
│   ├── App.jsx             # Routes and authenticated app state
│   └── index.css           # App styles
├── firestore.rules         # Firestore security rules
├── firebase.json           # Firebase CLI rules configuration
├── .env.example            # Safe environment-variable template
└── package.json
```

## Publishing

Keep `.env.local`, `node_modules/`, and `dist/` out of Git. The repository `.gitignore` excludes these. Before deploying, verify Firestore rules and Firebase authorized domains in the target project, and set the matching environment variables in the hosting provider.
