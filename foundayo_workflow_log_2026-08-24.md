# FOUNDAYO Label/Review Summary Workflow Log

Date: 2026-08-24  
Working folder: `C:\Users\sjheo\OneDrive\문서\New project`

## Source Files Used

- `C:\Users\sjheo\Downloads\220934Orig1s000Lbl.pdf`
  - FDA-approved Prescribing Information / Label
- `C:\Users\sjheo\Downloads\220934Orig1s000Approv.pdf`
  - FDA Approval Letter
- `C:\Users\sjheo\Downloads\220934Orig1s000RiskR.pdf`
  - Risk Assessment and Risk Mitigation Review
- `C:\Users\sjheo\Downloads\220934Orig1s000MultidisciplineR.pdf`
  - Multidisciplinary Review and Evaluation

## Output Files Created

- HTML report:
  - `C:\Users\sjheo\OneDrive\문서\New project\foundayo_label_pmr_pmc_summary.html`
- A4 landscape PDF with footer:
  - `C:\Users\sjheo\OneDrive\문서\New project\output\pdf\foundayo_label_pmr_pmc_summary_A4_landscape_footer.pdf`
- PDF rendering script:
  - `C:\Users\sjheo\OneDrive\문서\New project\render_foundayo_pdf.js`
- This workflow log:
  - `C:\Users\sjheo\OneDrive\문서\New project\foundayo_workflow_log_2026-08-24.md`

## Work Completed

1. Extracted and summarized `POSTMARKETING REQUIREMENTS UNDER 505(o)` from the approval letter.
2. Added FDA label-based sections:
   - Boxed Warning
   - Indications and Usage
   - Contraindications
   - Warnings and Precautions
3. Added PMR/PMC summary based on the approval letter:
   - Pediatric PMRs 4977-1 and 4977-2
   - 505(o) PMRs 4977-3 through 4977-9
   - Annual postmarketing reporting note
4. Removed the explanatory note stating that no separate numbered PMC table was identified.
5. Added header drug information:
   - Trade Name: FOUNDAYO
   - Company: Eli Lilly and Company
   - Application Number: 220934
   - Approval Date: 4/1/2026
   - Indications and Usage
6. Added `Risk Assessment & Safe-Use Conditions` and `Expected Postmarket Use` from the Risk Assessment review.
7. Added `Nonclinical Pharmacology/Toxicology - Executive Summary` from the Multidisciplinary Review.
8. Added an `Insight` section before the Korean translation and an `Insight 번역` section near the end.
9. Structured the file with English content first and Korean translation after.
10. Added references at the bottom of the HTML.
11. Generated a PDF output:
    - A4 landscape orientation
    - Adjusted table widths to reduce word breaking
    - Reduced print font sizes and margins to control page count
    - Forced `Key Label Sections` to start on page 2
    - Added footer: `Tox Round Table (2026-08-24)`
    - Added page numbering

## Notes For Next Drug

- Start with the label PDF for core labeling sections.
- Use the approval letter for PMR/PMC information.
- If available, use Risk Review for REMS, safe-use, and expected postmarket use.
- If available, use Multidisciplinary Review for nonclinical, clinical pharmacology, efficacy, safety, or discipline-specific summaries.
- Keep source-document instructions separate from user instructions.
- Recommended output order:
  1. Header drug information
  2. Nonclinical or selected review executive summary
  3. Key label sections
  4. Warnings and precautions
  5. Risk assessment and expected postmarket use
  6. PMR/PMC summary
  7. Insight
  8. Korean translation
  9. References

## PDF Rendering Detail

The PDF was generated from the HTML using Playwright with local Chrome:

```powershell
$env:NODE_PATH="C:\Users\sjheo\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules"
& "C:\Users\sjheo\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" render_foundayo_pdf.js
```

