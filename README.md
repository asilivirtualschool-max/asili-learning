# Asili Virtual School

Supplementary live online classes in Maths, English, Science and Social Studies for Grades 4 and 5. Robert Wanyoike teaches every class. There are no accounts, and no payment is taken on the site. This is not a licensed school.

## How a booking works

1. A parent fills in the request form and sends it by WhatsApp or email. The site does not store or send anything itself.
2. Robert checks there is a place and replies with payment details.
3. After payment, Robert confirms the schedule and sends the consent form and joining details.

Never put bank or payment details in this public repository.

## Change where requests go

In `index.html`, edit the line that starts `const WHATSAPP=`. Use the full number with country code and no plus sign.

## Add another teacher later

Add the teacher once in `const TEACHERS={`, then put their key beside the class ID in `const TAUGHT_BY={}`.
