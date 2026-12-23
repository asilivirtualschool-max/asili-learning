# Sanaa live classes

Catalogue of small online classes for ages 9 to 11. Each class has an assigned teacher. A parent or guardian buys a place on Gumroad. There are no accounts or logins.

## Put a class on sale

1. Publish the class as a product on Gumroad and copy its link, for example `https://asilivirtual.gumroad.com/l/your-product`.
2. Open `index.html` and find `const PAY={`.
3. Paste the link between the quotes beside that class and commit.

The **Buy a place** button then appears. Empty quotes show "Not on sale yet". Set the product's quantity limit on Gumroad to the group size, so a class cannot be oversold.

## Assign a teacher

In `index.html`, add the teacher once in `const TEACHERS={`, then put their key beside the class in `const TAUGHT_BY={`.

Before sales open, update the preview banner and remove the `noindex` line near the top of `index.html`.
