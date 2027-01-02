# Transfer tapes without carrier: independent review (Claude), 2 January 2027

Research for issue #21. Not published. A preview or merge needs Darek's approval.
It reviews `research/transfer-tapes-checkpoint-01.json` on branch `research/transfer-tapes`.

- `additions.csv`: grades missing from the checkpoint. `status` is `published` or `check`, with `checkReason`.
- `corrections.csv`: field values for checkpoint rows. `kind` says whether an empty field is filled or a value changes.
- `liner-variants.csv`: numbers with the same adhesive and thickness that differ only in liner or roll format.
- `holds.csv`: scrim tapes, film carriers, heat-activated films and grades without data.
- `claude-transfer-tapes.json`: everything above, with counts.

Notes
- Thickness is the adhesive without liner. `thicknessPublished` keeps the original mil value where I converted it.
- Peel values keep the maker's unit and conditions. Compare them only when angle, time and surface match.
- Ratings marked "(family)" apply to a product family, not to one grade.
- Values were read from the text of web pages and PDFs. Tables can lose their column order, so check a sample before release.

Update, 2 January 2027, after PR #22: 3M 96042 has a PET carrier and must leave the transfer group. The Saint-Gobain 80xx and 91xx grades that PR #22 found on current product pages are no longer marked check; 8030, 8031 and 8036 still are.
