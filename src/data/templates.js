export const TEMPLATES = {
  fraud_detect: {
    label: "Fraud detection alert",
    prompt:
      "A customer's card was used for a $2,340 purchase at an electronics store in Miami. Their usual spending is under $200/transaction and they live in Portland, OR. Classify this transaction as fraudulent or legitimate and explain your reasoning in 2 sentences.",
  },
  kyc_summary: {
    label: "KYC doc summary",
    prompt:
      "Summarize the following KYC document extract for a compliance officer, flagging any high-risk indicators: 'Customer: Aleksandr Petrov. DOB: 1981-03-12. Country of origin: Russia. Occupation: Private investor. Source of funds: Real estate sales. PEP status: No.' Keep it under 60 words.",
  },
  risk_score: {
    label: "Risk scoring narrative",
    prompt:
      "Generate a short credit risk narrative for a borrower with a 620 FICO score, 3 years employment history, $85k annual income, and a requested loan of $25,000 over 5 years. Flag the top 2 risk factors.",
  },
  tx_classify: {
    label: "Transaction classifier",
    prompt:
      "Classify each transaction into one of: [grocery, dining, travel, utilities, entertainment, finance, other]. Transactions: '$142 — Whole Foods', '$38 — Netflix', '$890 — Delta Airlines', '$55 — Con Edison', '$23 — Shake Shack'.",
  },
  earnings_qa: {
    label: "Earnings report Q&A",
    prompt:
      "Q3 2024 earnings: revenue $4.2B (+12% YoY), net income $380M (-8% YoY), EPS $1.14, guidance raised to $16.5B for FY2024. Answer: Is this a beat or miss? What is the key concern for investors? Keep it under 80 words.",
  },
};

export const MOCK_RESPONSES = {
  fraud_detect: {
    claude:
      "This transaction is highly suspicious and should be flagged as fraudulent. A $2,340 electronics purchase in Miami against a Portland-based customer with a $200 spend norm represents an 11.7x anomaly with a cross-country location mismatch — both top indicators of card-not-present fraud. Recommend immediate hold and OTP verification.",
    gpt4o:
      "This transaction is highly suspicious and should be flagged as likely fraudulent. The combination of an unusually high amount ($2,340 vs typical under $200), geographic anomaly (Miami purchase vs Portland residence), and electronics category — a common fraud target — warrants immediate hold and customer verification.",
    gemini:
      "Flagged as high-risk fraud. Key indicators: 11.7x over typical spend, cross-country location mismatch, and electronics retail — all hallmarks of card-not-present fraud. Recommend temporary card freeze pending customer confirmation.",
    llama:
      "This transaction exhibits multiple fraud indicators: amount is 10x the customer's norm, location is inconsistent with residence, and electronics stores are high-fraud merchants. Classification: Likely Fraudulent. Suggest immediate SMS verification.",
  },
  kyc_summary: {
    claude:
      "Petrov, A. — Russian national, private investor, real estate-sourced funds. Non-PEP confirmed. Risk level: HIGH. Three compounding flags: (1) Russian jurisdiction triggers mandatory sanctions screening, (2) private investor status limits income auditability, (3) real estate proceeds are a top-3 AML typology globally. Enhanced due diligence required before onboarding.",
    gpt4o:
      "Summary: Aleksandr Petrov, Russian national, private investor with real estate-sourced funds. Not a PEP. Risk flags: Russian origin (elevated sanctions/AML risk), private investor occupation (limited income transparency), real estate source of funds (common in money laundering typologies). Recommend enhanced due diligence.",
    gemini:
      "KYC Summary — Petrov, A. (RU, b.1981): Non-PEP private investor. Source: RE sales. Risk: MEDIUM-HIGH. Elevated jurisdiction risk, opaque income source, real estate commonly cited in AML cases. EDD recommended before account activation.",
    llama:
      "Customer presents moderate-to-high risk. Russian nationality triggers elevated jurisdiction screening. Private investor with real estate income lacks clear audit trail. Non-PEP confirmed. Recommend enhanced due diligence and adverse media screening.",
  },
  risk_score: {
    claude:
      "Moderate risk — conditionally approvable. Income-to-payment ratio is healthy at ~29% DTI and 3-year employment provides stability. Primary risk factors: (1) 620 FICO sits 80 points below prime threshold, statistically correlating with 2.1x higher 90-day delinquency rates. (2) Unsecured 60-month term amplifies life-event exposure. Suggested APR band: 15.9–19.9%.",
    gpt4o:
      "Moderate risk profile. Positive factors: stable 3-year employment, reasonable DTI at ~29%. Risk factors: (1) Below-prime FICO of 620 suggests prior delinquency — increases default probability ~2.3x vs prime. (2) Loan-to-income ratio of 29% is at the upper threshold for unsecured lending.",
    gemini:
      "Risk: MODERATE. DTI acceptable at ~29%. Top concerns: 620 FICO indicates subprime history and 5-year unsecured term on $25k elevates exposure to life-event default risk. Recommend rate tier: 14.9–18.5% APR.",
    llama:
      "Borderline approved. $85k income supports repayment. Primary risks: (1) 620 FICO is below prime cutoff — review for recent late payments. (2) $25k over 60 months = ~$500/mo estimated payment; verify no undisclosed obligations.",
  },
  tx_classify: {
    claude:
      "$142 Whole Foods → grocery | $38 Netflix → entertainment | $890 Delta Airlines → travel | $55 Con Edison → utilities | $23 Shake Shack → dining. All five classified with high confidence. No ambiguous merchants detected.",
    gpt4o:
      "$142 Whole Foods → grocery | $38 Netflix → entertainment | $890 Delta Airlines → travel | $55 Con Edison → utilities | $23 Shake Shack → dining",
    gemini:
      "Whole Foods $142: grocery. Netflix $38: entertainment. Delta $890: travel. Con Edison $55: utilities. Shake Shack $23: dining.",
    llama:
      "1. $142 Whole Foods = grocery\n2. $38 Netflix = entertainment\n3. $890 Delta Airlines = travel\n4. $55 Con Edison = utilities\n5. $23 Shake Shack = dining",
  },
  earnings_qa: {
    claude:
      "Mixed result — top-line beat, bottom-line miss. Revenue growth of 12% YoY is strong and raised FY guidance signals management confidence. The critical concern: net income contracting 8% while revenue grows 12% implies a ~20pt margin compression — likely from headcount, infrastructure, or one-time charges. Investors will focus on the operating leverage path in Q4.",
    gpt4o:
      "Mixed beat: Revenue beat consensus (+12% YoY) and raised FY guidance signal operational strength. Key concern: net income fell 8% YoY despite revenue growth, indicating margin compression. Investors should watch Q4 operating leverage closely.",
    gemini:
      "Partial beat. Revenue and guidance are positives. The concern: net income declining 8% on 12% revenue growth points to significant cost expansion — margins are being squeezed. This will be the focal point on the earnings call.",
    llama:
      "Top-line beat, bottom-line miss. Revenue growth is healthy but profit contraction (-8%) is the red flag. Raised guidance provides cover but markets will pressure management on margin expansion path.",
  },
};