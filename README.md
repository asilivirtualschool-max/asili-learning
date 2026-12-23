# Sanaa live classes

Catalogue of small online classes in Maths, English, Science and Social Studies for Grades 4 and 5. Robert Wanyoike teaches every class. A parent or guardian buys a place on Gumroad. There are no accounts or logins.

## Put a class on sale

1. Publish the class as a product on Gumroad and copy its link, for example `https://asilivirtual.gumroad.com/l/your-product`.
2. Open `index.html` and find `const PAY={`.
3. Paste the link between the quotes beside that class and commit.

The **Buy a place** button then appears. Empty quotes show "Not on sale yet". Set the product's quantity limit on Gumroad to the group size, so a class cannot be oversold.

## Add another teacher later

In `index.html`, add the teacher once in `const TEACHERS={`, then put their key beside the class ID in `const TAUGHT_BY={}`. Any class not listed there is taught by Robert.

Before sales open, update the preview banner and remove the `noindex` line near the top of `index.html`.
