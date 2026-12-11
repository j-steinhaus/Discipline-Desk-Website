The Discipline Desk website, ready to move into a Whop website project.

index.html  the finished landing page, one self-contained file
CONTENT.md  all the page text, section by section
assets/     logos, banner and product images

When the Whop CLI is working: run `whop apps init --app_type website --name "Website" --dir my-website`,
then put these files in the new folder (or have Claude do it), check with `whop apps dev`, and publish with `whop apps deploy`.
Whop may want a different file layout, and `whop apps deploy` lists anything still missing.

Before launch: add the cohort and workbook checkout links and the manifesto email signup,
write your real About story, and have a lawyer review the terms and disclaimers.
