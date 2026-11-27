const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const modal = document.getElementById("predictorModal");
const openPredictorBtn = document.getElementById("openPredictorBtn");
const heroPredictorBtn = document.getElementById("heroPredictorBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalOverlay = document.getElementById("modalOverlay");
const taxForm = document.getElementById("taxForm");
const invoicePreview = document.getElementById("invoicePreview");
const resetBtn = document.getElementById("resetBtn");

let currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
html.setAttribute("data-theme", currentTheme);
themeToggle.textContent = currentTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  currentTheme = currentTheme === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", currentTheme);
  themeToggle.textContent = currentTheme === "dark" ? "☀️" : "🌙";
});

function openModal() {
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

openPredictorBtn.addEventListener("click", openModal);
heroPredictorBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

resetBtn.addEventListener("click", () => {
  taxForm.reset();
});

function getNum(id) {
  return Number(document.getElementById(id).value) || 0;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Math.max(0, amount || 0));
}

function calculateOldRegimeTax(taxableIncome) {
  let tax = 0;

  if (taxableIncome <= 250000) {
    tax = 0;
  } else if (taxableIncome <= 500000) {
    tax = (taxableIncome - 250000) * 0.05;
  } else if (taxableIncome <= 1000000) {
    tax = 12500 + (taxableIncome - 500000) * 0.20;
  } else {
    tax = 112500 + (taxableIncome - 1000000) * 0.30;
  }

  if (taxableIncome <= 500000) {
    tax = 0;
  }

  return tax;
}

function calculateNewRegimeTax(taxableIncome) {
  const slabs = [
    [400000, 0],
    [800000, 0.05],
    [1200000, 0.10],
    [1600000, 0.15],
    [2000000, 0.20],
    [2400000, 0.25],
    [Infinity, 0.30]
  ];

  let tax = 0;
  let previous = 0;

  for (const [limit, rate] of slabs) {
    if (taxableIncome > previous) {
      const taxablePart = Math.min(taxableIncome, limit) - previous;
      tax += taxablePart * rate;
      previous = limit;
    } else {
      break;
    }
  }

  if (taxableIncome <= 1200000) {
    tax = 0;
  }

  return tax;
}

function buildInvoice(data) {
  const today = new Date().toLocaleDateString("en-IN");
  return `
    <div class="invoice-box">
      <div class="invoice-header">
        <div>
          <h2>Professional Tax Invoice</h2>
          <p>Tax Predictor Dashboard</p>
          <p><strong>Date:</strong> ${today}</p>
        </div>
        <div>
          <h3>Invoice Details</h3>
          <p><strong>Financial Year:</strong> ${data.financialYear}</p>
          <p><strong>Regime:</strong> ${data.regimeLabel}</p>
          <p><strong>Status:</strong> Generated</p>
        </div>
      </div>

      <div class="invoice-card-grid">
        <div class="invoice-card">
          <h3>Personal Details</h3>
          <p><strong>Name:</strong> ${data.fullName}</p>
          <p><strong>PAN:</strong> ${data.panNumber}</p>
          <p><strong>Age:</strong> ${data.age}</p>
          <p><strong>City:</strong> ${data.city}</p>
        </div>

        <div class="invoice-card">
          <h3>Professional Details</h3>
          <p><strong>Company:</strong> ${data.companyName}</p>
          <p><strong>Employee ID:</strong> ${data.employeeId}</p>
          <p><strong>Designation:</strong> ${data.designation}</p>
          <p><strong>Year:</strong> ${data.financialYear}</p>
        </div>
      </div>

      <table class="invoice-table">
        <thead>
          <tr>
            <th>Particular</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Annual Salary</td><td>${formatCurrency(data.annualSalary)}</td></tr>
          <tr><td>Other Income</td><td>${formatCurrency(data.otherIncome)}</td></tr>
          <tr><td>Gross Income</td><td>${formatCurrency(data.grossIncome)}</td></tr>
          <tr><td>Standard Deduction</td><td>${formatCurrency(data.standardDeduction)}</td></tr>
          <tr><td>Professional Tax</td><td>${formatCurrency(data.professionalTax)}</td></tr>
          <tr><td>Section 80C</td><td>${formatCurrency(data.section80C)}</td></tr>
          <tr><td>Section 80D</td><td>${formatCurrency(data.section80D)}</td></tr>
          <tr><td>HRA Exemption</td><td>${formatCurrency(data.hraExemption)}</td></tr>
          <tr><td>Other Deductions</td><td>${formatCurrency(data.otherDeductions)}</td></tr>
          <tr><td>Total Deductions</td><td>${formatCurrency(data.totalDeductions)}</td></tr>
          <tr><td>Taxable Income</td><td>${formatCurrency(data.taxableIncome)}</td></tr>
          <tr><td>Income Tax</td><td>${formatCurrency(data.taxAmount)}</td></tr>
          <tr><td>Health & Education Cess (4%)</td><td>${formatCurrency(data.cess)}</td></tr>
        </tbody>
      </table>

      <div class="invoice-total">
        <p><strong>Total Tax Liability:</strong> ${formatCurrency(data.totalTax)}</p>
        <p><strong>Estimated Monthly Tax:</strong> ${formatCurrency(data.totalTax / 12)}</p>
        <p><strong>Note:</strong> This invoice is generated for academic project demonstration.</p>
      </div>

      <div class="invoice-actions">
        <button type="button" class="primary-btn" onclick="window.print()">Save as PDF</button>
      </div>
    </div>
  `;
}

taxForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const formData = {
    fullName: document.getElementById("fullName").value.trim(),
    panNumber: document.getElementById("panNumber").value.trim().toUpperCase(),
    age: document.getElementById("age").value.trim(),
    city: document.getElementById("city").value.trim(),
    companyName: document.getElementById("companyName").value.trim(),
    employeeId: document.getElementById("employeeId").value.trim(),
    designation: document.getElementById("designation").value.trim(),
    financialYear: document.getElementById("financialYear").value.trim(),
    annualSalary: getNum("annualSalary"),
    otherIncome: getNum("otherIncome"),
    professionalTax: getNum("professionalTax"),
    section80C: getNum("section80C"),
    section80D: getNum("section80D"),
    hraExemption: getNum("hraExemption"),
    otherDeductions: getNum("otherDeductions"),
    regime: document.getElementById("regime").value
  };

  const grossIncome = formData.annualSalary + formData.otherIncome;
  const standardDeduction = formData.regime === "new" ? 75000 : 50000;

  let totalDeductions = standardDeduction;

  if (formData.regime === "old") {
    totalDeductions +=
      formData.professionalTax +
      formData.section80C +
      formData.section80D +
      formData.hraExemption +
      formData.otherDeductions;
  }

  const taxableIncome = Math.max(0, grossIncome - totalDeductions);
  const taxAmount = formData.regime === "new"
    ? calculateNewRegimeTax(taxableIncome)
    : calculateOldRegimeTax(taxableIncome);

  const cess = taxAmount * 0.04;
  const totalTax = taxAmount + cess;

  const invoiceData = {
    ...formData,
    grossIncome,
    standardDeduction,
    totalDeductions,
    taxableIncome,
    taxAmount,
    cess,
    totalTax,
    regimeLabel: formData.regime === "new" ? "New Regime" : "Old Regime"
  };

  invoicePreview.classList.remove("empty-preview");
  invoicePreview.innerHTML = buildInvoice(invoiceData);

  closeModal();
  location.hash = "invoiceSection";
});