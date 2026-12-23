# Sanaa live classes

Preview catalogue of small online classes, with a teacher area at `teach.html`.

## How classes reach parents

1. A teacher signs in and sends a profile. It starts as **Waiting for approval**.
2. The teacher drafts a class. Only an approved teacher with a verified email can submit it.
3. A Sanaa reviewer publishes the class, asks for changes or closes it. Only reviewers can add the Gumroad link.
4. Editing a published class takes it off the catalogue until it is reviewed again.

The teacher area runs as a demo until Firebase is connected. Demo data stays in the visitor's browser.

## Switch on real teacher accounts

1. Create a separate Firebase project for Sanaa.
2. In Authentication, enable **Email/Password** and **Google**. Under Settings, add `asilivirtualschool-max.github.io` to the authorised domains.
3. Create a Firestore database in production mode. Paste in `firestore.rules` and publish it.
4. Register a web app and paste its config into `firebase-config.js` in place of `null`.
5. Create your own account in `teach.html` and verify your email. In Firestore, add a collection `admins` with a document whose ID is your user ID from Authentication. One field, such as `role: "reviewer"`, is enough.
6. Before inviting anyone, test with a second account: it must not be able to approve itself, publish a class or read other teachers.

The web config is public by design. The Firestore rules protect the data.

## Payment links

For classes built into `index.html`, paste the Gumroad product link beside the class in `const PAY={`. For teacher-created classes, a reviewer adds it in the Review screen. Empty links keep payment closed.

Before opening enrolment, remove the preview banner and the `noindex` line near the top of `index.html`.
