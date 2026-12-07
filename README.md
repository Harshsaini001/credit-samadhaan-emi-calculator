# EMI Calculator — Credit Samadhaan Stage 2

A responsive EMI calculator built with React, Vite and CSS.

## Features
- Loan amount, annual interest rate and tenure inputs
- Synchronized numeric inputs and range sliders
- Monthly EMI, total interest and total repayment
- Principal-versus-interest visual breakdown
- Zero-interest edge case handling
- Reset action and responsive layout
- INR formatting using the Indian numbering system

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build
```bash
npm run build
```

## Formula
For a monthly reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where `P` is principal, `r` is monthly interest rate (annual rate / 12 / 100), and `n` is the number of monthly instalments. When the interest rate is zero, EMI is `P / n`.

## Assumptions
The calculator assumes a fixed annual interest rate and equal monthly instalments. Actual lender charges, fees, insurance, floating-rate changes and rounding may affect the final repayment schedule. This is an estimate, not a loan offer.
