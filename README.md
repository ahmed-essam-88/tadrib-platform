# TADRIB

An Arabic/English learning platform built with Next.js (App Router): course catalogue with search and categories, course pages with a real curriculum, a lesson reader with per-lesson progress and scored quizzes, an enrolment step, and an instructor area to add courses and lessons and confirm enrolments.

- Full name in the footer and on the About page: احمد عصام محمد توفيق حسن
- Contact and payment: 01203151804 (Vodafone Cash / InstaPay). Enrolment is free to request; any payment is a transfer confirmed by hand.
- No payment gateway, no card data, no database. Data lives in `data/courses.json` and `data/enrolments.json`; in production they are read and written through the GitHub Contents API when `GH_TOKEN_STORE` is set.
- Instructor sign-in: owner email (`ADMIN_EMAIL`) plus `ADMIN_PASSWORD`. Without `ADMIN_PASSWORD` the area stays closed.
- Arabic UI uses El Messiri; `/ar` renders RTL.


## Privacy

The site never stores a visitor's name, phone, address, note or transfer reference. Orders and enrolments keep only a reference, item or course, quantity, amount, status and timestamp. Visitors type their details into the form, but those stay in the browser: the page builds a WhatsApp message to the owner from them and nothing is sent to the server.
