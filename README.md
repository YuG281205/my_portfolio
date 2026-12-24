# Yug Jhaveri — Generative AI Engineer Portfolio

A responsive React + Vite portfolio with animated sections, project cards, skill groups, education, hackathons, and contact links.

## Run locally

1. Install Node.js (LTS).
2. Extract this folder and open a terminal inside it.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Personalize before publishing

### 1. Profile photo
In `src/App.jsx`, find the `.portrait-placeholder` block in the hero section. Replace it with an image element using your own photo. Example:

```jsx
<img className="profile-photo" src="/profile.jpg" alt="Yug Jhaveri" />
```

Put `profile.jpg` in the `public/` folder and add suitable CSS for `.profile-photo`.

### 2. Project screenshots
Each project has a designed visual placeholder. Replace `<ProjectVisual ... />` in the project card with your own screenshot, for example:

```jsx
<img className="project-screenshot" src="/images/tokenguard.png" alt="TokenGuard dashboard" />
```

Put screenshots in `public/images/`. The current previews are illustrative placeholders, not actual screenshots of the applications.

### 3. Internship details
In `src/App.jsx`, search for `INTERNSHIP · DETAILS TO BE ADDED`. Update the Technovate.One timeline item with your designation, duration, responsibilities, tools, and achievements when ready.

### 4. Project repository links
In the `projects` array in `src/App.jsx`, add the correct repository URL to the `repo` field for CoreInventory, Indus-GUI-APP, and Ghuma Supermarket Billing System. The TokenGuard repository link is already added.

### 5. Confirm before publishing
- Verify CGPA (currently shown as 9.2+).
- Verify education dates, hackathon details, and all project descriptions.
- Add your profile photo and real project screenshots.
- Add the internship details when ready.
- Check every link and proofread the final content.

## Stack

- React 18
- Vite
- Motion for React
- Lucide React
- Custom responsive CSS

## Connect the contact form to Google Forms
1. Create a Google Form with three questions: Name, Email, Message (leave "collect email addresses" and sign-in limits off).
2. Menu (⋮) → Get pre-filled link, type sample answers, then copy the link.
3. The link contains the form ID (after /d/e/) and three entry.123456 numbers. Paste them into `FORM` in `src/ContactForm.jsx`.
4. Submit a test message and check the form's Responses tab.

Until then, the form opens the visitor's email app.
