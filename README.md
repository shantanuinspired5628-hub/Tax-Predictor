Tax Predictor – Professional Tax Dashboard
Tax Predictor is a web-based income tax estimation project designed to help salaried users estimate their tax liability for a selected financial year. Users can enter personal, professional, salary, and deduction details, choose the Old or New Tax Regime, and generate a professional tax invoice preview.
Features
- Tax estimation: Calculates estimated income tax from annual salary and other income.
- Old and New Tax Regimes: Allows users to select a regime for the calculation.
- Deduction inputs: Supports standard deduction and, in the Old Regime, inputs for professional tax, Section 80C, Section 80D, HRA exemption, and other deductions.
- Tax information dashboard: Displays tax rules, tax slab tables, and a summary of both regimes.
- Invoice generation: Creates an invoice-style summary containing taxpayer details, income, deductions, taxable income, tax, cess, and estimated monthly tax.
- Save as PDF: Uses the browser's print dialog so the invoice can be saved as a PDF.
- Light and dark themes: Includes a theme toggle and initially follows the device color-scheme preference.
- Responsive layout: Adapts the dashboard and forms for smaller screens.
Technology Stack
- HTML5 – page structure and forms
- CSS3 – styling, responsive layout, and light/dark themes
- JavaScript – form handling, tax calculations, invoice generation, and theme controls
- Google Fonts (Inter) – interface typography
This project is a front-end application. The supplied source contains no server-side framework or database integration.
Project Structure
tax9/
├── index.html   # Main dashboard and tax predictor form
├── style.css    # Styling, responsive rules, and themes
└── script.js    # Tax calculation and invoice-generation logic
Getting Started
Prerequisites
- A modern web browser (Chrome, Edge, Firefox, or similar)
- A code editor such as Visual Studio Code (optional)
Run Locally
1. Download or clone this repository.
2. Open the project folder.
3. Open index.html in your web browser.
   Using Visual Studio Code: You can also open the folder in VS Code and run index.html with the Live Server extension.
No package installation or build process is required.
How to Use
1. Open the Tax Predictor dashboard.
2. Select Tax Predictor or Open Tax Predictor.
3. Enter the personal and professional details requested in the form.
4. Enter annual salary, other income, and applicable deduction details.
5. Select the Old Regime or New Regime.
6. Click Generate Invoice.
7. Review the generated tax invoice.
8. Select Save as PDF to open the browser print dialog and save the invoice.
Use the Reset button to clear the form.
Calculation Overview
The JavaScript applies the following general steps:
1. Gross income = annual salary + other income.
2. Standard deduction is set to ₹75,000 for the New Regime or ₹50,000 for the Old Regime in the current project code.
3. For the Old Regime, the entered professional tax, Section 80C, Section 80D, HRA exemption, and other deductions are added to the standard deduction.
4. Taxable income = gross income − total deductions (with a minimum of zero).
5. Income tax is calculated using the selected regime's slab logic in script.js.
6. Health and Education Cess is calculated at 4% of the computed income tax.
7. Total tax liability = income tax + cess.
The invoice also displays an estimated monthly tax by dividing the total tax liability by 12.
Important Disclaimer
This project is intended for educational and demonstration purposes only. Its tax slab logic and deduction handling are implemented in the supplied JavaScript and may not cover every rule, exemption, rebate, surcharge, special rate, or taxpayer category applicable under Indian income-tax law. Tax rules can change between financial years. Do not use the result as a substitute for official tax computation or professional tax advice. Verify calculations against current official guidance before making financial or filing decisions.
Customization
- Update the displayed financial year and tax slab information in index.html.
- Modify tax slab and deduction calculations in script.js.
- Customize colors, spacing, and responsive styles in style.css.
License
No license information was included in the supplied project files. Add a license file if you intend to distribute or reuse the project under specific terms.
