// Generated rule packs bundle for PassportReady — do not edit directly
// Source of truth: data/country-rules.json
// Last generated: 2026-11-29T15:32:10.456Z
window.RULE_PACKS = {
  "IN": {
    "country_code": "IN",
    "country_name": "India",
    "authority_name": "Passport Seva · Consular, Passport & Visa Division, Ministry of External Affairs",
    "official_portal_url": "https://www.passportindia.gov.in/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "effective_from": "2026-01-01",
    "jurisdictions": [
      {
        "name": "Domestic (Regional Passport Offices & PSK/POPSK)",
        "application_channel": "domestic",
        "source_url": "https://www.passportindia.gov.in/"
      },
      {
        "name": "Overseas Consular Services (Indian Embassies & Consulates via VFS/BLS)",
        "application_channel": "consular",
        "source_url": "https://embassy.passportindia.gov.in/"
      }
    ],
    "age_bands": [
      {
        "label": "Infant / young child (under 5)",
        "min_age": 0,
        "max_age": 4,
        "age_basis_source": "https://www.passportindia.gov.in/"
      },
      {
        "label": "Child / minor (5 to 17)",
        "min_age": 5,
        "max_age": 17,
        "age_basis_source": "https://www.passportindia.gov.in/"
      },
      {
        "label": "Adult (18 to 60)",
        "min_age": 18,
        "max_age": 60,
        "age_basis_source": "https://www.passportindia.gov.in/"
      },
      {
        "label": "Senior citizen (above 60 years)",
        "min_age": 61,
        "max_age": null,
        "age_basis_source": "https://www.passportindia.gov.in/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a citizen of India by birth, descent, registration, or naturalization.",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/citizenshipNorms",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Minors require parental consent through Annexure D/C.",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/citizenshipNorms",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Senior citizen concession (10% rebate on basic passport fee) requires the applicant to be above the age of 60 years at the time of fresh application (Passports (Amendment) Rules, 2026, G.S.R. 516(E)).",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
            "last_reviewed": "2026-10-21"
          }
        ],
        "steps": [
          {
            "step": "Register and create an account on Passport Seva Online Portal (passportindia.gov.in).",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit"
          },
          {
            "step": "Fill out Form for Fresh Passport online and submit.",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit"
          },
          {
            "step": "Pay the application fee online (SBI / NetBanking / UPI / Credit/Debit) and schedule appointment at nearest PSK or Post Office PSK (POPSK).",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit"
          },
          {
            "step": "Attend in-person appointment with original supporting documents for biometric capture and document verification.",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit"
          },
          {
            "step": "Undergo police verification at your local police jurisdiction.",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit"
          },
          {
            "step": "Receive passport delivered by India Post Speed Post.",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit"
          }
        ],
        "documents": [
          {
            "document_name": "Proof of Date of Birth (Birth Certificate, School Leaving Certificate, PAN card, Aadhaar card, or Service Record)",
            "requiredness": "required",
            "conditions": "Birth Certificate issued by municipal authority / Registrar of Births is standard; for applicants born on or after 26/01/1989, standard municipal/Panchayat birth certificate or Aadhaar/PAN is accepted under current relaxed MEA rules.",
            "accepted_alternatives": [
              "Birth Certificate by Municipal Corporation",
              "Aadhaar Card / e-Aadhaar",
              "PAN Card issued by Income Tax Dept",
              "School Leaving / Matriculation Certificate",
              "Policy Bond issued by Public Life Insurance Corporation"
            ],
            "original_or_copy": "Original + self-attested photocopy",
            "translation_or_legalisation": "English or Hindi official translation if in regional language",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Proof of Present Address (Aadhaar, Electricity/Water bill, Bank Passbook, Rent agreement, Employer cert)",
            "requiredness": "required",
            "conditions": "Must reflect residence for the immediate past 1 continuous year; if moved recently, multiple proofs covering the full 1-year period are mandatory.",
            "accepted_alternatives": [
              "Aadhaar Card with current address",
              "Water bill / Electricity bill (at least 2 consecutive bills within last year)",
              "Passbook of running bank account (Scheduled Public/Private bank)",
              "Spouse's passport copy (with same address)",
              "Registered Rent Agreement (minimum 1 year validity)"
            ],
            "original_or_copy": "Original + self-attested photocopy",
            "translation_or_legalisation": "Standard government language",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Proof of Non-ECR (Emigration Check Not Required) Status",
            "requiredness": "conditional",
            "conditions": "Required if applicant has passed 10th standard (Matriculation) or above, is a taxpayer, or meets other Non-ECR categories; without this, passport issued with ECR stamp.",
            "accepted_alternatives": [
              "Matriculation / 10th standard pass certificate",
              "Degree Certificate from recognized University",
              "Income Tax Assessment Order / returns for last 1 year",
              "Official Gazetted officer ID"
            ],
            "original_or_copy": "Original + photocopy",
            "translation_or_legalisation": "Recognized educational board certificate",
            "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "exception_for_infants": "Infants under age 5 must bring a physical 4.5 cm x 3.5 cm colour photo with plain white background, neutral expression, ears visible."
        },
        "fees": {
          "currency": "INR",
          "fiscal_year": 2026,
          "statutory_source": "Passports (Amendment) Rules, 2026, G.S.R. 516(E), Ministry of External Affairs, effective 1 July 2026",
          "effective_date": "2026-07-01",
          "standard_adult_36_pages": 2500,
          "standard_adult_60_pages": 3500,
          "minor_under_18": 1750,
          "tatkaal_additional_fee": 2500,
          "tatkaal_surcharge": 2500,
          "tatkaal_total_36_pages": 5000,
          "tatkaal_total_60_pages": 6000,
          "tatkaal_total_minor": 4250,
          "senior_child_discount_note": "A 10% rebate on the basic passport fee is available for fresh passport applications submitted by senior citizens (persons above the age of 60 years) and minor children up to the age of 8 years. Applies to normal fresh basic passport fee; applicability of the 10% basic rebate to Tatkaal applications is UNVERIFIED / CONFIRM AT OFFICIAL FEE CALCULATOR (official Tatkaal totals are ₹5,000 for 36-page, ₹6,000 for 60-page, and ₹4,250 for minor). Does not apply to re-issue or replacement of lost/damaged passports.",
          "fee_records": [
            {
              "currency": "INR",
              "amount": 2500,
              "base_amount": 2500,
              "emergency_surcharge": 0,
              "total_payable": 2500,
              "applicant_category": "adult_18_and_older",
              "application_channel": "domestic_online",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult 36-page passport or reissue (fresh applications for senior citizens above 60 years eligible for 10% rebate on basic fee: ₹2,250).",
              "applicable_conditions": "Indian citizens aged 18 and older. Passports (Amendment) Rules 2026 G.S.R. 516(E).",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 3500,
              "base_amount": 3500,
              "emergency_surcharge": 0,
              "total_payable": 3500,
              "applicant_category": "adult_18_and_older_jumbo",
              "application_channel": "domestic_online",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult 60-page jumbo booklet (fresh applications for senior citizens above 60 years eligible for 10% rebate on basic fee: ₹3,150).",
              "applicable_conditions": "Frequent travellers aged 18 and older. Passports (Amendment) Rules 2026 G.S.R. 516(E).",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 1750,
              "base_amount": 1750,
              "emergency_surcharge": 0,
              "total_payable": 1750,
              "applicant_category": "minor_under_18",
              "application_channel": "domestic_online",
              "validity_period": "5_years_or_until_18",
              "discount_eligibility": "Minors under 18 standard 36-page booklet (₹1,750; fresh children up to 8 years eligible for 10% rebate on basic fee: ₹1,575).",
              "applicable_conditions": "Minors under 18 years. Annexure D signed by parents required. Passports (Amendment) Rules, 2026, G.S.R. 516(E), Gazette No. 273829.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 5000,
              "base_amount": 2500,
              "emergency_surcharge": 2500,
              "total_payable": 5000,
              "applicant_category": "adult_tatkaal_36_pages",
              "application_channel": "domestic_tatkaal",
              "validity_period": "10_years",
              "discount_eligibility": "Tatkaal urgent processing total fee (₹2,500 base + ₹2,500 Tatkaal additional fee = ₹5,000 total). Potential 10% rebate on basic fee component for fresh senior applicants above 60 years (arithmetic ₹4,750) is UNVERIFIED / CONFIRM AT OFFICIAL FEE CALCULATOR.",
              "applicable_conditions": "Urgent Tatkaal dispatch (1–3 business days). Verification under MEA Tatkaal norms.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 6000,
              "base_amount": 3500,
              "emergency_surcharge": 2500,
              "total_payable": 6000,
              "applicant_category": "adult_tatkaal_60_pages",
              "application_channel": "domestic_tatkaal",
              "validity_period": "10_years",
              "discount_eligibility": "Tatkaal urgent processing total fee for 60-page booklet (₹3,500 base + ₹2,500 Tatkaal additional fee = ₹6,000 total). Potential 10% rebate on basic fee component for fresh senior applicants above 60 years (arithmetic ₹5,650) is UNVERIFIED / CONFIRM AT OFFICIAL FEE CALCULATOR.",
              "applicable_conditions": "Urgent Tatkaal dispatch (1–3 business days) for 60-page jumbo booklet.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 4250,
              "base_amount": 1750,
              "emergency_surcharge": 2500,
              "total_payable": 4250,
              "applicant_category": "minor_tatkaal_36_pages",
              "application_channel": "domestic_tatkaal",
              "validity_period": "5_years_or_until_18",
              "discount_eligibility": "Tatkaal urgent processing total fee for minors (₹1,750 base + ₹2,500 Tatkaal additional fee = ₹4,250 total). Potential 10% rebate on basic fee component for fresh children up to 8 years (arithmetic ₹4,075) is UNVERIFIED / CONFIRM AT OFFICIAL FEE CALCULATOR.",
              "applicable_conditions": "Urgent Tatkaal dispatch for minors under 18 years. Passports (Amendment) Rules, 2026, G.S.R. 516(E), Gazette No. 273829.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ],
          "senior_discount_verification_status": "verified",
          "senior_discount_verified_date": "2026-11-26",
          "senior_discount_source": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
          "senior_discount_note_updated": "Confirmed: 10% rebate on base fee for fresh applications by applicants aged 60+ (and children under 8 years). Does NOT apply to reissues, renewals, or lost/stolen replacements."
        },
        "processing_times": {
          "normal_days": "15 to 30 days including police verification",
          "tatkaal_days": "1 to 3 working days post police verification status"
        },
        "sources": [
          {
            "url": "https://www.passportindia.gov.in/",
            "publisher": "Ministry of External Affairs, Government of India",
            "page_title": "Passport Seva Official Portal",
            "claim_scope": "portal_navigation",
            "checked_at": "2026-10-18"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
            "publisher": "Ministry of External Affairs, Government of India",
            "page_title": "Tatkaal Passport Scheme Guidelines & Surcharge Schedule",
            "claim_scope": "urgent",
            "checked_at": "2026-10-18"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Passport Fee Structure and Payment Guidelines",
            "claim_scope": "statutory_fee_schedule",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Document Advisor for Fresh / Reissue Passport - Mandatory Proof Checklist",
            "claim_scope": "mandatory_citizenship_evidence",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Procedure for Submission of Online Application and Biometric Appointment",
            "claim_scope": "application_procedure",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/citizenshipNorms",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Citizenship Norms and Eligibility Criteria for Indian Passports",
            "claim_scope": "citizenship_eligibility",
            "checked_at": "2026-10-20"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Can apply within 1 year before expiry or up to 3 years after expiry without pre-police verification in most cases.",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Expired more than 3 years requires fresh police verification before issuance.",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Log into Passport Seva, choose 'Re-issue of Passport'.",
            "source_url": "https://www.passportindia.gov.in/"
          },
          {
            "step": "Provide previous passport details and reason for re-issue (Validity Expired / Exhaustion of Pages / Change in Personal Particulars).",
            "source_url": "https://www.passportindia.gov.in/"
          },
          {
            "step": "Pay fee, book slot, and bring old original passport for physical cancellation.",
            "source_url": "https://www.passportindia.gov.in/"
          }
        ],
        "documents": [
          {
            "document_name": "Original Existing / Expired Passport",
            "requiredness": "required",
            "conditions": "Must bring old passport booklet; will be cancelled and returned with the new booklet.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + self-attested copies of first 2 and last 2 pages, including ECR/Non-ECR page and observation page",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Proof of Present Address",
            "requiredness": "required",
            "conditions": "Required even if address is unchanged from the old passport.",
            "accepted_alternatives": [
              "Aadhaar Card",
              "Utility Bill",
              "Bank Passbook"
            ],
            "original_or_copy": "Original + self-attested photocopy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Passport Fee Structure and Payment Guidelines",
            "claim_scope": "statutory_fee_schedule",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Document Advisor for Fresh / Reissue Passport - Mandatory Proof Checklist",
            "claim_scope": "mandatory_citizenship_evidence",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Procedure for Submission of Online Application and Biometric Appointment",
            "claim_scope": "application_procedure",
            "checked_at": "2026-10-20"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Mandatory police report (FIR or Police Missing Certificate) required for any lost or stolen passport.",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Immediately lodge an FIR or Missing Report at the nearest police station or state police online portal.",
            "source_url": "https://www.passportindia.gov.in/"
          },
          {
            "step": "Submit online application for Re-issue under 'Lost / Stolen' category.",
            "source_url": "https://www.passportindia.gov.in/"
          },
          {
            "step": "Attach signed Annexure F explaining circumstances of loss.",
            "source_url": "https://www.passportindia.gov.in/"
          }
        ],
        "documents": [
          {
            "document_name": "Police Report / FIR Copy (or official Lost Report Certificate)",
            "requiredness": "required",
            "conditions": "Must specify passport number, date, and place of loss.",
            "accepted_alternatives": [],
            "original_or_copy": "Original police report with official stamp and signature",
            "translation_or_legalisation": "Official translation if in regional language",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Self-Declaration on Plain Paper (Annexure F)",
            "requiredness": "required",
            "conditions": "Specifying how and when the passport was lost.",
            "accepted_alternatives": [],
            "original_or_copy": "Original signed copy",
            "translation_or_legalisation": "English or Hindi",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "fees": {
          "currency": "INR",
          "fiscal_year": 2026,
          "statutory_source": "Passports (Amendment) Rules, 2026, G.S.R. 516(E), Ministry of External Affairs, effective 1 July 2026",
          "effective_date": "2026-07-01",
          "standard_adult_36_pages": 5000,
          "standard_adult_60_pages": 6000,
          "tatkaal_additional_fee": 2500,
          "tatkaal_surcharge": 2500,
          "tatkaal_total_36_pages": 7500,
          "tatkaal_total_60_pages": 8500,
          "fee_records": [
            {
              "currency": "INR",
              "amount": 5000,
              "base_amount": 5000,
              "emergency_surcharge": 0,
              "total_payable": 5000,
              "applicant_category": "lost_damaged_replacement_36",
              "application_channel": "domestic_online",
              "validity_period": "10_years",
              "discount_eligibility": "Statutory replacement fee for lost/damaged passport (36 pages).",
              "applicable_conditions": "Police FIR / Missing Report and Annexure F mandatory. Passports (Amendment) Rules 2026 G.S.R. 516(E), Gazette No. 273829.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 6000,
              "base_amount": 6000,
              "emergency_surcharge": 0,
              "total_payable": 6000,
              "applicant_category": "lost_damaged_replacement_60",
              "application_channel": "domestic_online",
              "validity_period": "10_years",
              "discount_eligibility": "Statutory replacement fee for lost/damaged jumbo passport (60 pages).",
              "applicable_conditions": "Police FIR / Missing Report and Annexure F mandatory. Passports (Amendment) Rules 2026 G.S.R. 516(E), Gazette No. 273829.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 7500,
              "base_amount": 5000,
              "emergency_surcharge": 2500,
              "total_payable": 7500,
              "applicant_category": "lost_damaged_replacement_36_tatkaal",
              "application_channel": "domestic_tatkaal",
              "validity_period": "10_years",
              "discount_eligibility": "Tatkaal replacement fee for lost/damaged passport (36 pages: ₹5,000 base + ₹2,500 Tatkaal fee).",
              "applicable_conditions": "Urgent Tatkaal replacement. Police FIR and Annexure F mandatory. Passports (Amendment) Rules 2026 G.S.R. 516(E), Gazette No. 273829.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "INR",
              "amount": 8500,
              "base_amount": 6000,
              "emergency_surcharge": 2500,
              "total_payable": 8500,
              "applicant_category": "lost_damaged_replacement_60_tatkaal",
              "application_channel": "domestic_tatkaal",
              "validity_period": "10_years",
              "discount_eligibility": "Tatkaal replacement fee for lost/damaged jumbo passport (60 pages: ₹6,000 base + ₹2,500 Tatkaal fee).",
              "applicable_conditions": "Urgent Tatkaal replacement jumbo booklet. Police FIR and Annexure F mandatory. Passports (Amendment) Rules 2026 G.S.R. 516(E), Gazette No. 273829.",
              "official_source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
              "effective_date": "2026-07-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/feeSchedule",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Passport Fee Structure and Payment Guidelines",
            "claim_scope": "statutory_fee_schedule",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Document Advisor for Fresh / Reissue Passport - Mandatory Proof Checklist",
            "claim_scope": "mandatory_citizenship_evidence",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Procedure for Submission of Online Application and Biometric Appointment",
            "claim_scope": "application_procedure",
            "checked_at": "2026-10-20"
          }
        ]
      },
      "name_correction": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Minor spelling correction: requires 2 public identification documents showing correct spelling.",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Major name change / gender change: requires official Gazette Notification and 2 prominent newspaper advertisements.",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Name change due to marriage / divorce: self-declaration / marriage cert under current MEA rules without gazette.",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Publish name change in Official Gazette of India (or state gazette) if major change.",
            "source_url": "https://www.passportindia.gov.in/"
          },
          {
            "step": "Publish notices in 2 daily newspapers (one local language, one English).",
            "source_url": "https://www.passportindia.gov.in/"
          },
          {
            "step": "Apply for Reissue with 'Change in Personal Particulars'.",
            "source_url": "https://www.passportindia.gov.in/"
          }
        ],
        "documents": [
          {
            "document_name": "Gazette Notification / Marriage Certificate / Newspaper Clippings",
            "requiredness": "required",
            "conditions": "Depends on whether name change is clerical, post-marriage, or total name change.",
            "accepted_alternatives": [
              "Marriage Certificate issued by Registrar of Marriages",
              "Gazette notification copy",
              "Deed Poll / Sworn Affidavit"
            ],
            "original_or_copy": "Original Gazette or clipping + self-attested copies",
            "translation_or_legalisation": "Standard government language",
            "source_url": "https://www.passportindia.gov.in/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/documentAdvisor",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Document Advisor for Fresh / Reissue Passport - Mandatory Proof Checklist",
            "claim_scope": "mandatory_citizenship_evidence",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://www.passportindia.gov.in/AppOnlineProject/online/procFormSubmit",
            "publisher": "Passport Seva, Ministry of External Affairs, Government of India",
            "page_title": "Procedure for Submission of Online Application and Biometric Appointment",
            "claim_scope": "application_procedure",
            "checked_at": "2026-10-20"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.passportindia.gov.in/",
        "publisher": "Ministry of External Affairs, Government of India",
        "page_title": "Passport Seva Official Portal",
        "checked_at": "2026-10-18"
      },
      {
        "url": "https://www.passportindia.gov.in/AppOnlineProject/online/tatkaalPassports",
        "publisher": "Ministry of External Affairs, Government of India",
        "page_title": "Tatkaal Passport Scheme Guidelines & Surcharge Schedule",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "passportindia.gov.in"
    ],
    "notes": [
      {
        "id": "IN-annexure-name-change",
        "text": "For name change after marriage: submit Annexure J (Joint Photo Declaration signed by both spouses) or a Marriage Certificate issued by the Registrar. A Gazette notification is NOT required for a simple surname change/addition. Annexure E is a separate general eligibility self-declaration form.",
        "source_url": "https://www.passportindia.gov.in/AppOnlineProject/online/annexureInfo",
        "verification_status": "verified",
        "last_reviewed": "2026-11-26"
      }
    ]
  },
  "US": {
    "country_code": "US",
    "country_name": "United States",
    "authority_name": "U.S. Department of State · Bureau of Consular Affairs",
    "official_portal_url": "https://travel.state.gov/en/passports.html",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-10-18",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "effective_from": "2026-01-01",
    "jurisdictions": [
      {
        "name": "Domestic (Passport Acceptance Facilities / Regional Passport Agencies)",
        "application_channel": "domestic",
        "source_url": "https://travel.state.gov/en/passports.html"
      },
      {
        "name": "Overseas Consular Services (U.S. Embassies & Consulates)",
        "application_channel": "consular",
        "source_url": "https://travel.state.gov/content/travel/en/passports/need-passport/outside-us.html"
      }
    ],
    "age_bands": [
      {
        "label": "Child / Minor (under 16)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://travel.state.gov/en/passports/need-passport/under-16.html"
      },
      {
        "label": "Young adult (16 to 17)",
        "min_age": 16,
        "max_age": 17,
        "age_basis_source": "https://travel.state.gov/en/passports/need-passport/16-17.html"
      },
      {
        "label": "Adult (18+)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://travel.state.gov/en/passports.html"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a U.S. citizen or non-citizen U.S. national.",
            "source_url": "https://travel.state.gov/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Must apply in person using Form DS-11 at an authorized Passport Acceptance Facility.",
            "source_url": "https://travel.state.gov/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete Form DS-11: Application For a U.S. Passport (do not sign until instructed by acceptance agent).",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Gather evidence of U.S. citizenship (original/certified copy + photocopy).",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Present valid government photo ID + front/back photocopy.",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Provide one compliant 2x2 inch color passport photo.",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Pay application fee to U.S. Department of State and execution fee to acceptance facility.",
            "source_url": "https://travel.state.gov/"
          }
        ],
        "documents": [
          {
            "document_name": "Evidence of U.S. Citizenship",
            "requiredness": "required",
            "conditions": "Must be certified copy issued by registrar or official authority with raised, embossed, or multicolored seal; hospital birth certificates not accepted.",
            "accepted_alternatives": [
              "U.S. Birth Certificate (certified copy)",
              "Consular Report of Birth Abroad (CRBA) Form FS-240",
              "Certificate of Naturalization",
              "Certificate of Citizenship",
              "Full validity undamaged previous U.S. passport"
            ],
            "original_or_copy": "Original or certified copy + 1 black and white photocopy",
            "translation_or_legalisation": "Certified English translation if foreign document",
            "source_url": "https://travel.state.gov/content/travel/en/passports/need-passport/apply-in-person.html",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Valid Government Photo Identification",
            "requiredness": "required",
            "conditions": "Must be valid and unexpired; out-of-state IDs may require secondary photo identification.",
            "accepted_alternatives": [
              "Valid Driver's License",
              "State Issued Non-Driver ID",
              "U.S. Military ID",
              "Government Employee ID (Federal, State, Municipal)",
              "Current Foreign Passport (for identification only)"
            ],
            "original_or_copy": "Original shown in person + photocopy of front and back on plain 8.5x11 paper",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://travel.state.gov/content/travel/en/passports/need-passport/apply-in-person.html",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "dimensions": "2 x 2 inches (51 x 51 mm)",
          "background": "Plain white or off-white background",
          "eyeglass_policy": "Eyeglasses NOT permitted unless medical certificate of urgent need provided",
          "expression": "Neutral facial expression or natural smile, both eyes open",
          "age_of_photo": "Taken within the last 6 months"
        },
        "fees": {
          "currency": "USD",
          "adult_book_application_fee": 130,
          "acceptance_execution_fee": 35,
          "total_adult_first_time": 165,
          "minor_book_application_fee": 100,
          "minor_total": 135,
          "expedite_service_fee": 60,
          "fee_records": [
            {
              "currency": "USD",
              "amount": 165,
              "base_amount": 130,
              "emergency_surcharge": 0,
              "total_payable": 165,
              "applicant_category": "adult_16_and_older_first_time",
              "application_channel": "domestic_acceptance_facility",
              "validity_period": "10_years",
              "discount_eligibility": "Standard first-time adult passport (Form DS-11: $130 application fee + $35 execution fee).",
              "applicable_conditions": "U.S. citizens aged 16+ applying in person. 22 CFR 22.1.",
              "official_source_url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
              "effective_date": "2021-12-27",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 135,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 135,
              "applicant_category": "minor_under_16",
              "application_channel": "domestic_acceptance_facility",
              "validity_period": "5_years",
              "discount_eligibility": "Standard minor passport (Form DS-11: $100 application fee + $35 execution fee).",
              "applicable_conditions": "Minors under 16 with both parents present.",
              "official_source_url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
              "effective_date": "2021-12-27",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 225,
              "base_amount": 165,
              "emergency_surcharge": 60,
              "total_payable": 225,
              "applicant_category": "adult_expedited_first_time",
              "application_channel": "domestic_acceptance_facility",
              "validity_period": "10_years",
              "discount_eligibility": "Expedited adult first-time passport ($165 base total + $60 expedite fee).",
              "applicable_conditions": "Expedited processing 2–3 weeks.",
              "official_source_url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
              "effective_date": "2021-12-27",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "routine": "6 to 8 weeks",
          "expedited": "2 to 3 weeks",
          "urgent_travel": "Within 14 calendar days at Passport Agency (appointment required with proof of travel)"
        },
        "sources": [
          {
            "url": "https://travel.state.gov/en/passports.html",
            "publisher": "U.S. Department of State",
            "page_title": "U.S. Passports - Bureau of Consular Affairs",
            "claim_scope": "portal_navigation",
            "checked_at": "2026-10-18"
          },
          {
            "url": "https://travel.state.gov/content/travel/en/passports/get-fast.html",
            "publisher": "U.S. Department of State",
            "page_title": "Get My U.S. Passport Fast - Expedited Service",
            "claim_scope": "urgent",
            "checked_at": "2026-10-18"
          },
          {
            "url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
            "publisher": "U.S. Department of State - Bureau of Consular Affairs",
            "page_title": "Passport Fees - Bureau of Consular Affairs",
            "claim_scope": "statutory_fee_schedule",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://travel.state.gov/content/travel/en/passports/need-passport/apply-in-person.html",
            "publisher": "U.S. Department of State - Bureau of Consular Affairs",
            "page_title": "How to Apply in Person for a U.S. Passport - Documents, Steps & Eligibility",
            "claims": [
              "documents",
              "eligibility",
              "steps"
            ],
            "checked_at": "2026-10-20"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Qualifies for Form DS-82 mail renewal if: existing passport is undamaged, issued within last 15 years, applicant was 16 or older at issuance, and name is unchanged or documented with legal name change.",
            "source_url": "https://travel.state.gov/en/passports/have-passport/renew.html",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "If passport was issued before age 16 or expired >5 years ago (>15 years since issuance), applicant must use Form DS-11 in person.",
            "source_url": "https://travel.state.gov/en/passports/have-passport/renew.html",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete Form DS-82 (Renew by Mail or Online Renewal if eligible).",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Include most recent U.S. passport booklet.",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Include one new 2x2 passport photo (staple with 4 vertical staples on corners).",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Enclose check or money order payable to 'U.S. Department of State'.",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Mail via USPS tracked priority mail to designated National Passport Processing Center.",
            "source_url": "https://travel.state.gov/"
          }
        ],
        "documents": [
          {
            "document_name": "Most Recent U.S. Passport Booklet",
            "requiredness": "required",
            "conditions": "Must be submitted with application; will be cancelled and returned separately.",
            "accepted_alternatives": [],
            "original_or_copy": "Original passport booklet",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://travel.state.gov/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "fees": {
          "currency": "USD",
          "adult_renewal_book": 130,
          "expedite_fee": 60,
          "fee_records": [
            {
              "currency": "USD",
              "amount": 130,
              "base_amount": 130,
              "emergency_surcharge": 0,
              "total_payable": 130,
              "applicant_category": "adult_renewal_by_mail",
              "application_channel": "postal_mail",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult passport renewal (Form DS-82). No execution fee.",
              "applicable_conditions": "Adult renewal by mail with eligible undamaged previous 10-year passport.",
              "official_source_url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
              "effective_date": "2021-12-27",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 190,
              "base_amount": 130,
              "emergency_surcharge": 60,
              "total_payable": 190,
              "applicant_category": "adult_renewal_expedited",
              "application_channel": "postal_mail",
              "validity_period": "10_years",
              "discount_eligibility": "Expedited adult renewal ($130 renewal fee + $60 expedite fee).",
              "applicable_conditions": "Expedited renewal by mail 2–3 weeks.",
              "official_source_url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
              "effective_date": "2021-12-27",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
            "publisher": "U.S. Department of State · Bureau of Consular Affairs",
            "page_title": "Passport Fees",
            "claim_scope": "statutory_fee_schedule",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://travel.state.gov/en/passports/have-passport/renew.html",
            "publisher": "U.S. Department of State",
            "page_title": "Renew by Mail",
            "checked_at": "2026-10-18"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "All children under 16 must apply in person with BOTH parents or legal guardians present.",
            "source_url": "https://travel.state.gov/en/passports/need-passport/under-16.html",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "If one parent cannot appear, notarized Form DS-3053 (Statement of Consent) + copy of front/back of non-applying parent's ID is mandatory.",
            "source_url": "https://travel.state.gov/en/passports/need-passport/under-16.html",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Child passports are valid for 5 years and cannot be renewed by mail.",
            "source_url": "https://travel.state.gov/en/passports/need-passport/under-16.html",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Fill out Form DS-11.",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Bring child in person to acceptance facility.",
            "source_url": "https://travel.state.gov/"
          },
          {
            "step": "Both parents present valid government photo IDs and sign in front of agent.",
            "source_url": "https://travel.state.gov/"
          }
        ],
        "documents": [
          {
            "document_name": "Proof of Parent-Child Relationship",
            "requiredness": "required",
            "conditions": "U.S. Birth Certificate listing parents' names, foreign birth certificate, or adoption decree.",
            "accepted_alternatives": [
              "Certified U.S. Birth Certificate",
              "Consular Report of Birth Abroad",
              "Court Adoption Decree",
              "Court Custody Order"
            ],
            "original_or_copy": "Original or certified copy + photocopy",
            "translation_or_legalisation": "Certified English translation if in foreign language",
            "source_url": "https://travel.state.gov/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://travel.state.gov/content/travel/en/passports/how-apply/fees.html",
            "publisher": "U.S. Department of State · Bureau of Consular Affairs",
            "page_title": "Passport Fees",
            "claim_scope": "statutory_fee_schedule",
            "checked_at": "2026-10-20"
          },
          {
            "url": "https://travel.state.gov/content/travel/en/passports/need-passport/under-16.html",
            "publisher": "U.S. Department of State · Bureau of Consular Affairs",
            "page_title": "Children Under 16",
            "claim_scope": "mandatory_citizenship_evidence",
            "checked_at": "2026-10-20"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://travel.state.gov/en/passports.html",
        "publisher": "U.S. Department of State, Bureau of Consular Affairs",
        "page_title": "U.S. Passport Information",
        "checked_at": "2026-10-18"
      },
      {
        "url": "https://travel.state.gov/content/travel/en/passports/get-fast.html",
        "publisher": "U.S. Department of State, Bureau of Consular Affairs",
        "page_title": "Get My U.S. Passport Fast - Expedited Service",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "travel.state.gov",
      "state.gov"
    ]
  },
  "GB": {
    "country_code": "GB",
    "country_name": "United Kingdom",
    "authority_name": "HM Passport Office · Home Office",
    "official_portal_url": "https://www.gov.uk/browse/abroad/passports",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "effective_from": "2026-04-11",
    "jurisdictions": [
      {
        "name": "United Kingdom (HMPO Online & Post Office Check & Send)",
        "application_channel": "domestic",
        "source_url": "https://www.gov.uk/apply-renew-passport"
      },
      {
        "name": "Applying from abroad (GOV.UK Overseas Passport Application)",
        "application_channel": "consular",
        "source_url": "https://www.gov.uk/overseas-passports"
      }
    ],
    "age_bands": [
      {
        "label": "Child (under 16)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.gov.uk/get-a-child-passport"
      },
      {
        "label": "Adult (16+)",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://www.gov.uk/apply-renew-passport"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must have British nationality (British citizen, British overseas citizen, etc.).",
            "source_url": "https://www.gov.uk/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "First-time adult applicants (16+) may be invited to attend a 30-minute identity interview.",
            "source_url": "https://www.gov.uk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Apply online at GOV.UK (or pick up a paper form from Post Office).",
            "source_url": "https://www.gov.uk/"
          },
          {
            "step": "Get a digital photo code or upload a digital photo that meets HMPO criteria.",
            "source_url": "https://www.gov.uk/"
          },
          {
            "step": "Provide details of a countersignatory / identity referee (must know applicant for 2+ years, British/Irish passport holder in recognized profession).",
            "source_url": "https://www.gov.uk/"
          },
          {
            "step": "Post original supporting documents to the HMPO document handling address provided.",
            "source_url": "https://www.gov.uk/"
          }
        ],
        "documents": [
          {
            "document_name": "Full Birth Certificate or Adoption Certificate",
            "requiredness": "required",
            "conditions": "Must show parents' details. Short birth certificates (without parents' names) are not accepted.",
            "accepted_alternatives": [
              "Full British Birth Certificate",
              "Certificate of Naturalisation or Registration as a British Citizen"
            ],
            "original_or_copy": "Original official certified copy (HMPO returns documents via secure courier)",
            "translation_or_legalisation": "Certified English/Welsh translation",
            "source_url": "https://www.gov.uk/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Parents' Birth Certificates / Marriage Certificate (if born in UK after 1 Jan 1983)",
            "requiredness": "conditional",
            "conditions": "Required to prove British citizenship was transmitted through parents at birth.",
            "accepted_alternatives": [
              "Parent's full UK birth certificate",
              "Parent's British passport number at time of birth"
            ],
            "original_or_copy": "Original certified certificates",
            "translation_or_legalisation": "Certified translation",
            "source_url": "https://www.gov.uk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "dimensions": "45 mm high x 35 mm wide",
          "background": "Light grey or cream background (not pure white)",
          "rules": "Neutral expression, mouth closed, no smiling, no head covering unless religious or medical"
        },
        "fees": {
          "currency": "GBP",
          "fiscal_year": 2026,
          "statutory_source": "Passport (Fees) Regulations / HM Passport Office (gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible)",
          "effective_date": "2026-04-08",
          "adult_online": 102,
          "adult_postal": 115.5,
          "adult_jumbo_online": 116,
          "adult_jumbo_postal": 129.5,
          "child_online": 66.5,
          "child_postal": 80,
          "child_jumbo_online": 80.5,
          "child_jumbo_postal": 94,
          "fast_track_1_week_adult": 192,
          "fast_track_1_week_child": 156.5,
          "premium_1_day_adult": 239.5,
          "fee_records": [
            {
              "currency": "GBP",
              "amount": 102,
              "base_amount": 102,
              "emergency_surcharge": 0,
              "total_payable": 102,
              "applicant_category": "adult_16_and_older_online",
              "application_channel": "online_digital",
              "validity_period": "10_years",
              "discount_eligibility": "Standard online application rate for adults aged 16+.",
              "applicable_conditions": "Standard 34-page booklet via gov.uk.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 115.5,
              "base_amount": 115.5,
              "emergency_surcharge": 0,
              "total_payable": 115.5,
              "applicant_category": "adult_16_and_older_postal",
              "application_channel": "postal_paper",
              "validity_period": "10_years",
              "discount_eligibility": "Standard paper/postal rate for adults aged 16+.",
              "applicable_conditions": "Paper application submitted via Post Office Check & Send or post.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 192,
              "base_amount": 102,
              "emergency_surcharge": 90,
              "total_payable": 192,
              "applicant_category": "adult_urgent_fast_track",
              "application_channel": "counter_appointment",
              "validity_period": "10_years",
              "discount_eligibility": "1-Week Fast Track service total fee for adults (renewal/replacement only).",
              "applicable_conditions": "Appointment at Passport Customer Service Centre required. NOT available for first-time adult passports.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 66.5,
              "base_amount": 66.5,
              "emergency_surcharge": 0,
              "total_payable": 66.5,
              "applicant_category": "child_under_16_online",
              "application_channel": "online_digital",
              "validity_period": "5_years",
              "discount_eligibility": "Standard online application rate for children under 16.",
              "applicable_conditions": "Standard 34-page booklet for children under 16 via gov.uk.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 80,
              "base_amount": 80,
              "emergency_surcharge": 0,
              "total_payable": 80,
              "applicant_category": "child_under_16_postal",
              "application_channel": "postal_paper",
              "validity_period": "5_years",
              "discount_eligibility": "Standard paper/postal rate for children under 16.",
              "applicable_conditions": "Paper application for child under 16 via Post Office Check & Send or post.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 239.5,
              "base_amount": 102,
              "emergency_surcharge": 137.5,
              "total_payable": 239.5,
              "applicant_category": "adult_urgent_1_day_premium",
              "application_channel": "counter_appointment",
              "validity_period": "10_years",
              "discount_eligibility": "1-Day Premium same-day service total fee for adults (renewal only).",
              "applicable_conditions": "Adult renewal only; strictly NOT available for first passports, replacements of lost/stolen, or child passports.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 116,
              "base_amount": 116,
              "emergency_surcharge": 0,
              "total_payable": 116,
              "applicant_category": "adult_frequent_traveller_online",
              "application_channel": "online_digital",
              "validity_period": "10_years",
              "discount_eligibility": "Adult 54-page frequent-traveller passport online rate.",
              "applicable_conditions": "Standard frequent traveller 54-page booklet via gov.uk.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 129.5,
              "base_amount": 129.5,
              "emergency_surcharge": 0,
              "total_payable": 129.5,
              "applicant_category": "adult_frequent_traveller_postal",
              "application_channel": "postal_paper",
              "validity_period": "10_years",
              "discount_eligibility": "Adult 54-page frequent-traveller passport postal rate.",
              "applicable_conditions": "Paper application for 54-page frequent-traveller passport via post.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 156.5,
              "base_amount": 66.5,
              "emergency_surcharge": 90,
              "total_payable": 156.5,
              "applicant_category": "child_urgent_fast_track",
              "application_channel": "counter_appointment",
              "validity_period": "5_years",
              "discount_eligibility": "1-Week Fast Track service total fee for children under 16.",
              "applicable_conditions": "Appointment at Passport Customer Service Centre required. Child must attend if over 12 or photo rules require.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 116.5,
              "base_amount": 116.5,
              "emergency_surcharge": 0,
              "total_payable": 116.5,
              "applicant_category": "adult_overseas_online",
              "application_channel": "overseas_online",
              "validity_period": "10_years",
              "discount_eligibility": "Standard overseas online application rate for adults aged 16+.",
              "applicable_conditions": "Application from abroad via gov.uk. Standard international delivery fees (reported courier charges of £14.32 or £20.86 per consignment) are explicitly unverified in the accessible statutory schedule and must be confirmed directly on gov.uk at checkout.",
              "official_source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
              "effective_date": "2026-04-08",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ],
          "adult_overseas_online": 116.5,
          "international_delivery_fee": null,
          "supporting_documents_return_delivery_fee": null,
          "delivery_fee_status": "unverified_confirmation_required",
          "reported_courier_fee_estimates": [
            14.32,
            20.86
          ],
          "delivery_fee_note": "International courier delivery fees (£14.32 / £20.86) are not verified in the current accessible statutory schedule and must be confirmed directly at gov.uk before application submission.",
          "adult_frequent_traveller_online": 116,
          "frequent_traveller_note": "The large-format passport is officially called the \"Frequent Traveller\" passport and contains 54 pages (not 50). Price is correct. Source: gov.uk/renew-adult-passport/fees verified 2026-11-26.",
          "frequent_traveller_pages": 54,
          "frequent_traveller_last_verified": "2026-11-26",
          "frequent_traveller_source": "https://www.gov.uk/renew-adult-passport/fees",
          "child_jumbo_online_source": "https://www.gov.uk/renew-adult-passport/fees",
          "child_jumbo_online_effective": "2026-04-08",
          "child_jumbo_online_verified": "2026-11-26",
          "child_jumbo_postal_source": "https://www.gov.uk/renew-adult-passport/fees",
          "child_jumbo_postal_effective": "2026-04-08",
          "child_jumbo_postal_verified": "2026-11-26"
        },
        "processing_times": {
          "standard": "Up to 3 weeks",
          "fast_track": "1 week (appointment required)"
        },
        "sources": [
          {
            "url": "https://www.gov.uk/apply-renew-passport",
            "publisher": "HM Passport Office, UK Government",
            "page_title": "Apply Online for a UK Passport",
            "checked_at": "2026-10-18",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Adult passports can be renewed online by submitting old passport by post.",
            "source_url": "https://www.gov.uk/renew-adult-passport",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete renewal application online at GOV.UK or by post using a paper form from the Post Office.",
            "source_url": "https://www.gov.uk/renew-adult-passport"
          },
          {
            "step": "Pay statutory renewal fee: £102 for standard adult online renewal or £115.50 for adult paper renewal.",
            "source_url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible"
          },
          {
            "step": "Post old passport to HMPO address provided.",
            "source_url": "https://www.gov.uk/renew-adult-passport"
          }
        ],
        "documents": [
          {
            "document_name": "Previous British Passport Booklet",
            "requiredness": "required",
            "conditions": "Must send current/expired passport booklet; corners will be clipped and returned.",
            "accepted_alternatives": [],
            "original_or_copy": "Original booklet",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.uk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://www.gov.uk/renew-adult-passport",
            "publisher": "HM Passport Office",
            "page_title": "Renew Adult Passport",
            "checked_at": "2026-10-18"
          },
          {
            "url": "https://www.gov.uk/government/publications/application-fees-and-refunds/passport-fees-accessible",
            "publisher": "HM Passport Office",
            "page_title": "HM Passport Office fees accessible table",
            "checked_at": "2026-10-21",
            "claims": [
              "fee",
              "steps"
            ]
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.gov.uk/browse/abroad/passports",
        "publisher": "HM Passport Office, Home Office",
        "page_title": "Passports, Travel and Living Abroad",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "gov.uk"
    ],
    "photo_requirements": {
      "width_mm": 35,
      "height_mm": 45,
      "background": "plain cream, off-white, or light grey (no patterns, no shadows)",
      "head_min_pct": 70,
      "head_max_pct": 80,
      "eyes_open": true,
      "mouth_closed": true,
      "glasses": "not recommended (may be rejected if lenses reflect or obscure eyes)",
      "source_url": "https://www.gov.uk/photos-for-passports",
      "last_reviewed": "2026-11-26",
      "verification_status": "verified"
    }
  },
  "CA": {
    "country_code": "CA",
    "country_name": "Canada",
    "authority_name": "Immigration, Refugees and Citizenship Canada (IRCC) · Passport Program",
    "official_portal_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports.html",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "effective_from": "2026-01-01",
    "jurisdictions": [
      {
        "name": "Inside Canada (Service Canada Centers & Specialized Passport Offices)",
        "application_channel": "domestic",
        "source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports.html"
      },
      {
        "name": "Applying from USA or abroad (Canadian Embassies, High Commissions & Consulates)",
        "application_channel": "consular",
        "source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/apply-outside-canada.html"
      }
    ],
    "age_bands": [
      {
        "label": "Child (under 16)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/child-passport.html"
      },
      {
        "label": "Adult (16+)",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports.html"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a Canadian citizen by birth or naturalization.",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Requires an eligible Guarantor (knows applicant 2+ years, Canadian citizen with valid 5/10-year passport).",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "Requires 2 references (known applicant 2+ years, not family members).",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete Form PPTC 153 (Adult General Passport Application).",
            "source_url": "https://www.canada.ca/"
          },
          {
            "step": "Have guarantor fill section 6 and sign back of 1 photo.",
            "source_url": "https://www.canada.ca/"
          },
          {
            "step": "Submit original proof of Canadian citizenship and secondary photo ID.",
            "source_url": "https://www.canada.ca/"
          },
          {
            "step": "Submit in person at Service Canada or mail application.",
            "source_url": "https://www.canada.ca/"
          }
        ],
        "documents": [
          {
            "document_name": "Proof of Canadian Citizenship",
            "requiredness": "required",
            "conditions": "Must be original document; photocopies not accepted.",
            "accepted_alternatives": [
              "Provincial/Territorial Birth Certificate",
              "Certificate of Canadian Citizenship",
              "Certificate of Naturalization"
            ],
            "original_or_copy": "Original only",
            "translation_or_legalisation": "Certified English or French translation",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Document to Support Identity (Photo ID)",
            "requiredness": "required",
            "conditions": "Issued by federal, provincial or municipal authority; must contain name, sex, date of birth, photo and signature.",
            "accepted_alternatives": [
              "Provincial Driver's License",
              "Provincial Health Card with photo",
              "Government employee ID",
              "Previous Canadian passport"
            ],
            "original_or_copy": "Original or signed copy (both sides signed by guarantor)",
            "translation_or_legalisation": "English/French",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "dimensions": "50 mm wide x 70 mm high (2 inches wide x 2 3/4 inches long)",
          "photographer_stamp": "Back of 1 photo must have photographer name, studio address and date taken stamped or written",
          "guarantor_endorsement": "Guarantor must write 'I certify this to be a true likeness of [Applicant Name]' and sign on back"
        },
        "fees": {
          "currency": "CAD",
          "fiscal_year": 2026,
          "statutory_source": "Service Fees Act annual adjustment / Passport Program (Canada.ca), effective 31 March 2026",
          "effective_date": "2026-03-31",
          "adult_5_year": 122.5,
          "adult_10_year": 163.5,
          "child_0_to_15": 58.5,
          "urgent_pickup_surcharge": 125.75,
          "express_pickup_surcharge": 50,
          "standard_pickup_surcharge": 20,
          "fee_records": [
            {
              "currency": "CAD",
              "amount": 122.5,
              "base_amount": 122.5,
              "emergency_surcharge": 0,
              "total_payable": 122.5,
              "applicant_category": "adult_5_year",
              "application_channel": "domestic_standard",
              "validity_period": "5_years",
              "discount_eligibility": "Standard adult 5-year passport rate in Canada.",
              "applicable_conditions": "Canadians aged 16+ applying in Canada. Service Fees Act indexed rate effective 31 March 2026.",
              "official_source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
              "effective_date": "2026-03-31",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "CAD",
              "amount": 163.5,
              "base_amount": 163.5,
              "emergency_surcharge": 0,
              "total_payable": 163.5,
              "applicant_category": "adult_10_year",
              "application_channel": "domestic_standard",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult 10-year passport rate in Canada.",
              "applicable_conditions": "Canadians aged 16+ applying in Canada. Service Fees Act indexed rate effective 31 March 2026.",
              "official_source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
              "effective_date": "2026-03-31",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "CAD",
              "amount": 58.5,
              "base_amount": 58.5,
              "emergency_surcharge": 0,
              "total_payable": 58.5,
              "applicant_category": "child_0_to_15",
              "application_channel": "domestic_standard",
              "validity_period": "5_years",
              "discount_eligibility": "Standard child passport rate in Canada.",
              "applicable_conditions": "Children aged 0–15 years applying in Canada. Service Fees Act indexed rate effective 31 March 2026.",
              "official_source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
              "effective_date": "2026-03-31",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "CAD",
              "amount": 289.25,
              "base_amount": 163.5,
              "emergency_surcharge": 125.75,
              "total_payable": 289.25,
              "applicant_category": "adult_urgent_pickup_10yr",
              "application_channel": "domestic_urgent_pickup",
              "validity_period": "10_years",
              "discount_eligibility": "Urgent pickup total fee for adult 10-year passport (CAD 163.50 base + CAD 125.75 urgent surcharge).",
              "applicable_conditions": "Urgent pickup by end of next business day at passport office; proof of urgent travel required.",
              "official_source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
              "effective_date": "2026-03-31",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "CAD",
              "amount": 248.25,
              "base_amount": 122.5,
              "emergency_surcharge": 125.75,
              "total_payable": 248.25,
              "applicant_category": "adult_urgent_pickup_5yr",
              "application_channel": "domestic_urgent_pickup",
              "validity_period": "5_years",
              "discount_eligibility": "Urgent pickup total fee for adult 5-year passport (CAD 122.50 base + CAD 125.75 urgent surcharge).",
              "applicable_conditions": "Urgent pickup by end of next business day at passport office; proof of urgent travel required.",
              "official_source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
              "effective_date": "2026-03-31",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "CAD",
              "amount": 184.25,
              "base_amount": 58.5,
              "emergency_surcharge": 125.75,
              "total_payable": 184.25,
              "applicant_category": "child_urgent_pickup",
              "application_channel": "domestic_urgent_pickup",
              "validity_period": "5_years",
              "discount_eligibility": "Urgent pickup total fee for child passport (CAD 58.50 base + CAD 125.75 urgent surcharge).",
              "applicable_conditions": "Urgent pickup by end of next business day at passport office; proof of urgent travel required.",
              "official_source_url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
              "effective_date": "2026-03-31",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ],
          "child_overseas": 102.5,
          "child_urgent_pickup_total": 184.25,
          "express_pickup_surcharge_old": 57.15,
          "express_pickup_surcharge_last_verified": "2026-11-26",
          "express_pickup_surcharge_source": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/passport-canada.html",
          "standard_pickup_surcharge_old": 22.85,
          "standard_pickup_surcharge_last_verified": "2026-11-26",
          "standard_pickup_surcharge_source": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/passport-canada.html",
          "weekend_holiday_surcharge": 383.5,
          "weekend_holiday_surcharge_note": "Emergency weekend or statutory holiday service. Strictly for documented emergencies only. Added 2026-11-26.",
          "weekend_holiday_surcharge_source": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/fees/fee-changes-passport.html",
          "weekend_holiday_surcharge_effective": "2026-03-31",
          "weekend_holiday_surcharge_verified": "2026-11-26"
        },
        "processing_times": {
          "in_person_passport_office": "10 business days",
          "service_canada_or_mail": "20 business days + mail delivery"
        },
        "sources": [
          {
            "url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports.html",
            "publisher": "Government of Canada",
            "page_title": "Canadian Passports",
            "checked_at": "2026-10-18"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Simplified Renewal: If old passport was 5 or 10 years, issued within last 15 years, and personal info unchanged, NO guarantor is required.",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Fill simplified renewal form PPTC 054.",
            "source_url": "https://www.canada.ca/"
          },
          {
            "step": "Include old passport, 2 new photos, and 2 references.",
            "source_url": "https://www.canada.ca/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Canadian Passport",
            "requiredness": "required",
            "conditions": "Original booklet submitted.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.canada.ca/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://www.canada.ca/",
            "publisher": "Government of Canada",
            "page_title": "Renew Passport",
            "checked_at": "2026-10-18"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports.html",
        "publisher": "Government of Canada, IRCC",
        "page_title": "Canadian Passports and Travel Documents",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "canada.ca"
    ]
  },
  "AU": {
    "country_code": "AU",
    "country_name": "Australia",
    "authority_name": "Australian Passport Office · Department of Foreign Affairs and Trade",
    "official_portal_url": "https://www.passports.gov.au/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-10-18",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "effective_from": "2026-01-01",
    "jurisdictions": [
      {
        "name": "Australia (Australia Post retail outlets & Passport Offices)",
        "application_channel": "domestic",
        "source_url": "https://www.passports.gov.au/"
      },
      {
        "name": "Overseas (Australian High Commissions & Embassies)",
        "application_channel": "consular",
        "source_url": "https://www.passports.gov.au/overseas"
      }
    ],
    "age_bands": [
      {
        "label": "Child (under 16)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.passports.gov.au/"
      },
      {
        "label": "Youth (16 to 17 - 10-year validity, child fee/consent)",
        "min_age": 16,
        "max_age": 17,
        "age_basis_source": "https://www.passports.gov.au/"
      },
      {
        "label": "Adult (18+)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.passports.gov.au/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be an Australian citizen.",
            "source_url": "https://www.passports.gov.au/",
            "last_reviewed": "2026-10-18"
          },
          {
            "rule": "First-time applicants must complete Form PC8 with an approved guarantor.",
            "source_url": "https://www.passports.gov.au/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete application form online at AusPassport portal, then print high-resolution copy.",
            "source_url": "https://www.passports.gov.au/"
          },
          {
            "step": "Have guarantor fill section 11 and sign back of 1 photo in black ink.",
            "source_url": "https://www.passports.gov.au/"
          },
          {
            "step": "Gather original proof of citizenship and identity documents from Combination 1 or 2.",
            "source_url": "https://www.passports.gov.au/"
          },
          {
            "step": "Lodge in person at participating Australia Post post office.",
            "source_url": "https://www.passports.gov.au/"
          }
        ],
        "documents": [
          {
            "document_name": "Proof of Australian Citizenship",
            "requiredness": "required",
            "conditions": "Full Australian birth certificate (issued by state/territory BDM) or Australian citizenship certificate.",
            "accepted_alternatives": [
              "Australian Birth Certificate",
              "Australian Citizenship Certificate",
              "Australian Naturalisation Certificate"
            ],
            "original_or_copy": "Original only",
            "translation_or_legalisation": "NAATI accredited English translation if foreign document",
            "source_url": "https://www.passports.gov.au/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Original Photo ID and Address Evidence",
            "requiredness": "required",
            "conditions": "Current Australian driver licence, Proof of Age card, or Medicare card + bank statement.",
            "accepted_alternatives": [
              "Driver Licence",
              "State Photo Card",
              "Medicare Card",
              "Centrelink Concession Card"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "NAATI certified",
            "source_url": "https://www.passports.gov.au/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "dimensions": "35 mm to 40 mm wide x 45 mm to 50 mm high",
          "background": "Plain white or light grey background",
          "specifications": "Edge-to-edge face measurement between 32 mm and 36 mm; no smiling, mouth closed"
        },
        "fees": {
          "currency": "AUD",
          "fiscal_year": 2026,
          "statutory_source": "Australian Passports (Application Fees) Determination / Australian Passport Office (passports.gov.au/passports-explained/passport-fees), effective 1 January 2026",
          "effective_date": "2026-01-01",
          "adult_10_year": 422,
          "child_5_year": 213,
          "senior_75_plus_5_year": 213,
          "priority_processing_surcharge": 308,
          "fast_track_processing_surcharge": 107,
          "fee_records": [
            {
              "currency": "AUD",
              "amount": 422,
              "base_amount": 422,
              "emergency_surcharge": 0,
              "total_payable": 422,
              "applicant_category": "adult_16_and_older",
              "application_channel": "domestic_standard",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult 10-year passport rate.",
              "applicable_conditions": "Australian citizens aged 16 and older. Statutory indexed rate effective 1 January 2026.",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AUD",
              "amount": 213,
              "base_amount": 213,
              "emergency_surcharge": 0,
              "total_payable": 213,
              "applicant_category": "child_under_16",
              "application_channel": "domestic_standard",
              "validity_period": "5_years",
              "discount_eligibility": "Standard child 5-year passport rate.",
              "applicable_conditions": "Australian children under 16 years. Statutory indexed rate effective 1 January 2026.",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AUD",
              "amount": 213,
              "base_amount": 213,
              "emergency_surcharge": 0,
              "total_payable": 213,
              "applicant_category": "senior_75_plus_5_year",
              "application_channel": "domestic_standard",
              "validity_period": "5_years",
              "discount_eligibility": "Optional 5-year passport concession for seniors aged 75 and over.",
              "applicable_conditions": "Australian citizens aged 75+ (optional 5-year document; standard 10-year option is AUD 422).",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AUD",
              "amount": 730,
              "base_amount": 422,
              "emergency_surcharge": 308,
              "total_payable": 730,
              "applicant_category": "adult_priority_processing",
              "application_channel": "domestic_priority_2_day",
              "validity_period": "10_years",
              "discount_eligibility": "Priority 2-business-day processing total fee (AUD 422 base + AUD 308 priority surcharge).",
              "applicable_conditions": "Ready in 2 business days upon complete application at participating Australia Post outlets.",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AUD",
              "amount": 529,
              "base_amount": 422,
              "emergency_surcharge": 107,
              "total_payable": 529,
              "applicant_category": "adult_fast_track_processing",
              "application_channel": "domestic_fast_track_5_day",
              "validity_period": "10_years",
              "discount_eligibility": "Fast Track 5-business-day processing total fee (AUD 422 base + AUD 107 Fast Track surcharge).",
              "applicable_conditions": "Ready in 5 business days upon complete application at standard post offices.",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AUD",
              "amount": 521,
              "base_amount": 213,
              "emergency_surcharge": 308,
              "total_payable": 521,
              "applicant_category": "child_priority_processing",
              "application_channel": "domestic_priority_2_day",
              "validity_period": "5_years",
              "discount_eligibility": "Priority 2-business-day processing total fee for child (AUD 213 base + AUD 308 priority surcharge).",
              "applicable_conditions": "Ready in 2 business days upon complete application at participating Australia Post outlets.",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AUD",
              "amount": 521,
              "base_amount": 213,
              "emergency_surcharge": 308,
              "total_payable": 521,
              "applicant_category": "senior_75_plus_priority_processing",
              "application_channel": "domestic_priority_2_day",
              "validity_period": "5_years",
              "discount_eligibility": "Priority 2-business-day processing total fee for optional 5-year senior 75+ passport (AUD 213 base + AUD 308 priority surcharge).",
              "applicable_conditions": "Ready in 2 business days upon complete application at participating Australia Post outlets.",
              "official_source_url": "https://www.passports.gov.au/passports-explained/passport-fees",
              "effective_date": "2026-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ],
          "overseas_surcharge_adult": 189,
          "overseas_surcharge_child": 92,
          "priority_total_adult": 730,
          "priority_total_child": 521,
          "priority_total_senior": 521,
          "fast_track_total_adult": 529
        },
        "processing_times": {
          "standard": "Up to 6 weeks",
          "priority": "2 business days after lodgement"
        },
        "sources": [
          {
            "url": "https://www.passports.gov.au/",
            "publisher": "Australian Passport Office, DFAT",
            "page_title": "Australian Passports",
            "checked_at": "2026-10-18",
            "homepage_claim_exception": true,
            "exception_rationale": "Primary official Australian Passport Office portal for statutory passport checklists and fee schedules",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Adult Streamlined Renewal (Form PC7): Eligible if adult passport issued with at least 2 years validity after age 16, current name matches, and expired within last 3 years.",
            "source_url": "https://www.passports.gov.au/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete PC7 renewal online.",
            "source_url": "https://www.passports.gov.au/"
          },
          {
            "step": "Bring old passport + 2 new photos to Australia Post; no guarantor needed.",
            "source_url": "https://www.passports.gov.au/"
          }
        ],
        "documents": [
          {
            "document_name": "Most Recent Australian Passport",
            "requiredness": "required",
            "conditions": "Must bring physical book.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.passports.gov.au/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://www.passports.gov.au/",
            "publisher": "Australian Passport Office",
            "page_title": "Renew Adult Passport",
            "checked_at": "2026-10-18"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.passports.gov.au/",
        "publisher": "Australian Passport Office, DFAT",
        "page_title": "Australian Passport Office",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "passports.gov.au"
    ]
  },
  "PK": {
    "country_code": "PK",
    "country_name": "Pakistan",
    "authority_name": "Directorate General of Immigration & Passports · Ministry of Interior",
    "official_portal_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic Regional Passport Offices (RPO) & Executive Passport Centers (EPC)",
        "application_channel": "domestic",
        "source_url": "https://dgip.gov.pk/"
      },
      {
        "name": "Overseas (Pakistan Missions Abroad & Online e-Services portal)",
        "application_channel": "consular",
        "source_url": "https://onlinemrp.dgip.gov.pk/"
      }
    ],
    "age_bands": [
      {
        "label": "Minor / Child (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://dgip.gov.pk/"
      },
      {
        "label": "Adult (18+)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://dgip.gov.pk/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a citizen of Pakistan with valid NADRA CNIC / SNIC (or NICOP/POC for overseas).",
            "source_url": "https://dgip.gov.pk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Pay passport fee via National Bank of Pakistan (NBP), 1Link, or Passport Fee Asaan app.",
            "source_url": "https://dgip.gov.pk/"
          },
          {
            "step": "Visit Regional Passport Office or Executive Passport Center in person with original CNIC/SNIC.",
            "source_url": "https://dgip.gov.pk/"
          },
          {
            "step": "Undergo token generation, live photo capture, biometric fingerprint scanning, data entry, and interview.",
            "source_url": "https://dgip.gov.pk/"
          },
          {
            "step": "Collect passport upon SMS notification or receive via courier.",
            "source_url": "https://dgip.gov.pk/"
          }
        ],
        "documents": [
          {
            "document_name": "Original CNIC / Smart National Identity Card (SNIC)",
            "requiredness": "required",
            "conditions": "Must be valid and unexpired; for minors under 18, NADRA Child Registration Certificate (CRC / Form-B) + parents' CNICs.",
            "accepted_alternatives": [
              "NADRA CNIC",
              "NADRA Smart Card (SNIC)",
              "NICOP (National Identity Card for Overseas Pakistanis)"
            ],
            "original_or_copy": "Original + 2 photocopies",
            "translation_or_legalisation": "Urdu or English",
            "source_url": "https://dgip.gov.pk/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Bank Challan Receipt / e-Payment Confirmation",
            "requiredness": "required",
            "conditions": "Showing complete payment with PSID / tracking number.",
            "accepted_alternatives": [
              "NBP Challan Receipt",
              "Passport Fee Asaan digital receipt"
            ],
            "original_or_copy": "Original receipt",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://dgip.gov.pk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "details": "Photo captured digitally at the counter; applicant should wear dark clothing with face and forehead unobstructed."
        },
        "fees": {
          "currency": "PKR",
          "normal_36_pages_5_year": 9000,
          "urgent_36_pages_5_year": 15000,
          "normal_36_pages_10_year": 13500,
          "urgent_36_pages_10_year": 22500,
          "normal_72_pages_5_year": 16500,
          "urgent_72_pages_5_year": 27000,
          "normal_72_pages_10_year": 24750,
          "urgent_72_pages_10_year": 40500,
          "fee_records": [
            {
              "currency": "PKR",
              "applicant_category": "standard_36_pages_5yr",
              "application_channel": "domestic_normal",
              "amount": 9000,
              "base_amount": 9000,
              "emergency_surcharge": 0,
              "total_payable": 9000,
              "validity_period": "5_years",
              "discount_eligibility": "Normal delivery, 36 pages, 5-year e-Passport.",
              "applicable_conditions": "Pakistani citizens with valid CNIC/NICOP (or CRC / Juvenile Card for minors).",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "urgent_36_pages_5yr",
              "application_channel": "domestic_urgent",
              "amount": 15000,
              "base_amount": 9000,
              "emergency_surcharge": 6000,
              "total_payable": 15000,
              "validity_period": "5_years",
              "discount_eligibility": "Urgent delivery, 36 pages, 5-year e-Passport.",
              "applicable_conditions": "Pakistani citizens with valid CNIC/NICOP (or CRC / Juvenile Card for minors).",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "standard_36_pages_10yr",
              "application_channel": "domestic_normal",
              "amount": 13500,
              "base_amount": 13500,
              "emergency_surcharge": 0,
              "total_payable": 13500,
              "validity_period": "10_years",
              "discount_eligibility": "Normal delivery, 36 pages, 10-year e-Passport.",
              "applicable_conditions": "Pakistani citizens aged 15+ with CNIC/NICOP. 10-year validity is not issued to children under 15.",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "urgent_36_pages_10yr",
              "application_channel": "domestic_urgent",
              "amount": 22500,
              "base_amount": 13500,
              "emergency_surcharge": 9000,
              "total_payable": 22500,
              "validity_period": "10_years",
              "discount_eligibility": "Urgent delivery, 36 pages, 10-year e-Passport.",
              "applicable_conditions": "Pakistani citizens aged 15+ with CNIC/NICOP. 10-year validity is not issued to children under 15.",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "standard_72_pages_5yr",
              "application_channel": "domestic_normal",
              "amount": 16500,
              "base_amount": 16500,
              "emergency_surcharge": 0,
              "total_payable": 16500,
              "validity_period": "5_years",
              "discount_eligibility": "Normal delivery, 72 pages, 5-year e-Passport.",
              "applicable_conditions": "Pakistani citizens with valid CNIC/NICOP (or CRC / Juvenile Card for minors).",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "urgent_72_pages_5yr",
              "application_channel": "domestic_urgent",
              "amount": 27000,
              "base_amount": 16500,
              "emergency_surcharge": 10500,
              "total_payable": 27000,
              "validity_period": "5_years",
              "discount_eligibility": "Urgent delivery, 72 pages, 5-year e-Passport.",
              "applicable_conditions": "Pakistani citizens with valid CNIC/NICOP (or CRC / Juvenile Card for minors).",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "standard_72_pages_10yr",
              "application_channel": "domestic_normal",
              "amount": 24750,
              "base_amount": 24750,
              "emergency_surcharge": 0,
              "total_payable": 24750,
              "validity_period": "10_years",
              "discount_eligibility": "Normal delivery, 72 pages, 10-year e-Passport.",
              "applicable_conditions": "Pakistani citizens aged 15+ with CNIC/NICOP. 10-year validity is not issued to children under 15.",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PKR",
              "applicant_category": "urgent_72_pages_10yr",
              "application_channel": "domestic_urgent",
              "amount": 40500,
              "base_amount": 24750,
              "emergency_surcharge": 15750,
              "total_payable": 40500,
              "validity_period": "10_years",
              "discount_eligibility": "Urgent delivery, 72 pages, 10-year e-Passport.",
              "applicable_conditions": "Pakistani citizens aged 15+ with CNIC/NICOP. 10-year validity is not issued to children under 15.",
              "official_source_url": "https://dgip.gov.pk/passport/ordinary-passport.php",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "normal": "10 to 15 working days",
          "urgent": "4 to 5 working days",
          "fast_track": "2 working days"
        },
        "sources": [
          {
            "url": "https://dgip.gov.pk/passport/ordinary-passport.php",
            "publisher": "DGIP Pakistan",
            "page_title": "Ordinary Passport Services",
            "checked_at": "2026-10-18",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Eligible for renewal within 7 months of expiry or anytime after expiry; can be done online at onlinemrp.dgip.gov.pk if biometric data is active.",
            "source_url": "https://onlinemrp.dgip.gov.pk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Pay fee via online e-Services or NBP.",
            "source_url": "https://dgip.gov.pk/"
          },
          {
            "step": "Bring original old passport and valid CNIC to passport office.",
            "source_url": "https://dgip.gov.pk/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Passport & CNIC",
            "requiredness": "required",
            "conditions": "Original booklet required for cancellation.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopies",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://dgip.gov.pk/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "sources": [
          {
            "url": "https://dgip.gov.pk/",
            "publisher": "DGIP Pakistan",
            "page_title": "Passport Renewal",
            "checked_at": "2026-10-18"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://dgip.gov.pk/",
        "publisher": "Directorate General of Immigration & Passports, Pakistan",
        "page_title": "Official Passport Services",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "dgip.gov.pk"
    ],
    "fee_review_notes": [
      "Fees checked on the official DGIP e-Passport fee page on 2026-11-26. The page lists 36-page and 72-page options and no Fast Track fee, so no Fast Track fee is shown.",
      "Children under 15 receive a 5-year passport only."
    ]
  },
  "BD": {
    "country_code": "BD",
    "country_name": "Bangladesh",
    "authority_name": "Department of Immigration and Passports · Ministry of Home Affairs",
    "official_portal_url": "https://www.epassport.gov.bd/landing",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-10-18",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (Regional Passport Offices)",
        "application_channel": "domestic",
        "source_url": "https://www.epassport.gov.bd/"
      },
      {
        "name": "Overseas (Bangladesh Missions Abroad)",
        "application_channel": "consular",
        "source_url": "https://www.epassport.gov.bd/"
      }
    ],
    "age_bands": [
      {
        "label": "Child (under 6 - 5-year validity only, no fingerprint)",
        "min_age": 0,
        "max_age": 5,
        "age_basis_source": "https://www.epassport.gov.bd/"
      },
      {
        "label": "Minor (6 to 17)",
        "min_age": 6,
        "max_age": 17,
        "age_basis_source": "https://www.epassport.gov.bd/"
      },
      {
        "label": "Adult (18+)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.epassport.gov.bd/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a citizen of Bangladesh holding a National ID Card (NID) or 17-digit online Birth Registration Certificate (BRC).",
            "source_url": "https://www.epassport.gov.bd/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "steps": [
          {
            "step": "Complete online application form at epassport.gov.bd.",
            "source_url": "https://www.epassport.gov.bd/"
          },
          {
            "step": "Pay passport fee via bank / online payment gateway (A-Challan / bKash / cards).",
            "source_url": "https://www.epassport.gov.bd/"
          },
          {
            "step": "Book appointment slot at designated Regional Passport Office (RPO).",
            "source_url": "https://www.epassport.gov.bd/"
          },
          {
            "step": "Attend biometric appointment for photo, 10-finger scan and iris scan.",
            "source_url": "https://www.epassport.gov.bd/"
          },
          {
            "step": "Police verification initiated automatically by Special Branch.",
            "source_url": "https://www.epassport.gov.bd/"
          }
        ],
        "documents": [
          {
            "document_name": "Smart NID Card or National ID Card (or 17-digit English Birth Certificate)",
            "requiredness": "required",
            "conditions": "Adults 18+ must use NID; applicants under 18 must use digital 17-digit Birth Registration Certificate (BRC) verified on bdris.gov.bd.",
            "accepted_alternatives": [
              "Smart NID",
              "Plastic/Paper NID with online copy",
              "17-digit English Birth Registration Certificate"
            ],
            "original_or_copy": "Original + printed photocopy",
            "translation_or_legalisation": "Bengali / English",
            "source_url": "https://www.epassport.gov.bd/",
            "last_reviewed": "2026-10-18"
          },
          {
            "document_name": "Application Summary and Payment Slip",
            "requiredness": "required",
            "conditions": "Printed from e-Passport portal with barcode.",
            "accepted_alternatives": [],
            "original_or_copy": "Printed original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.epassport.gov.bd/",
            "last_reviewed": "2026-10-18"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "details": "Taken at the passport office; infants under 6 must bring 3R size lab print white background photo."
        },
        "fees": {
          "currency": "BDT",
          "regular_5_year_48_pages": 4025,
          "express_5_year_48_pages": 6325,
          "super_express_5_year": 8625,
          "regular_10_year_48_pages": 5750,
          "express_10_year_48_pages": 8050,
          "fee_records": [
            {
              "currency": "BDT",
              "amount": 4025,
              "base_amount": 3500,
              "emergency_surcharge": 0,
              "total_payable": 4025,
              "applicant_category": "regular_48_pages_5yr",
              "application_channel": "domestic_regular",
              "validity_period": "5_years",
              "discount_eligibility": "Regular delivery (15 working days) 48 pages (incl. 15% VAT).",
              "applicable_conditions": "Bangladeshi citizens with NID/BRC. DIP schedule.",
              "official_source_url": "https://www.epassport.gov.bd/landing",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "BDT",
              "amount": 6325,
              "base_amount": 5500,
              "emergency_surcharge": 0,
              "total_payable": 6325,
              "applicant_category": "express_48_pages_5yr",
              "application_channel": "domestic_express",
              "validity_period": "5_years",
              "discount_eligibility": "Express delivery (7 working days) 48 pages (incl. 15% statutory VAT).",
              "applicable_conditions": "Bangladeshi citizens with NID/BRC.",
              "official_source_url": "https://www.epassport.gov.bd/landing",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "BDT",
              "amount": 5750,
              "base_amount": 5000,
              "emergency_surcharge": 0,
              "total_payable": 5750,
              "applicant_category": "regular_48_pages_10yr",
              "application_channel": "domestic_regular",
              "validity_period": "10_years",
              "discount_eligibility": "Regular delivery (15 working days) 48 pages 10-year (incl. 15% VAT).",
              "applicable_conditions": "Bangladeshi citizens aged 18+ with NID.",
              "official_source_url": "https://www.epassport.gov.bd/landing",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "BDT",
              "amount": 8625,
              "base_amount": 7500,
              "emergency_surcharge": 0,
              "total_payable": 8625,
              "applicant_category": "super_express_48_pages_5yr",
              "application_channel": "domestic_super_express",
              "validity_period": "5_years",
              "discount_eligibility": "Super Express delivery (2 working days) 48 pages (incl. 15% statutory VAT).",
              "applicable_conditions": "Bangladeshi citizens with NID/BRC requiring urgent delivery.",
              "official_source_url": "https://www.epassport.gov.bd/landing",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "regular": "15 to 21 working days",
          "express": "7 to 10 working days",
          "super_express": "2 working days"
        },
        "sources": [
          {
            "url": "https://www.epassport.gov.bd/landing",
            "publisher": "Department of Immigration and Passports, Bangladesh",
            "page_title": "e-Passport Portal",
            "checked_at": "2026-10-18",
            "homepage_claim_exception": true,
            "exception_rationale": "Official Bangladesh government e-passport portal for document requirements and statutory fees",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.epassport.gov.bd/landing",
        "publisher": "Department of Immigration and Passports, Bangladesh",
        "page_title": "Bangladesh e-Passport",
        "checked_at": "2026-10-18"
      }
    ],
    "trusted_domains": [
      "epassport.gov.bd"
    ],
    "fee_review_notes": [
      "The official fee page could not be read automatically (it needs JavaScript). All amounts below are unconfirmed."
    ]
  },
  "DE": {
    "country_code": "DE",
    "country_name": "Germany",
    "authority_name": "Auswärtiges Amt (Federal Foreign Office) & Bundesministerium des Innern und für Heimat (BMI)",
    "official_portal_url": "https://www.auswaertiges-amt.de/en/visa-service/buergerservice/pass-und-personalausweis",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic Germany (Local Bürgeramt / Passbehörde)",
        "application_channel": "domestic",
        "source_url": "https://www.bmi.bund.de/DE/themen/moderne-verwaltung/ausweise-und-paesse/biometrischer-reisepass/biometrischer-reisepass-node.html"
      },
      {
        "name": "Overseas (German Embassies and General Consulates)",
        "application_channel": "consular",
        "source_url": "https://www.auswaertiges-amt.de/en/visa-service/buergerservice/pass-und-personalausweis"
      }
    ],
    "age_bands": [
      {
        "label": "Child / Minor (under 24 - 6-year validity)",
        "min_age": 0,
        "max_age": 23,
        "age_basis_source": "https://www.bmi.bund.de/"
      },
      {
        "label": "Adult (24 and older - 10-year validity)",
        "min_age": 24,
        "max_age": null,
        "age_basis_source": "https://www.bmi.bund.de/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must possess German citizenship (by birth, descent, adoption, or naturalization under Staatsangehörigkeitsgesetz).",
            "source_url": "https://www.bmi.bund.de/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Personal appearance is mandatory for all applicants regardless of age.",
            "source_url": "https://www.auswaertiges-amt.de/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Book appointment at your local Bürgeramt (or German mission if resident abroad).",
            "source_url": "https://www.bmi.bund.de/"
          },
          {
            "step": "Submit completed application form along with civil registry certificates.",
            "source_url": "https://www.bmi.bund.de/"
          },
          {
            "step": "Provide biometric photo and give fingerprints (fingerprint capture applies from age 6).",
            "source_url": "https://www.bmi.bund.de/"
          },
          {
            "step": "Pay passport fee and collect passport when ready (or authorize representative with proxy power).",
            "source_url": "https://www.bmi.bund.de/"
          }
        ],
        "documents": [
          {
            "document_name": "Birth Certificate (Geburtsurkunde) or Family Register (Auszug aus dem Heiratseintrag)",
            "requiredness": "required",
            "conditions": "Original official German birth certificate or extract from the civil marriage register; international multilingual CIEC certificates or certified translations required if foreign.",
            "accepted_alternatives": [
              "German Geburtsurkunde",
              "International Multilingual Birth Certificate (CIEC)",
              "Certified translation of foreign birth certificate by sworn translator"
            ],
            "original_or_copy": "Original + 1 copy",
            "translation_or_legalisation": "Certified translation with Apostille/Legalisation if from outside EU",
            "source_url": "https://www.auswaertiges-amt.de/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Proof of German Citizenship (Staatsangehörigkeitsnachweis)",
            "requiredness": "required",
            "conditions": "Staatsangehörigkeitsausweis, naturalization certificate (Einbürgerungsurkunde), or valid/previous German identity document.",
            "accepted_alternatives": [
              "Staatsangehörigkeitsausweis",
              "Einbürgerungsurkunde",
              "Valid Personalausweis",
              "Previous German Reisepass"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "German official document",
            "source_url": "https://www.bmi.bund.de/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "De-registration Certificate (Abmeldebestätigung) - If applying abroad",
            "requiredness": "conditional",
            "conditions": "Required when applying at a German consular mission abroad to prove non-residence in Germany.",
            "accepted_alternatives": [
              "Abmeldebestätigung from last German residence",
              "Current proof of residence in host country"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.auswaertiges-amt.de/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "dimensions": "35 mm x 45 mm",
          "background": "Plain light grey or neutral background (not pure white)",
          "rules": "Neutral expression, mouth closed, face centered, following German Fotomustertafel standards"
        },
        "fees": {
          "currency": "EUR",
          "under_24_years": 37.5,
          "age_24_and_older": 70,
          "express_surcharge": 32,
          "frequent_traveler_48_pages_surcharge": 22,
          "fee_records": [
            {
              "currency": "EUR",
              "amount": 70,
              "base_amount": 70,
              "emergency_surcharge": 0,
              "total_payable": 70,
              "applicant_category": "adult_24_and_older",
              "application_channel": "domestic_buergeramt",
              "validity_period": "10_years",
              "discount_eligibility": "Standard passport fee for applicants aged 24 and older.",
              "applicable_conditions": "German citizens aged 24+ under Passverordnung.",
              "official_source_url": "https://www.gesetze-im-internet.de/passv_2007/__27.html",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 37.5,
              "base_amount": 37.5,
              "emergency_surcharge": 0,
              "total_payable": 37.5,
              "applicant_category": "minor_under_24",
              "application_channel": "domestic_buergeramt",
              "validity_period": "6_years",
              "discount_eligibility": "Standard passport fee for applicants under 24 years.",
              "applicable_conditions": "German citizens under 24 years under Passverordnung.",
              "official_source_url": "https://www.gesetze-im-internet.de/passv_2007/__27.html",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "standard": "4 to 6 weeks (printed centrally by Bundesdruckerei in Berlin)",
          "express": "3 to 4 working days"
        },
        "sources": [
          {
            "url": "https://www.auswaertiges-amt.de/en/visa-service/buergerservice/pass-und-personalausweis",
            "publisher": "Auswärtiges Amt (Federal Foreign Office)",
            "page_title": "German Passport and ID Card Services",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Reisepass cannot be extended; an application for a new passport booklet must be filed upon expiry.",
            "source_url": "https://www.bmi.bund.de/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Present previous passport booklet for cancellation.",
            "source_url": "https://www.bmi.bund.de/"
          },
          {
            "step": "Submit updated biometric photo and pay fee.",
            "source_url": "https://www.bmi.bund.de/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous German Passport (Bisheriger Reisepass)",
            "requiredness": "required",
            "conditions": "Submitted for invalidation; can be returned to applicant upon request.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.bmi.bund.de/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.bmi.bund.de/",
            "publisher": "BMI Germany",
            "page_title": "Reisepass Renewal and Re-issue",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Note: Since Jan 1, 2024, the non-electronic Kinderreisepass has been abolished; children receive a standard electronic Reisepass valid for 6 years.",
            "source_url": "https://www.bmi.bund.de/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Both parents with joint legal custody (gemeinsames Sorgerecht) must sign consent and provide identity documents.",
            "source_url": "https://www.auswaertiges-amt.de/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Both parents and the child appear in person at the passport office.",
            "source_url": "https://www.bmi.bund.de/"
          },
          {
            "step": "Present child birth certificate and proof of custody.",
            "source_url": "https://www.bmi.bund.de/"
          }
        ],
        "documents": [
          {
            "document_name": "Proof of Custody & Both Parents' Passports",
            "requiredness": "required",
            "conditions": "If parents are separated or unmarried with joint custody, written consent and ID copy of absent parent required; if sole custody, court custody decree (Sorgerechtsbeschluss) or Negativbescheinigung from Jugendamt is required.",
            "accepted_alternatives": [
              "Sorgerechtsbeschluss",
              "Negativbescheinigung from Jugendamt",
              "Death certificate of deceased parent"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "German or certified translation",
            "source_url": "https://www.auswaertiges-amt.de/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.bmi.bund.de/",
            "publisher": "Federal Ministry of the Interior, Germany",
            "page_title": "Passport for Children and Minors",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.auswaertiges-amt.de/en/visa-service/buergerservice/pass-und-personalausweis",
        "publisher": "Auswärtiges Amt",
        "page_title": "Passports and ID Cards",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.bmi.bund.de/",
        "publisher": "Bundesministerium des Innern und für Heimat",
        "page_title": "Biometrischer Reisepass",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "auswaertiges-amt.de",
      "bmi.bund.de"
    ],
    "fee_review_notes": [
      "The Auswärtiges Amt travel page shows EUR 60 for adults 24+, which conflicts with section 27 PassV (EUR 70). We follow the law text."
    ]
  },
  "AE": {
    "country_code": "AE",
    "country_name": "United Arab Emirates",
    "authority_name": "Federal Authority for Identity, Citizenship, Customs and Port Security (ICP)",
    "official_portal_url": "https://icp.gov.ae/en/service/issue-passport/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "effective_from": "2024-01-01",
    "jurisdictions": [
      {
        "name": "Inside UAE (ICP Smart Services & GDRFA Customer Happiness Centers)",
        "application_channel": "domestic",
        "source_url": "https://icp.gov.ae/en/service/issue-passport/"
      },
      {
        "name": "Abroad (UAE Embassies & Consulates via Ministry of Foreign Affairs MoFA)",
        "application_channel": "consular",
        "source_url": "https://www.mofa.gov.ae/en/Services/Forms/Passport-Services"
      }
    ],
    "age_bands": [
      {
        "label": "Minor / Young Citizen (under 21 - 5-year validity)",
        "min_age": 0,
        "max_age": 20,
        "age_basis_source": "https://icp.gov.ae/"
      },
      {
        "label": "Adult (21 and older - 10-year validity option)",
        "min_age": 21,
        "max_age": null,
        "age_basis_source": "https://icp.gov.ae/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a UAE national holding full citizenship status and registered in the Family Book (Khulasat Al Qaid).",
            "source_url": "https://icp.gov.ae/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Log in to ICP smart channels (website or UAEICP app) using UAE PASS.",
            "source_url": "https://icp.gov.ae/"
          },
          {
            "step": "Select 'Issue Passport' service and fill in citizen details.",
            "source_url": "https://icp.gov.ae/"
          },
          {
            "step": "Upload high-resolution personal digital photo meeting ICAO standards.",
            "source_url": "https://icp.gov.ae/"
          },
          {
            "step": "Pay the issuance fee online via e-Dirham / card payment.",
            "source_url": "https://icp.gov.ae/"
          },
          {
            "step": "Receive passport via authorized express delivery (Emirates Post) or collect from ICP center.",
            "source_url": "https://icp.gov.ae/"
          }
        ],
        "documents": [
          {
            "document_name": "Original Family Book (Khulasat Al Qaid)",
            "requiredness": "required",
            "conditions": "Must include the citizen's record; for newborns, digital addition to the family book must be completed first.",
            "accepted_alternatives": [
              "Digital Family Book extract from ICP database"
            ],
            "original_or_copy": "Original / digital verification",
            "translation_or_legalisation": "Arabic official document",
            "source_url": "https://icp.gov.ae/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Valid Emirates Identity Card",
            "requiredness": "required",
            "conditions": "Physical or digital Emirates ID via UAE PASS.",
            "accepted_alternatives": [],
            "original_or_copy": "Digital card / Original",
            "translation_or_legalisation": "Official UAE ID",
            "source_url": "https://icp.gov.ae/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "dimensions": "High resolution digital photo, 4 x 6 cm",
          "background": "Pure white background",
          "attire": "UAE national dress (Kandura and Ghutra/Shemagh for men; Abaya/Sheyla for women) is customary and welcomed; face unobstructed"
        },
        "fees": {
          "currency": "AED",
          "standard_issuance_5_year": 50,
          "standard_issuance_10_year": 100,
          "express_surcharge": 50,
          "fee_records": [
            {
              "currency": "AED",
              "amount": 50,
              "base_amount": 50,
              "emergency_surcharge": 0,
              "total_payable": 50,
              "applicant_category": "standard_issuance_5yr",
              "application_channel": "domestic_smart_services",
              "validity_period": "5_years",
              "discount_eligibility": "Standard 5-year passport issuance/renewal via ICP.",
              "applicable_conditions": "UAE citizens. ICP portal / UAE PASS.",
              "official_source_url": "https://icp.gov.ae/",
              "effective_date": "2023-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AED",
              "amount": 65,
              "base_amount": 65,
              "emergency_surcharge": 0,
              "total_payable": 65,
              "applicant_category": "standard_issuance_10yr",
              "application_channel": "domestic_smart_services",
              "validity_period": "10_years",
              "discount_eligibility": "Standard 10-year passport issuance/renewal for citizens 21+.",
              "applicable_conditions": "UAE citizens aged 21 and older.",
              "official_source_url": "https://icp.gov.ae/",
              "effective_date": "2023-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            },
            {
              "currency": "AED",
              "amount": 100,
              "base_amount": 50,
              "emergency_surcharge": 50,
              "total_payable": 100,
              "applicant_category": "express_issuance_5yr",
              "application_channel": "domestic_express",
              "validity_period": "5_years",
              "discount_eligibility": "Express urgent issuance (AED 50 base + AED 50 express surcharge).",
              "applicable_conditions": "Same-day urgent issuance via ICP service centers.",
              "official_source_url": "https://icp.gov.ae/",
              "effective_date": "2023-01-01",
              "verification_date": "2026-10-21",
              "date_checked": "2026-10-21",
              "verification_status": "verified"
            }
          ],
          "standard_issuance_10_year_old": 65,
          "standard_issuance_10_year_note": "AED 10 application/request fee + AED 90 issuance fee = AED 100 total. Source: icp.gov.ae verified 2026-11-26.",
          "standard_issuance_10_year_last_verified": "2026-11-26",
          "standard_issuance_10_year_source": "https://icp.gov.ae/en/service/issue-passport/",
          "express_surcharge_verification_status": "unverified",
          "express_surcharge_note": "Express surcharge of AED 50 could not be confirmed from icp.gov.ae service pages (2026-11-26 review). ICP only lists a standard delivery fee of AED 15. Check official portal before quoting this fee.",
          "express_surcharge_last_reviewed": "2026-11-26"
        },
        "processing_times": {
          "standard": "48 hours",
          "urgent": "Same day (available at designated Customer Happiness Centers and Dubai International Airport Terminal 3)"
        },
        "sources": [
          {
            "url": "https://icp.gov.ae/en/service/issue-passport/",
            "publisher": "Federal Authority for Identity, Citizenship, Customs and Port Security",
            "page_title": "Issue Passport Service Card",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Citizens can renew their passport within 6 months before expiry or anytime after expiry.",
            "source_url": "https://icp.gov.ae/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Apply online via ICP portal or UAE PASS app for Renewal service.",
            "source_url": "https://icp.gov.ae/"
          },
          {
            "step": "Surrender previous expired passport upon receipt of new booklet.",
            "source_url": "https://icp.gov.ae/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Emirati Passport",
            "requiredness": "required",
            "conditions": "Must be submitted for cancellation.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://icp.gov.ae/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://icp.gov.ae/",
            "publisher": "ICP UAE",
            "page_title": "Passport Renewal",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://icp.gov.ae/en/service/issue-passport/",
        "publisher": "Federal Authority for Identity, Citizenship, Customs and Port Security",
        "page_title": "ICP Passport Services",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "icp.gov.ae",
      "mofa.gov.ae"
    ]
  },
  "PH": {
    "country_code": "PH",
    "country_name": "Philippines",
    "authority_name": "Department of Foreign Affairs (DFA) · Office of Consular Affairs",
    "official_portal_url": "https://passport.gov.ph/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic Philippines (DFA Consular Offices & Temporary Off-Site Passport Services TOPS)",
        "application_channel": "domestic",
        "source_url": "https://passport.gov.ph/"
      },
      {
        "name": "Overseas (Philippine Embassies and Consulates General via DFA FSP)",
        "application_channel": "consular",
        "source_url": "https://consular.dfa.gov.ph/"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18 - 5-year validity)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://passport.gov.ph/"
      },
      {
        "label": "Adult (18 and older - 10-year validity)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://passport.gov.ph/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a Filipino citizen by birth or naturalization under the Philippine Constitution and RA 8239.",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Personal appearance at the DFA Consular Office is mandatory for all applicants.",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Book online appointment at passport.gov.ph (Appointment is free of charge; pay processing fee only).",
            "source_url": "https://passport.gov.ph/"
          },
          {
            "step": "Pay the processing fee through authorized DFA payment channels.",
            "source_url": "https://passport.gov.ph/"
          },
          {
            "step": "Appear in person on the appointed date with printed application form and original PSA documents.",
            "source_url": "https://passport.gov.ph/"
          },
          {
            "step": "Complete biometric capture (photo, fingerprints, iris scan, and signature).",
            "source_url": "https://passport.gov.ph/"
          },
          {
            "step": "Claim passport at the consular office or opt for courier delivery.",
            "source_url": "https://passport.gov.ph/"
          }
        ],
        "documents": [
          {
            "document_name": "Original Philippine Statistics Authority (PSA) Birth Certificate on Security Paper (SECPA)",
            "requiredness": "required",
            "conditions": "Must be clear and readable. If PSA birth certificate is blurred or unreadable, a certified true copy (CTC) transcribed from the Local Civil Registrar (LCR) is required.",
            "accepted_alternatives": [
              "PSA Birth Certificate on Security Paper",
              "LCR Transcribed Copy accompanied by PSA endorsement"
            ],
            "original_or_copy": "Original + 1 photocopy",
            "translation_or_legalisation": "English or Filipino",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Valid Government-Issued Photo Identification",
            "requiredness": "required",
            "conditions": "Accepted primary IDs: PhilSys National ID, SSS/GSIS/UMID, Driver's License, PRC ID, OWWA E-Card, Voter's ID.",
            "accepted_alternatives": [
              "PhilSys National ID",
              "UMID Card",
              "Driver's License",
              "PRC ID",
              "Postal ID (Digital PVC)"
            ],
            "original_or_copy": "Original + 1 photocopy",
            "translation_or_legalisation": "Philippine government-issued",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "PSA Marriage Certificate (For married females using husband's surname)",
            "requiredness": "conditional",
            "conditions": "Required if a married woman chooses to adopt her husband's surname under Philippine Civil Code.",
            "accepted_alternatives": [
              "PSA Marriage Certificate on Security Paper"
            ],
            "original_or_copy": "Original + 1 photocopy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "details": "Photo captured digitally at the consular counter; eyeglasses, contact lenses, facial piercings, and excessive makeup are prohibited."
        },
        "fees": {
          "currency": "PHP",
          "regular_processing": 950,
          "expedited_processing": 1200,
          "lost_passport_penalty_fee": 350,
          "fee_records": [
            {
              "currency": "PHP",
              "amount": 950,
              "base_amount": 950,
              "emergency_surcharge": 0,
              "total_payable": 950,
              "applicant_category": "regular_processing",
              "application_channel": "domestic_consular_office",
              "validity_period": "10_years",
              "discount_eligibility": "Standard regular processing (12 working days in NCR).",
              "applicable_conditions": "Filipino citizens. DFA online appointment system.",
              "official_source_url": "https://passport.gov.ph/faqs_2",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "PHP",
              "amount": 1200,
              "base_amount": 950,
              "emergency_surcharge": 250,
              "total_payable": 1200,
              "applicant_category": "expedited_processing",
              "application_channel": "domestic_consular_office",
              "validity_period": "10_years",
              "discount_eligibility": "Expedited processing (6 working days in NCR).",
              "applicable_conditions": "Filipino citizens requesting expedited turnaround.",
              "official_source_url": "https://passport.gov.ph/faqs_2",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "regular": "12 working days (within Metro Manila)",
          "expedited": "6 working days (within Metro Manila)"
        },
        "sources": [
          {
            "url": "https://passport.gov.ph/",
            "publisher": "Department of Foreign Affairs, Republic of the Philippines",
            "page_title": "Official Passport Appointment System",
            "checked_at": "2026-10-19",
            "homepage_claim_exception": true,
            "exception_rationale": "Official Philippine DFA passport appointment and documentary requirements portal",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Holder of valid or expired standard ePassport (with electronic chip logo).",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Schedule appointment on passport.gov.ph.",
            "source_url": "https://passport.gov.ph/"
          },
          {
            "step": "Bring current ePassport and valid ID to appointment.",
            "source_url": "https://passport.gov.ph/"
          }
        ],
        "documents": [
          {
            "document_name": "Current ePassport Booklet",
            "requiredness": "required",
            "conditions": "Original booklet + photocopy of biographical page.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://passport.gov.ph/",
            "publisher": "DFA Consular Affairs",
            "page_title": "Adult ePassport Renewal",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Minors under 18 must be accompanied by the mother, or father if married, or an authorized legal guardian.",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Accompanied personal appearance of child and parent.",
            "source_url": "https://passport.gov.ph/"
          }
        ],
        "documents": [
          {
            "document_name": "PSA Birth Certificate & Valid ID of Accompanying Parent",
            "requiredness": "required",
            "conditions": "If child is illegitimate, mother must appear or execute Special Power of Attorney (SPA).",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copies",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://passport.gov.ph/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://passport.gov.ph/",
            "publisher": "DFA Consular Affairs",
            "page_title": "Minor Applicants",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://passport.gov.ph/",
        "publisher": "Department of Foreign Affairs, Philippines",
        "page_title": "Philippine Passport Information",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://consular.dfa.gov.ph/",
        "publisher": "DFA Consular Affairs",
        "page_title": "Consular Services Guidelines",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "passport.gov.ph",
      "dfa.gov.ph"
    ],
    "fee_review_notes": [
      "Payment centres may add a PHP 50 convenience fee that is not included here."
    ]
  },
  "FR": {
    "country_code": "FR",
    "country_name": "France",
    "authority_name": "Ministère de l'Intérieur · Agence Nationale des Titres Sécurisés (ANTS)",
    "official_portal_url": "https://passeport.ants.gouv.fr/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Inside France (Any equipped Mairie town hall)",
        "application_channel": "domestic",
        "source_url": "https://passeport.ants.gouv.fr/"
      },
      {
        "name": "Abroad (Consulat général ou section consulaire de France)",
        "application_channel": "consular",
        "source_url": "https://www.service-public.fr/particuliers/vosdroits/F21247"
      }
    ],
    "age_bands": [
      {
        "label": "Mineur (under 18 - 5-year validity)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.service-public.fr/particuliers/vosdroits/N360"
      },
      {
        "label": "Majeur (18 and older - 10-year validity)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.service-public.fr/particuliers/vosdroits/N360"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must prove French nationality (National Identity Card, birth certificate showing French parentage, or Certificat de Nationalité Française CNF).",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Personal appearance is required at any Mairie equipped with biometric station; child must appear with parent.",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Complete online pre-application (pré-demande) on passeport.ants.gouv.fr.",
            "source_url": "https://passeport.ants.gouv.fr/"
          },
          {
            "step": "Purchase fiscal stamp (timbre fiscal) online.",
            "source_url": "https://timbres.impots.gouv.fr/"
          },
          {
            "step": "Book in-person appointment at an equipped Mairie or Consulate.",
            "source_url": "https://passeport.ants.gouv.fr/"
          },
          {
            "step": "Submit original supporting documents, pay stamp, and record fingerprints (for applicants aged 12+).",
            "source_url": "https://www.service-public.fr/"
          },
          {
            "step": "Collect passport in person within 3 months of SMS receipt.",
            "source_url": "https://www.service-public.fr/"
          }
        ],
        "documents": [
          {
            "document_name": "French National Identity Card (CNI) or Birth Certificate (Acte de naissance)",
            "requiredness": "required",
            "conditions": "Valid CNI proves identity and nationality. If no valid CNI, full birth certificate (acte de naissance copie intégrale) issued within last 3 months is required if birthplace not connected to COMEDEC.",
            "accepted_alternatives": [
              "Valid Carte Nationale d'Identité",
              "Acte de naissance copie intégrale (less than 3 months old)",
              "Certificat de Nationalité Française (CNF)"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "French official document",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Proof of Address (Justificatif de domicile)",
            "requiredness": "required",
            "conditions": "Less than 1 year old (utility bill, tax notice, rent receipt).",
            "accepted_alternatives": [
              "Facture d'électricité / gaz / eau",
              "Avis d'imposition",
              "Quittance de loyer non manuscrite"
            ],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Biometric Passport Photo (35 x 45 mm)",
            "requiredness": "required",
            "conditions": "Taken within last 6 months; background must be light grey or light blue; PURE WHITE BACKGROUND IS STRICTLY REJECTED in France.",
            "accepted_alternatives": [
              "E-photo code with digital signature from approved booth"
            ],
            "original_or_copy": "Original physical photo or e-photo code",
            "translation_or_legalisation": "Conforming to French ISO/IEC 19794-5 standards",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "dimensions": "35 mm wide x 45 mm high",
          "background": "Light grey or light blue; WHITE BACKGROUND IS STRICTLY FORBIDDEN IN FRANCE",
          "rules": "Neutral expression, mouth closed, no smiling, eyes open and looking at lens, hair away from face"
        },
        "fees": {
          "currency": "EUR",
          "adult_majeur": 86,
          "minor_15_to_17": 42,
          "minor_under_15": 17,
          "fee_records": [
            {
              "currency": "EUR",
              "amount": 86,
              "base_amount": 86,
              "emergency_surcharge": 0,
              "total_payable": 86,
              "applicant_category": "adult_majeur",
              "application_channel": "domestic_mairie",
              "validity_period": "10_years",
              "discount_eligibility": "Standard timbre fiscal for adult (majeur).",
              "applicable_conditions": "French citizens aged 18+. CGI Article 953.",
              "official_source_url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F21091?lang=en",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 42,
              "base_amount": 42,
              "emergency_surcharge": 0,
              "total_payable": 42,
              "applicant_category": "minor_15_to_17",
              "application_channel": "domestic_mairie",
              "validity_period": "5_years",
              "discount_eligibility": "Standard timbre fiscal for minors aged 15–17.",
              "applicable_conditions": "French minors aged 15 to 17. CGI Article 953.",
              "official_source_url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F14930?lang=en",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 17,
              "base_amount": 17,
              "emergency_surcharge": 0,
              "total_payable": 17,
              "applicant_category": "minor_under_15",
              "application_channel": "domestic_mairie",
              "validity_period": "5_years",
              "discount_eligibility": "Standard timbre fiscal for children under 15.",
              "applicable_conditions": "French children under 15. CGI Article 953.",
              "official_source_url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F14930?lang=en",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "standard": "2 to 6 weeks depending on Mairie and seasonal demand"
        },
        "sources": [
          {
            "url": "https://passeport.ants.gouv.fr/",
            "publisher": "Agence Nationale des Titres Sécurisés (ANTS)",
            "page_title": "Démarches Passeport",
            "checked_at": "2026-10-19",
            "homepage_claim_exception": true,
            "exception_rationale": "Official French ANTS national biometric passport portal for statutory requirements and fees",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Can apply before expiry or when booklet is full.",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Complete pre-application on ANTS.",
            "source_url": "https://passeport.ants.gouv.fr/"
          },
          {
            "step": "Present old passport and new photo at Mairie.",
            "source_url": "https://passeport.ants.gouv.fr/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous French Passport (Ancien passeport)",
            "requiredness": "required",
            "conditions": "Must be surrendered upon collection of new passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.service-public.fr/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.service-public.fr/particuliers/vosdroits/F21091",
            "publisher": "Service-Public.fr",
            "page_title": "Renouvellement de passeport",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://passeport.ants.gouv.fr/",
        "publisher": "Ministère de l'Intérieur, ANTS",
        "page_title": "Site Officiel Passeport ANTS",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.service-public.fr/particuliers/vosdroits/N360",
        "publisher": "Service-Public.fr",
        "page_title": "Passeport d'un citoyen français",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "ants.gouv.fr",
      "service-public.fr",
      "impots.gouv.fr"
    ],
    "fee_review_notes": [
      "An emergency (temporary) passport exists for adults (EUR 30 tax stamp, 1-year validity) and is not listed here."
    ]
  },
  "SA": {
    "country_code": "SA",
    "country_name": "Saudi Arabia",
    "authority_name": "General Directorate of Passports (Al-Jawazat) · Ministry of Interior",
    "official_portal_url": "https://www.absher.sa/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Inside Kingdom of Saudi Arabia (Absher Platform & Al-Jawazat Branches)",
        "application_channel": "domestic",
        "source_url": "https://www.absher.sa/"
      },
      {
        "name": "Abroad (Saudi Embassies & Royal Consulates via MOFA Saudi Arabia)",
        "application_channel": "consular",
        "source_url": "https://www.mofa.gov.sa/"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.absher.sa/"
      },
      {
        "label": "Adult (18 and older)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.absher.sa/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a Saudi citizen with a valid National Identity Card (Hawiyya Wataniyya) and registered National Address.",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "All traffic fines must be paid through SADAD prior to application submission.",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Applicant must be present within the Kingdom at the time of application.",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "10-year passport validity option is available exclusively to citizens aged 21 and older. Citizens under age 21 are eligible for 5-year validity only (Absher / Jawazat regulations).",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-21"
          }
        ],
        "steps": [
          {
            "step": "Pay the passport issuance fee through SADAD electronic government payment system.",
            "source_url": "https://www.absher.sa/"
          },
          {
            "step": "Log into the Absher portal (absher.sa) using your national ID credentials.",
            "source_url": "https://www.absher.sa/"
          },
          {
            "step": "Navigate to My Services -> Passport Services -> Issue Saudi Passport.",
            "source_url": "https://www.absher.sa/"
          },
          {
            "step": "Confirm applicant details and select validity period (5-year validity; or 10-year validity option available exclusively to applicants aged 21 and older).",
            "source_url": "https://www.absher.sa/"
          },
          {
            "step": "Select delivery method via Saudi Post (SPL) to registered national address.",
            "source_url": "https://www.absher.sa/"
          }
        ],
        "documents": [
          {
            "document_name": "Valid Saudi National Identity Card (Hawiyya Wataniyya)",
            "requiredness": "required",
            "conditions": "Must be active on Absher. Minors aged 10-15 must have their biometric record registered with Civil Affairs (Al-Ahwal Al-Madaniyya).",
            "accepted_alternatives": [],
            "original_or_copy": "Digital record via Absher / Original ID",
            "translation_or_legalisation": "Arabic official document",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Registered National Address (Al-Unwan Al-Watani)",
            "requiredness": "required",
            "conditions": "Active registration in SPL Saudi Post address system.",
            "accepted_alternatives": [],
            "original_or_copy": "Digital confirmation",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "Photo is retrieved automatically from the Civil Affairs (Al-Ahwal Al-Madaniyya) biometric database; must reflect current appearance with traditional national dress."
        },
        "fees": {
          "currency": "SAR",
          "validity_5_year": 300,
          "validity_10_year": 600,
          "fee_records": [
            {
              "currency": "SAR",
              "amount": 300,
              "base_amount": 300,
              "emergency_surcharge": 0,
              "total_payable": 300,
              "applicant_category": "standard_issuance_5yr",
              "application_channel": "domestic_absher",
              "validity_period": "5_years",
              "discount_eligibility": "Standard 5-year passport issuance/renewal via Absher/Sadad (mandatory validity for citizens under 21).",
              "applicable_conditions": "Saudi citizens of all ages; sole validity option for applicants under age 21 (Jawazat regulation).",
              "official_source_url": "https://www.absher.sa/wps/wcm/connect/individuals/79bfef4c-5b06-48b8-b60c-787e428657ef/book1_INDe-V7_en.pdf",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "SAR",
              "amount": 600,
              "base_amount": 600,
              "emergency_surcharge": 0,
              "total_payable": 600,
              "applicant_category": "standard_issuance_10yr",
              "application_channel": "domestic_absher",
              "validity_period": "10_years",
              "discount_eligibility": "Standard 10-year passport issuance/renewal for citizens aged 21 and older.",
              "applicable_conditions": "Saudi citizens aged 21 and older.",
              "official_source_url": "https://www.absher.sa/wps/wcm/connect/individuals/79bfef4c-5b06-48b8-b60c-787e428657ef/book1_INDe-V7_en.pdf",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "standard": "3 to 5 business days for delivery via SPL"
        },
        "sources": [
          {
            "url": "https://www.absher.sa/",
            "publisher": "Ministry of Interior, Kingdom of Saudi Arabia",
            "page_title": "Absher Electronic Passport Services",
            "checked_at": "2026-10-19",
            "homepage_claim_exception": true,
            "exception_rationale": "Official Saudi Ministry of Interior digital platform for citizen passport applications and statutory fees",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passport can be renewed if validity is less than 12 months remaining.",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Pay renewal fee via SADAD.",
            "source_url": "https://www.absher.sa/"
          },
          {
            "step": "Apply for 'Renew Saudi Passport' on Absher.",
            "source_url": "https://www.absher.sa/"
          },
          {
            "step": "Hand over old physical passport to SPL courier or Jawazat branch for cancellation.",
            "source_url": "https://www.absher.sa/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Saudi Passport",
            "requiredness": "required",
            "conditions": "Must be submitted for cancellation.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.absher.sa/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.absher.sa/",
            "publisher": "Al-Jawazat",
            "page_title": "Renew Passport Service",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.absher.sa/",
        "publisher": "Ministry of Interior, Saudi Arabia",
        "page_title": "Al-Jawazat Passport Portal",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "absher.sa",
      "mofa.gov.sa"
    ],
    "fee_review_notes": [
      "The fee source is an official Absher guide dated January 2022; confirm in Absher before paying. Minors under 15 are limited to 5-year validity, and under-21s to 5 years; no separate child fee was found."
    ]
  },
  "JP": {
    "country_code": "JP",
    "country_name": "Japan",
    "authority_name": "Ministry of Foreign Affairs (MOFA - 外務省) · Prefectural Passport Offices",
    "official_portal_url": "https://www.mofa.go.jp/ca/pss/page22e_000788.html",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (Prefectural Passport Divisions / Mynaportal)",
        "application_channel": "domestic",
        "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
      },
      {
        "name": "Overseas Consular Services (Japanese Embassies & Consulates General)",
        "application_channel": "consular",
        "source_url": "https://www.mofa.go.jp/ca/pss/page22e_000788.html"
      }
    ],
    "age_bands": [
      {
        "label": "Child under 12",
        "min_age": 0,
        "max_age": 11,
        "age_basis_source": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
      },
      {
        "label": "Minor (12 to 17)",
        "min_age": 12,
        "max_age": 17,
        "age_basis_source": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
      },
      {
        "label": "Adult (18 and above)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must possess Japanese nationality under the Nationality Act (国籍法).",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Effective 1 July 2026, applicants aged 18 and over must apply for a 10-year passport (the adult 5-year passport option was discontinued for new adult applications). Minors under 18 receive a 5-year passport.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Obtain a certified Family Register Certificate (戸籍謄本 - Koseki Tohon) issued within the last 6 months from your registered municipal office.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          },
          {
            "step": "Complete the General Passport Application Form (一般旅券発給申請書) — 10-year validity for adults aged 18+, or 5-year validity for minors under 18.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          },
          {
            "step": "Submit application with 1 compliant photo (45mm x 35mm) and primary photo ID (My Number Card, Driver's License) at your registered Prefectural Passport Office.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          },
          {
            "step": "Collect passport in person and pay national/prefectural revenue stamps (収入印紙 and 都道府県手数料).",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          }
        ],
        "documents": [
          {
            "document_name": "Certified Family Register (Koseki Tohon - 戸籍謄本)",
            "requiredness": "required",
            "conditions": "Must be issued within 6 months. Since March 2023, Koseki Shohon extract is no longer accepted for new passport issuance; full Koseki Tohon is mandatory.",
            "accepted_alternatives": [
              "Certified Copy of Family Register (Koseki Tohon)",
              "Electronic Koseki verification via Mynaportal (where supported)"
            ],
            "original_or_copy": "Original certificate issued within 6 months",
            "translation_or_legalisation": "Original Japanese municipal document",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Primary Photographic Identity Verification Document",
            "requiredness": "required",
            "conditions": "Single document accepted: Japanese My Number Card, Driver's License, or Basic Resident Register Card with photo. If not available, two secondary IDs (Health Insurance Card + Pension Book/Student ID) are required.",
            "accepted_alternatives": [
              "My Number Card (Individual Number Card)",
              "Japanese Driver's License",
              "National Health Insurance Card + Pension Handbook"
            ],
            "original_or_copy": "Original document",
            "translation_or_legalisation": "Official Japanese statutory document",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "dimensions": "45mm x 35mm (head height from chin to crown 32mm to 36mm)",
          "background": "Plain white, off-white, or light grey without patterns or shadows",
          "conditions": "Taken within 6 months, neutral expression, mouth closed, no tinted glasses or thick frames."
        },
        "fees": {
          "currency": "JPY",
          "effective_date": "2026-07-01",
          "statutory_reform_notice": "Effective 1 July 2026, domestic passport fees are differentiated by application channel (online vs counter), and the adult 5-year passport option was discontinued for applicants aged 18 and over under MOFA revision.",
          "domestic_fees": {
            "adult_18_and_over": {
              "validity_10_year": {
                "online": 8900,
                "counter": 9300
              },
              "adult_5_year_discontinued_date": "2026-07-01"
            },
            "minor_under_18": {
              "validity_5_year": {
                "online": 4400,
                "counter": 4800
              }
            }
          },
          "consular_overseas": {
            "currency_rule": "Overseas consular fees are determined in local host currency under MOFA consular regulations and must not be confused with domestic fees.",
            "guidance": "Applicants abroad must consult their local Japanese Embassy or Consulate-General portal for current local currency amounts and application guidelines."
          },
          "confirmation_required": false,
          "fee_records": [
            {
              "currency": "JPY",
              "amount": 8900,
              "applicant_category": "adult_18_and_over",
              "application_channel": "online",
              "validity_period": "10_years",
              "applicable_conditions": "Japanese nationals aged 18+ applying online via Mynaportal.",
              "official_source_url": "https://www.mofa.go.jp/mofaj/files/100482215.pdf",
              "date_checked": "2026-11-26",
              "effective_date": "2026-07-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            },
            {
              "currency": "JPY",
              "amount": 9300,
              "applicant_category": "adult_18_and_over",
              "application_channel": "counter",
              "validity_period": "10_years",
              "applicable_conditions": "Japanese nationals aged 18+ applying in person at prefectural passport counter.",
              "official_source_url": "https://www.mofa.go.jp/mofaj/files/100482215.pdf",
              "date_checked": "2026-11-26",
              "effective_date": "2026-07-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            },
            {
              "currency": "JPY",
              "amount": 4400,
              "applicant_category": "minor_under_18",
              "application_channel": "online",
              "validity_period": "5_years",
              "applicable_conditions": "Minors under 18 applying online via Mynaportal with statutory guardian signature.",
              "official_source_url": "https://www.mofa.go.jp/mofaj/files/100482215.pdf",
              "date_checked": "2026-11-26",
              "effective_date": "2026-07-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            },
            {
              "currency": "JPY",
              "amount": 4800,
              "applicant_category": "minor_under_18",
              "application_channel": "counter",
              "validity_period": "5_years",
              "applicable_conditions": "Minors under 18 applying in person at prefectural passport counter with statutory guardian signature.",
              "official_source_url": "https://www.mofa.go.jp/mofaj/files/100482215.pdf",
              "date_checked": "2026-11-26",
              "effective_date": "2026-07-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            }
          ]
        },
        "processing_times": {
          "domestic_standard": "6 to 8 business days (excluding weekends and public holidays)",
          "consular_overseas": "1 to 2 weeks depending on diplomatic mission"
        },
        "sources": [
          {
            "url": "https://www.mofa.go.jp/mofaj/toko/passport/page22_003986.html",
            "publisher": "Ministry of Foreign Affairs of Japan (MOFA)",
            "page_title": "Passport Fee Revision Guidance (Domestic Online & Counter)",
            "checked_at": "2026-10-19"
          },
          {
            "url": "https://www.mofa.go.jp/mofaj/ca/pss/pagew_000001_02493.html",
            "publisher": "Ministry of Foreign Affairs of Japan (MOFA)",
            "page_title": "Notice Regarding Passport Issuance Fees (Post-July 2026)",
            "checked_at": "2026-10-19"
          },
          {
            "url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "publisher": "Ministry of Foreign Affairs (Domestic Consular Services)",
            "page_title": "Passport Issuance and Renewal Guidance",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Available when remaining validity is less than 1 year, visa pages are exhausted, or the booklet is physically damaged.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "If no change has occurred in name or Honseki prefecture, Koseki Tohon submission is waived; simply surrender the current valid passport.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit renewal application in person at prefectural office or online via Mynaportal app (requires My Number Card).",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          },
          {
            "step": "Physically surrender current passport booklet at pickup for cancellation (hole-punching).",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          }
        ],
        "documents": [
          {
            "document_name": "Current Valid Japanese Passport",
            "requiredness": "required",
            "conditions": "Must be surrendered for physical cancellation upon receipt of new passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original booklet",
            "translation_or_legalisation": "Original Japanese passport",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "publisher": "Ministry of Foreign Affairs of Japan",
            "page_title": "Passport Renewal Procedures",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicants under 18 require the legal representative signature (法定代理人署名) of parent with parental authority (親権者).",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Parent or guardian signs Section 2 of application form; submit Koseki Tohon verifying parentage.",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html"
          }
        ],
        "documents": [
          {
            "document_name": "Koseki Tohon proving parental relationship",
            "requiredness": "required",
            "conditions": "Issued within 6 months.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Japanese municipal civil record",
            "source_url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
            "publisher": "Ministry of Foreign Affairs of Japan",
            "page_title": "Minors Passport Guidelines",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.mofa.go.jp/mofaj/toko/passport/page22_003986.html",
        "publisher": "Ministry of Foreign Affairs of Japan (MOFA)",
        "page_title": "Passport Fee Revision Guidance (Domestic Online & Counter)",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/ca/pss/pagew_000001_02493.html",
        "publisher": "Ministry of Foreign Affairs of Japan (MOFA)",
        "page_title": "Notice Regarding Passport Issuance Fees (Post-July 2026)",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.mofa.go.jp/mofaj/toko/passport/index.html",
        "publisher": "Ministry of Foreign Affairs (Domestic Consular Services)",
        "page_title": "Passport Issuance and Renewal Guidance",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "mofa.go.jp"
    ],
    "fee_review_notes": [
      "Fees effective 2026-07-01 per the MOFA fee notice. The official table splits only at age 18; the under-12 split shown in the age bands is not confirmed."
    ]
  },
  "MX": {
    "country_code": "MX",
    "country_name": "Mexico",
    "authority_name": "Secretaría de Relaciones Exteriores (SRE - Ministry of Foreign Affairs)",
    "official_portal_url": "https://www.gob.mx/pasaporte",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (SRE Delegations & Liaison Offices in Mexico)",
        "application_channel": "domestic",
        "source_url": "https://citas.sre.gob.mx/"
      },
      {
        "name": "Consular Network (Mexican Embassies & Consulates via MiConsulado)",
        "application_channel": "consular",
        "source_url": "https://miconsulado.sre.gob.mx/"
      }
    ],
    "age_bands": [
      {
        "label": "Infant (under 3)",
        "min_age": 0,
        "max_age": 2,
        "age_basis_source": "https://www.gob.mx/pasaporte"
      },
      {
        "label": "Minor (3 to 17)",
        "min_age": 3,
        "max_age": 17,
        "age_basis_source": "https://www.gob.mx/pasaporte"
      },
      {
        "label": "Adult (18 and above)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.gob.mx/pasaporte"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must prove Mexican nationality by birth or naturalization under Mexican law.",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "One-year passport validity is issued exclusively to children under three years of age to accommodate rapid biometric changes. It is not an emergency appointment qualification.",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Applicants aged 3 to 17 may receive 3-year or 6-year passports. Adults aged 18+ may select 3-year, 6-year, or 10-year validity.",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "For acute emergencies abroad (loss, theft, destruction, or urgent unplanned travel), an Emergency Type E passport with limited validity may be requested subject to consular assessment and supporting documentation.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Schedule mandatory appointment online via citas.sre.gob.mx or official WhatsApp service.",
            "source_url": "https://citas.sre.gob.mx/"
          },
          {
            "step": "Pay passport fee at an authorized bank branch using official SRE payment slip (pago de derechos).",
            "source_url": "https://www.gob.mx/pasaporte"
          },
          {
            "step": "Attend appointment at SRE office with certified Birth Certificate, official photo ID, and payment proof.",
            "source_url": "https://www.gob.mx/pasaporte"
          },
          {
            "step": "Undergo live biometrics capture (photograph, fingerprints, iris scan) and receive passport the same day or within designated window.",
            "source_url": "https://www.gob.mx/pasaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Certified Copy of Mexican Birth Certificate (Copia certificada del acta de nacimiento)",
            "requiredness": "required",
            "conditions": "Issued by Mexican Civil Registry (Registro Civil) or digital certified copy printed on plain paper via gob.mx/actanacimiento. Must be verifiable in national civil registry database.",
            "accepted_alternatives": [
              "Certified Birth Certificate from Registro Civil",
              "Certificate of Mexican Nationality",
              "Letter of Naturalization"
            ],
            "original_or_copy": "Original certified copy",
            "translation_or_legalisation": "Mexican statutory record",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Official Photo Identity (Identificación Oficial)",
            "requiredness": "required",
            "conditions": "Must be valid and unexpired.",
            "accepted_alternatives": [
              "INE / IFE Voter Card (Credencial para votar)",
              "Professional License (Cédula Profesional)",
              "National Military Service Card (Cartilla Militar liberada)",
              "INAPAM Senior Citizen Card"
            ],
            "original_or_copy": "Original + 1 photocopy",
            "translation_or_legalisation": "Mexican statutory identity card",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Bank Proof of Payment (Comprobante de pago de derechos)",
            "requiredness": "required",
            "conditions": "Original bank receipt with cashier stamp and digital transaction code.",
            "accepted_alternatives": [],
            "original_or_copy": "Original bank receipt",
            "translation_or_legalisation": "Mexican banking voucher",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "notes": "Photographs are captured live at the SRE Delegation at no additional cost. No physical photos required unless specific medical/consular exception applies."
        },
        "fees": {
          "currency": "MXN",
          "fiscal_year": 2026,
          "statutory_source": "Ley Federal de Derechos 2026 / Secretaría de Relaciones Exteriores (SRE)",
          "standard_domestic_mxn": {
            "validity_1_year": 920,
            "validity_3_year": 1795,
            "validity_6_year": 2440,
            "validity_10_year": 4280
          },
          "discounted_domestic_mxn": {
            "validity_1_year": 460,
            "validity_3_year": 900,
            "validity_6_year": 1220,
            "validity_10_year": 2140
          },
          "eligibility_conditions": {
            "validity_1_year": "The 1-year passport is issued exclusively to children under three years of age due to rapid developmental and biometric changes. It is not an emergency appointment document.",
            "discount_50_percent": "Subject to documented eligibility for adults aged 60+, persons with certified disabilities, and agricultural workers under the Mexico-Canada SAWP programme.",
            "agricultural_worker_restriction": "Temporary agricultural workers under the Mexico-Canada SAWP programme are NOT eligible for the discount on the 10-year passport (validity restricted to 3 or 6 years).",
            "emergency_appointments": "Emergency non-scheduled appointments at Mexican consulates abroad (citas de emergencia) for standard biometric passports are subject to consular approval based on documented humanitarian, medical, academic, or employment urgency. Under Article 20 of the Ley Federal de Derechos, emergency consular processing incurs a statutory rounded surcharge (30%), added to the standard fee for the applicant eligible validity (1, 3, 6, or 10 years). Separately, in verified circumstances of loss, theft, destruction, acute unscheduled travel, or technical downtime where a standard biometric passport cannot be produced in time, an Emergency Type E Passport (Pasaporte de Emergencia Tipo E) with limited validity (up to 1 year) may be issued upon consular assessment under embassy-specific protocols (e.g. SRE Embamex Polonia). An emergency appointment for a standard passport does not automatically restrict or qualify an applicant for a 1-year document."
          },
          "consular_overseas_usd": {
            "currency": "USD",
            "statutory_source": "Ley Federal de Derechos 2026 / SRE Secciones Consulares (Art. 20)",
            "standard": {
              "validity_1_year": 44,
              "validity_3_year": 101,
              "validity_6_year": 137,
              "validity_10_year": 209
            },
            "emergency_surcharge_schedule": {
              "validity_1_year": {
                "base_amount": 44,
                "emergency_surcharge": 13,
                "total_payable": 57
              },
              "validity_3_year": {
                "base_amount": 101,
                "emergency_surcharge": 30,
                "total_payable": 131
              },
              "validity_6_year": {
                "base_amount": 137,
                "emergency_surcharge": 41,
                "total_payable": 178
              },
              "validity_10_year": {
                "base_amount": 209,
                "emergency_surcharge": 63,
                "total_payable": 272
              }
            },
            "discounted_50_percent": {
              "validity_1_year": 22,
              "validity_3_year": 50.5,
              "validity_6_year": 68.5,
              "validity_10_year": 104.5
            },
            "discounted_emergency_schedule": {
              "validity_1_year": {
                "base_amount": 22,
                "emergency_surcharge": 6.5,
                "total_payable": 28.5
              },
              "validity_3_year": {
                "base_amount": 50.5,
                "emergency_surcharge": 15,
                "total_payable": 65.5
              },
              "validity_6_year": {
                "base_amount": 68.5,
                "emergency_surcharge": 20.5,
                "total_payable": 89
              },
              "validity_10_year": {
                "base_amount": 104.5,
                "emergency_surcharge": 31.5,
                "total_payable": 136
              }
            }
          },
          "confirmation_required": false,
          "fee_records": [
            {
              "currency": "MXN",
              "base_amount": 920,
              "emergency_surcharge": 0,
              "total_payable": 920,
              "applicant_category": "children_under_3_only",
              "application_channel": "domestic",
              "validity_period": "1_year",
              "discount_eligibility": "Standard rate for children under 3; 50% discount applies if certified disabled.",
              "applicable_conditions": "Issued exclusively to children under 3 years old under normal validity schedule.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 920
            },
            {
              "currency": "MXN",
              "base_amount": 1795,
              "emergency_surcharge": 0,
              "total_payable": 1795,
              "applicant_category": "general",
              "application_channel": "domestic",
              "validity_period": "3_years",
              "discount_eligibility": "50% discount available for seniors 60+, certified disabled, and Canada SAWP workers.",
              "applicable_conditions": "Standard domestic issuance for applicants aged 3 and older.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 1795
            },
            {
              "currency": "MXN",
              "base_amount": 2440,
              "emergency_surcharge": 0,
              "total_payable": 2440,
              "applicant_category": "general",
              "application_channel": "domestic",
              "validity_period": "6_years",
              "discount_eligibility": "50% discount available for seniors 60+, certified disabled, and Canada SAWP workers.",
              "applicable_conditions": "Standard domestic issuance for applicants aged 3 and older.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 2440
            },
            {
              "currency": "MXN",
              "base_amount": 4280,
              "emergency_surcharge": 0,
              "total_payable": 4280,
              "applicant_category": "adult_18_and_over",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "50% discount available for seniors 60+ and certified disabled (SAWP agricultural workers excluded).",
              "applicable_conditions": "Available exclusively to adult applicants aged 18 and older.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 4280
            },
            {
              "currency": "MXN",
              "base_amount": 460,
              "emergency_surcharge": 0,
              "total_payable": 460,
              "applicant_category": "discount_eligible_children_under_3",
              "application_channel": "domestic",
              "validity_period": "1_year",
              "discount_eligibility": "Certified disabled children under 3 years old.",
              "applicable_conditions": "Requires official disability certificate issued by competent Mexican public health authority.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 460
            },
            {
              "currency": "MXN",
              "base_amount": 900,
              "emergency_surcharge": 0,
              "total_payable": 900,
              "applicant_category": "discount_eligible",
              "application_channel": "domestic",
              "validity_period": "3_years",
              "discount_eligibility": "Seniors 60+, certified disabled, and Mexico-Canada SAWP agricultural workers.",
              "applicable_conditions": "Proof of age (INAPAM / Birth Cert), disability credential, or official SAWP employer constancy required.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 900
            },
            {
              "currency": "MXN",
              "base_amount": 1220,
              "emergency_surcharge": 0,
              "total_payable": 1220,
              "applicant_category": "discount_eligible",
              "application_channel": "domestic",
              "validity_period": "6_years",
              "discount_eligibility": "Seniors 60+, certified disabled, and Mexico-Canada SAWP agricultural workers.",
              "applicable_conditions": "Proof of age (INAPAM / Birth Cert), disability credential, or official SAWP employer constancy required.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 1220
            },
            {
              "currency": "MXN",
              "base_amount": 2140,
              "emergency_surcharge": 0,
              "total_payable": 2140,
              "applicant_category": "discount_eligible",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "Seniors 60+ and certified disabled only. SAWP agricultural workers are NOT eligible for 10-year discount.",
              "applicable_conditions": "Proof of age (INAPAM) or certified disability credential required.",
              "official_source_url": "https://www.gob.mx/pasaporte",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 2140
            },
            {
              "currency": "USD",
              "base_amount": 44,
              "emergency_surcharge": 0,
              "total_payable": 44,
              "applicant_category": "children_under_3_only",
              "application_channel": "consular_overseas",
              "validity_period": "1_year",
              "discount_eligibility": "50% discount applies if child is certified disabled (payable: $22 USD).",
              "applicable_conditions": "Consular issuance abroad exclusively for children under 3.",
              "official_source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 44
            },
            {
              "currency": "USD",
              "base_amount": 101,
              "emergency_surcharge": 0,
              "total_payable": 101,
              "applicant_category": "general",
              "application_channel": "consular_overseas",
              "validity_period": "3_years",
              "discount_eligibility": "50% discount applies for seniors 60+ and certified disabled (payable: $50.50 USD).",
              "applicable_conditions": "Standard scheduled consular appointment abroad.",
              "official_source_url": "https://consulmex.sre.gob.mx/filadelfia/index.php/consulado/tarifas24",
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "verified",
              "amount": 101
            },
            {
              "currency": "USD",
              "base_amount": 137,
              "emergency_surcharge": 0,
              "total_payable": 137,
              "applicant_category": "general",
              "application_channel": "consular_overseas",
              "validity_period": "6_years",
              "discount_eligibility": "50% discount applies for seniors 60+ and certified disabled (payable: $68.50 USD).",
              "applicable_conditions": "Standard scheduled consular appointment abroad.",
              "official_source_url": "https://consulmex.sre.gob.mx/filadelfia/index.php/consulado/tarifas24",
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "verified",
              "amount": 137
            },
            {
              "currency": "USD",
              "base_amount": 209,
              "emergency_surcharge": 0,
              "total_payable": 209,
              "applicant_category": "adult_18_and_over",
              "application_channel": "consular_overseas",
              "validity_period": "10_years",
              "discount_eligibility": "50% discount applies for seniors 60+ and certified disabled (payable: $104.50 USD).",
              "applicable_conditions": "Standard scheduled consular appointment abroad for adults 18+.",
              "official_source_url": "https://consulmex.sre.gob.mx/filadelfia/index.php/consulado/tarifas24",
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "verified",
              "amount": 209
            },
            {
              "currency": "USD",
              "base_amount": 44,
              "emergency_surcharge": 13,
              "total_payable": 57,
              "applicant_category": "children_under_3_only",
              "application_channel": "consular_emergency",
              "validity_period": "1_year",
              "discount_eligibility": "Discounted emergency payable: $28.50 USD ($22 base + $6.50 surcharge).",
              "applicable_conditions": "Approved emergency appointment outside scheduled slots; issued only to children under 3 years old.",
              "official_source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 57
            },
            {
              "currency": "USD",
              "base_amount": 101,
              "emergency_surcharge": 30,
              "total_payable": 131,
              "applicant_category": "general",
              "application_channel": "consular_emergency",
              "validity_period": "3_years",
              "discount_eligibility": "Discounted emergency payable: $65.50 USD ($50.50 base + $15 surcharge).",
              "applicable_conditions": "Approved emergency appointment outside scheduled slots for proven emergency.",
              "official_source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 131
            },
            {
              "currency": "USD",
              "base_amount": 137,
              "emergency_surcharge": 41,
              "total_payable": 178,
              "applicant_category": "general",
              "application_channel": "consular_emergency",
              "validity_period": "6_years",
              "discount_eligibility": "Discounted emergency payable: $89.00 USD ($68.50 base + $20.50 surcharge).",
              "applicable_conditions": "Approved emergency appointment outside scheduled slots for proven emergency.",
              "official_source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 178
            },
            {
              "currency": "USD",
              "base_amount": 209,
              "emergency_surcharge": 63,
              "total_payable": 272,
              "applicant_category": "adult_18_and_over",
              "application_channel": "consular_emergency",
              "validity_period": "10_years",
              "discount_eligibility": "Discounted emergency payable: $136.00 USD ($104.50 base + $31.50 surcharge).",
              "applicable_conditions": "Approved emergency appointment outside scheduled slots for adults 18+ with proven emergency.",
              "official_source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
              "verification_date": null,
              "date_checked": "2026-11-26",
              "effective_date": null,
              "verification_status": "unverified",
              "amount": 272
            }
          ]
        },
        "processing_times": {
          "domestic_same_day": "2 to 4 hours post-appointment at major SRE delegations",
          "consular_overseas": "1 to 3 weeks depending on consular location"
        },
        "sources": [
          {
            "url": "https://www.gob.mx/pasaporte",
            "publisher": "Secretaría de Relaciones Exteriores (SRE)",
            "page_title": "Trámite de Pasaporte Mexicano - Costos 2026",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          },
          {
            "url": "https://www.gob.mx/sre/acciones-y-programas/costo-del-pasaporte",
            "publisher": "Secretaría de Relaciones Exteriores (SRE)",
            "page_title": "Costos del Pasaporte Mexicano 2026",
            "checked_at": "2026-10-19"
          },
          {
            "url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
            "publisher": "Secretaría de Relaciones Exteriores (SRE) - Embamex / Secciones Consulares",
            "page_title": "Derechos Consulares y Tarifas con Recargo de Emergencia (Art. 20 LFD)",
            "checked_at": "2026-10-19"
          },
          {
            "url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "publisher": "Secretaría de Relaciones Exteriores (SRE) - Embajada de México en Polonia",
            "page_title": "Pasaportes Ordinarios y de Emergencia Tipo E",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Present previous Mexican passport booklet. If issued prior to 1995 or mutilated, birth certificate must be represented.",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Schedule appointment on SRE portal, pay rights at bank, and present existing passport booklet at delegation.",
            "source_url": "https://www.gob.mx/pasaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Mexican Passport Booklet",
            "requiredness": "required",
            "conditions": "Must be physically presented for cancellation.",
            "accepted_alternatives": [],
            "original_or_copy": "Original passport booklet + photocopy of data page",
            "translation_or_legalisation": "Mexican travel document",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.gob.mx/pasaporte",
            "publisher": "Secretaría de Relaciones Exteriores",
            "page_title": "Renovación de Pasaporte",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Both parents or legal guardians must appear in person and execute Form OP-7 (Permiso para la expedición de pasaporte a personas menores de edad).",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Both parents present valid official IDs, child's birth certificate, and sign Form OP-7 in front of SRE consular officer.",
            "source_url": "https://www.gob.mx/pasaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Form OP-7 Parental Consent & Parents' Photo IDs",
            "requiredness": "required",
            "conditions": "If one parent resides in another state or abroad, Form OP-7/II must be executed at another SRE delegation or consulate prior to the appointment.",
            "accepted_alternatives": [
              "Certified judicial sentence granting sole parental rights (pérdida de la patria potestad)",
              "Certified death certificate of deceased parent"
            ],
            "original_or_copy": "Original documents",
            "translation_or_legalisation": "Mexican civil/judicial record",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.gob.mx/pasaporte",
            "publisher": "Secretaría de Relaciones Exteriores",
            "page_title": "Pasaporte para Menores de Edad",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Mexican citizens whose passport has been lost, stolen, or destroyed must report the loss to local authorities and may apply for replacement at an SRE delegation (domestically) or Mexican embassy/consulate abroad.",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "For urgent travel abroad following loss, theft, or destruction, an Emergency Type E Passport (Pasaporte de Emergencia Tipo E) with limited validity may be requested subject to consular assessment and documentary proof of emergency.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "File an official police report (acta de robo o extravío) with the local police or civil authority immediately upon discovering the loss.",
            "source_url": "https://www.gob.mx/pasaporte"
          },
          {
            "step": "Schedule an appointment at an SRE delegation (in Mexico) or Mexican embassy/consulate abroad. For acute overseas travel emergencies, contact the consular section via emergency consular email.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes"
          },
          {
            "step": "Present the police report, proof of Mexican nationality, government-issued photo ID, and evidence of emergency travel if requesting emergency Type E issuance.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes"
          }
        ],
        "documents": [
          {
            "document_name": "Official Police Report of Loss or Theft (Acta de Robo o Extravío)",
            "requiredness": "required",
            "conditions": "Report must be lodged with local police or civil authority specifying passport details and circumstances of loss.",
            "accepted_alternatives": [],
            "original_or_copy": "Original stamped police report",
            "translation_or_legalisation": "Translation if issued in local non-Spanish/English language",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Proof of Mexican Nationality",
            "requiredness": "required",
            "conditions": "Certified copy of Mexican birth certificate, naturalization letter, or prior passport record.",
            "accepted_alternatives": [
              "Copia certificada de acta de nacimiento",
              "Carta de naturalización"
            ],
            "original_or_copy": "Original or certified copy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Official Photo Identification",
            "requiredness": "required",
            "conditions": "Valid official credential (INE voting card, professional license, military card, or foreign ID).",
            "accepted_alternatives": [
              "INE / IFE",
              "Cédula Profesional",
              "Cartilla Militar",
              "Matrícula Consular"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gob.mx/pasaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.gob.mx/pasaporte",
            "publisher": "Secretaría de Relaciones Exteriores (SRE)",
            "page_title": "Reposición de Pasaporte por Robo o Extravío",
            "checked_at": "2026-10-19"
          },
          {
            "url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "publisher": "Secretaría de Relaciones Exteriores (SRE) - Embajada de México en Polonia",
            "page_title": "Pasaporte de Emergencia Tipo E y Reposición por Robo o Extravío",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "emergency_passport": {
        "availability_status": "limited",
        "eligibility": [
          {
            "rule": "Issued abroad at Mexican embassies and consulates exclusively for proven force majeure emergencies: urgent unscheduled travel, medical emergency, legal/employment necessity, or following loss, theft, or destruction of an existing passport when the standard biometric booklet cannot be delivered in time.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Emergency Type E passports carry limited statutory validity (typically up to 1 year) and are produced locally at authorized consular posts. Operational issuance capability and procedures vary by consular post.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Contact your accredited Mexican consular section via emergency channel (email/phone) with documentary evidence justifying urgency (flight tickets, medical certificate, employer letter, or police report).",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes"
          },
          {
            "step": "Obtain consular authorization and attend an emergency consular appointment with proof of Mexican nationality and official photo ID.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes"
          },
          {
            "step": "Pay applicable consular rights under Article 20 of the Ley Federal de Derechos.",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025"
          }
        ],
        "documents": [
          {
            "document_name": "Documentary Proof of Emergency / Travel Urgency",
            "requiredness": "required",
            "conditions": "Confirmed travel itinerary, medical report, hospital admission letter, or proof of acute humanitarian/legal necessity.",
            "accepted_alternatives": [
              "Confirmed flight itinerary",
              "Medical emergency certificate",
              "Court appearance subpoena"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Spanish or English",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Proof of Mexican Nationality and Identity",
            "requiredness": "required",
            "conditions": "Birth certificate, prior passport copy, or consular matricula with government photo ID.",
            "accepted_alternatives": [],
            "original_or_copy": "Original or certified copy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
            "publisher": "Secretaría de Relaciones Exteriores (SRE) - Embajada de México en Polonia",
            "page_title": "Pasaportes de Emergencia Tipo E",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.gob.mx/pasaporte",
        "publisher": "Secretaría de Relaciones Exteriores (SRE)",
        "page_title": "Trámite de Pasaporte Mexicano - Costos 2026",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.gob.mx/sre/acciones-y-programas/costo-del-pasaporte",
        "publisher": "Secretaría de Relaciones Exteriores (SRE)",
        "page_title": "Costos del Pasaporte Mexicano 2026",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://embamex.sre.gob.mx/polonia/index.php/es/seccion-consular/20-seccion-consular/366-ley-federal-de-derechos-2025-oplaty-konsularne-2025",
        "publisher": "Secretaría de Relaciones Exteriores (SRE) - Embamex / Secciones Consulares",
        "page_title": "Derechos Consulares y Tarifas con Recargo de Emergencia (Art. 20 LFD)",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://embamex.sre.gob.mx/polonia/index.php/es/consular-menu/pasaportes",
        "publisher": "Secretaría de Relaciones Exteriores (SRE) - Embajada de México en Polonia",
        "page_title": "Pasaportes Ordinarios y de Emergencia Tipo E",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "gob.mx",
      "sre.gob.mx"
    ],
    "fee_review_notes": [
      "Consular fees (USD) come from a 2026 Mexican consulate tariff. The 1-year fee differs between consulates, emergency totals are +30% estimates, and domestic MXN fees could not be confirmed."
    ]
  },
  "BR": {
    "country_code": "BR",
    "country_name": "Brazil",
    "authority_name": "Polícia Federal (DPF) · Ministério da Justiça e Segurança Pública",
    "official_portal_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (Polícia Federal Passport Issuing Posts - PEP)",
        "application_channel": "domestic",
        "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
      },
      {
        "name": "Consular Services (Consulates-General of Brazil via e-consular)",
        "application_channel": "consular",
        "source_url": "https://www.gov.br/mre/pt-br"
      }
    ],
    "age_bands": [
      {
        "label": "Infant (0 to 1 year)",
        "min_age": 0,
        "max_age": 1,
        "age_basis_source": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
      },
      {
        "label": "Child (2 to 4 years)",
        "min_age": 2,
        "max_age": 4,
        "age_basis_source": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
      },
      {
        "label": "Minor (5 to 17)",
        "min_age": 5,
        "max_age": 17,
        "age_basis_source": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
      },
      {
        "label": "Adult (18 and above)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a Brazilian citizen by birth or naturalization.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Must be in regular standing with the Electoral Court (Justiça Eleitoral) and Military Service (for males 18-45).",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Fill out electronic application form on gov.br Polícia Federal passport portal.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          },
          {
            "step": "Generate GRU (Guia de Recolhimento da União) payment slip and pay fee via banking network or PIX.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          },
          {
            "step": "Book in-person appointment at nearest Polícia Federal station (Posto de Emissão de Passaportes).",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          },
          {
            "step": "Attend appointment with original identity document, CPF, civil certificate, and have biometrics/photo captured live.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          },
          {
            "step": "Collect passport in person within 90 days (uncollected passports are canceled and destroyed).",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Official Brazilian Identity Document (Documento de Identidade)",
            "requiredness": "required",
            "conditions": "Must be valid and unexpired. Digital identity documents (e-Título with photo, CNH Digital, RG Digital) are accepted via official government apps.",
            "accepted_alternatives": [
              "RG (Carteira de Identidade)",
              "CNH (Carteira Nacional de Habilitação)",
              "Carteira de Trabalho e Previdência Social (CTPS)",
              "Passaporte brasileiro anterior"
            ],
            "original_or_copy": "Original document",
            "translation_or_legalisation": "Brazilian official statutory ID",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "CPF (Cadastro de Pessoas Físicas)",
            "requiredness": "required",
            "conditions": "Must be registered and in regular standing with Receita Federal. If CPF number is printed on RG or CNH, separate card is not required.",
            "accepted_alternatives": [
              "CPF card or digital certificate",
              "RG/CNH containing CPF number"
            ],
            "original_or_copy": "Original or verified number",
            "translation_or_legalisation": "Federal revenue record",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Proof of Civil Status (Certidão de Nascimento ou Casamento)",
            "requiredness": "conditional",
            "conditions": "Mandatory if the applicant changed their name due to marriage, divorce, or court decision, or if identity document does not state place of birth.",
            "accepted_alternatives": [
              "Certidão de Nascimento (Birth Certificate)",
              "Certidão de Casamento com averbação (Marriage Certificate with divorce note)"
            ],
            "original_or_copy": "Original certified copy",
            "translation_or_legalisation": "Cartório civil registry document",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "exception_for_infants": "Children under 3 years old may be required to bring 1 physical 5x7 cm colour photograph on plain white background if unable to hold pose for live capture."
        },
        "fees": {
          "currency": "BRL",
          "standard_fee": 257.25,
          "urgent_emergency_surcharge": 77.17,
          "total_urgent_fee": 334.42,
          "unpresented_previous_passport_penalty": 514.5,
          "fee_records": [
            {
              "currency": "BRL",
              "amount": 257.25,
              "base_amount": 257.25,
              "emergency_surcharge": 0,
              "total_payable": 257.25,
              "applicant_category": "standard_issuance",
              "application_channel": "domestic_policia_federal",
              "validity_period": "by_age_1_to_10_years",
              "discount_eligibility": "Standard passport issuance fee via GRU boleto / PagTesouro.",
              "applicable_conditions": "Brazilian citizens. Polícia Federal regulation.",
              "official_source_url": "https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "BRL",
              "amount": 334.42,
              "base_amount": 257.25,
              "emergency_surcharge": 77.17,
              "total_payable": 334.42,
              "applicant_category": "urgent_emergency_issuance",
              "application_channel": "domestic_policia_federal",
              "validity_period": "by_age_1_to_10_years",
              "discount_eligibility": "Urgent/emergency passport total fee (R$ 257.25 base + R$ 77.17 urgent surcharge).",
              "applicable_conditions": "Emergency travel requirements documented at Polícia Federal.",
              "official_source_url": "https://www.gov.br/pt-br/servicos/obter-passaporte-comum-para-brasileiro",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "standard_business_days": "6 to 10 business days after in-person appointment",
          "urgent_hours": "24 business hours for proven humanitarian/work emergencies"
        },
        "sources": [
          {
            "url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "publisher": "Polícia Federal do Brasil",
            "page_title": "Obter Passaporte Ordinário",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Brazil issues a new passport rather than renewing. Previous valid passport must be physically presented for cancellation.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "If previous valid passport is NOT presented without an official Police Report of theft (Boletim de Ocorrência), the issuance fee is doubled to R$ 514.50.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit online form on gov.br, pay standard fee, and present current passport at PEP appointment.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Brazilian Passport",
            "requiredness": "required",
            "conditions": "Must be surrendered for cancellation. If lost/stolen, Boletim de Ocorrência must be presented.",
            "accepted_alternatives": [
              "Boletim de Ocorrência (BO) from Civil Police"
            ],
            "original_or_copy": "Original booklet or BO",
            "translation_or_legalisation": "Brazilian official document",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "publisher": "Polícia Federal",
            "page_title": "Renovação e Substituição de Passaporte",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Both parents must provide authorization under CNJ Resolution 131. Minor must appear in person accompanied by parents.",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Complete Form de Autorização de Emissão de Passaporte para Menor with travel permission option (Type 1, 2, or 3).",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Certidão de Nascimento and Parental Authorization Form",
            "requiredness": "required",
            "conditions": "If one parent cannot appear, signature on authorization must be notarized by public notary (reconhecimento de firma por autenticidade) or public power of attorney.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Cartório civil document",
            "source_url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
            "publisher": "Polícia Federal",
            "page_title": "Passaporte para Menores",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.gov.br/pf/pt-br/assuntos/passaporte",
        "publisher": "Polícia Federal do Brasil",
        "page_title": "Passaporte Brasileiro",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "gov.br"
    ],
    "fee_review_notes": [
      "Validity depends on age: 1 to 5 years for minors under 18 (by age band), 10 years for over 18."
    ]
  },
  "ZA": {
    "country_code": "ZA",
    "country_name": "South Africa",
    "authority_name": "Department of Home Affairs (DHA · iSebe leMicimbi yezeKhaya)",
    "official_portal_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (DHA Regional Offices & Partnered Bank Branches via eHomeAffairs)",
        "application_channel": "domestic",
        "source_url": "https://ehome.dha.gov.za/echannel"
      },
      {
        "name": "Consular Services (South African High Commissions & Embassies abroad)",
        "application_channel": "consular",
        "source_url": "https://www.dirco.gov.za/"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 16)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.dha.gov.za/index.php/civic-services/travel-documents"
      },
      {
        "label": "Adult (16 and above)",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://www.dha.gov.za/index.php/civic-services/travel-documents"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a South African citizen by birth, descent, or naturalization and possess a 13-digit National ID number.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit application online via eHomeAffairs portal (ehome.dha.gov.za/echannel) or complete Form DHA-73.",
            "source_url": "https://ehome.dha.gov.za/echannel"
          },
          {
            "step": "Pay fee online via internet banking EFT or at designated DHA cashiers.",
            "source_url": "https://ehome.dha.gov.za/echannel"
          },
          {
            "step": "Book appointment at a live-capture DHA office or participating bank branch (Standard Bank, FNB, Nedbank, Absa).",
            "source_url": "https://ehome.dha.gov.za/echannel"
          },
          {
            "step": "Attend appointment for live biometric photograph, digital fingerprints, and signature capture.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents"
          },
          {
            "step": "Receive SMS notification and collect passport in person with your Smart ID Card.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents"
          }
        ],
        "documents": [
          {
            "document_name": "South African Smart ID Card or Green Barcoded ID Book",
            "requiredness": "required",
            "conditions": "Must be a valid 13-digit identity document. If aged 16+ and applying for ID simultaneously, birth certificate is required.",
            "accepted_alternatives": [
              "Smart ID Card",
              "Green barcoded Identity Document"
            ],
            "original_or_copy": "Original document",
            "translation_or_legalisation": "South African statutory identity document",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Form DHA-73 (Application for Passport)",
            "requiredness": "required",
            "conditions": "Completed in black ink if applying in person, or submitted electronically via eHomeAffairs.",
            "accepted_alternatives": [
              "eHomeAffairs digital application confirmation"
            ],
            "original_or_copy": "Original signed form",
            "translation_or_legalisation": "Official DHA statutory form",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "notes": "Captured live digitally at all modern DHA offices and bank branches. Physical photographs (2 identical colour photos) are only required for manual submissions at foreign consular missions."
        },
        "fees": {
          "currency": "ZAR",
          "adult_tourist_32_pages": 600,
          "maxi_tourist_48_pages": 1200,
          "child_passport_under_16": 600,
          "fee_records": [
            {
              "currency": "ZAR",
              "amount": 600,
              "base_amount": 600,
              "emergency_surcharge": 0,
              "total_payable": 600,
              "applicant_category": "adult_tourist_32_pages",
              "application_channel": "domestic_dha_office",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult 32-page tourist passport fee.",
              "applicable_conditions": "South African citizens aged 16+. DHA regulation.",
              "official_source_url": "https://www.gov.za/news/media-statements/minister-aaron-motsoaledi-approves-new-fees-passports-and-travel-documents-09",
              "effective_date": "2022-11-01",
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "ZAR",
              "amount": 1200,
              "base_amount": 1200,
              "emergency_surcharge": 0,
              "total_payable": 1200,
              "applicant_category": "maxi_tourist_48_pages",
              "application_channel": "domestic_dha_office",
              "validity_period": "10_years",
              "discount_eligibility": "Maxi 48-page frequent traveller tourist passport fee.",
              "applicable_conditions": "South African citizens aged 16+ frequent travellers.",
              "official_source_url": "https://www.gov.za/news/media-statements/minister-aaron-motsoaledi-approves-new-fees-passports-and-travel-documents-09",
              "effective_date": "2022-11-01",
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "ZAR",
              "amount": 600,
              "base_amount": 600,
              "emergency_surcharge": 0,
              "total_payable": 600,
              "applicant_category": "child_under_16",
              "application_channel": "domestic_dha_office",
              "validity_period": "5_years",
              "discount_eligibility": "Standard child 32-page passport fee.",
              "applicable_conditions": "South African children under 16 years.",
              "official_source_url": "https://www.gov.za/news/media-statements/minister-aaron-motsoaledi-approves-new-fees-passports-and-travel-documents-09",
              "effective_date": "2022-11-01",
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "domestic_live_capture": "7 to 14 business days",
          "consular_overseas": "6 to 12 months (due to central printing in Pretoria and diplomatic pouch transport)"
        },
        "sources": [
          {
            "url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "publisher": "Department of Home Affairs, South Africa",
            "page_title": "Passports and Travel Documents",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Previous passport must be surrendered for physical cancellation upon receipt of new travel document.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Apply via eHomeAffairs or DHA office; surrender existing passport at collection.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents"
          }
        ],
        "documents": [
          {
            "document_name": "Current South African Passport Booklet",
            "requiredness": "required",
            "conditions": "Surrendered at collection for cancellation.",
            "accepted_alternatives": [],
            "original_or_copy": "Original booklet",
            "translation_or_legalisation": "Official travel document",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "publisher": "Department of Home Affairs",
            "page_title": "Passport Renewal",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Both parents must provide written consent on Section B of Form DHA-73. Child must possess an Unabridged Birth Certificate.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Both parents attend DHA office with child and present Unabridged Birth Certificate and parents' Smart ID cards.",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents"
          }
        ],
        "documents": [
          {
            "document_name": "Unabridged Birth Certificate (Birth Certificate with parentage)",
            "requiredness": "required",
            "conditions": "Must list details of both mother and father.",
            "accepted_alternatives": [],
            "original_or_copy": "Original certified certificate",
            "translation_or_legalisation": "DHA statutory birth record",
            "source_url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
            "publisher": "Department of Home Affairs",
            "page_title": "Child Passports",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.dha.gov.za/index.php/civic-services/travel-documents",
        "publisher": "Department of Home Affairs, South Africa",
        "page_title": "South African Travel Documents",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "dha.gov.za",
      "dirco.gov.za"
    ],
    "fee_review_notes": [
      "Fees shown are for applications inside South Africa. Applications abroad are R1,200 (32-page) and R2,400 (48-page) per the same notice. The lost-passport penalty is not confirmed."
    ]
  },
  "NG": {
    "country_code": "NG",
    "country_name": "Nigeria",
    "authority_name": "Nigeria Immigration Service (NIS) · Federal Ministry of Interior",
    "official_portal_url": "https://passport.immigration.gov.ng/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (NIS State Commands & Passport Front Offices)",
        "application_channel": "domestic",
        "source_url": "https://passport.immigration.gov.ng/"
      },
      {
        "name": "Consular Services (Nigerian Embassies & High Commissions overseas)",
        "application_channel": "consular",
        "source_url": "https://immigration.gov.ng/"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://passport.immigration.gov.ng/"
      },
      {
        "label": "Adult (18 and above)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://passport.immigration.gov.ng/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be a Nigerian citizen and possess a verified National Identification Number (NIN) issued by NIMC.",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Name, date of birth, and biological sex on application must match NIMC database records character-for-character.",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Log on to the NIS online portal (passport.immigration.gov.ng) and validate your NIN.",
            "source_url": "https://passport.immigration.gov.ng/"
          },
          {
            "step": "Fill application form, select processing command, and pay official fees online via approved payment gateway.",
            "source_url": "https://passport.immigration.gov.ng/"
          },
          {
            "step": "Print Application Form, Payment Receipt, and Acknowledgment Slip.",
            "source_url": "https://passport.immigration.gov.ng/"
          },
          {
            "step": "Obtain Guarantor's Form sworn before a Magistrate or High Court Judge.",
            "source_url": "https://passport.immigration.gov.ng/"
          },
          {
            "step": "Attend scheduled enrollment appointment at NIS office for live biometric capture (fingerprints, facial photograph).",
            "source_url": "https://passport.immigration.gov.ng/"
          }
        ],
        "documents": [
          {
            "document_name": "National Identification Number (NIN) Slip",
            "requiredness": "required",
            "conditions": "Data on NIN slip must exactly match passport application data.",
            "accepted_alternatives": [
              "NIMC National Identity Card / e-ID slip"
            ],
            "original_or_copy": "Original slip + photocopy",
            "translation_or_legalisation": "NIMC statutory record",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Certificate of State of Origin / Local Government Identification Letter",
            "requiredness": "required",
            "conditions": "Issued by applicant's Local Government Area (LGA) of origin or State Liaison Office.",
            "accepted_alternatives": [
              "LGA Identification Letter",
              "State of Origin Certificate"
            ],
            "original_or_copy": "Original certificate",
            "translation_or_legalisation": "Nigerian statutory local government certificate",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Birth Certificate or Age Declaration",
            "requiredness": "required",
            "conditions": "Issued by National Population Commission (NPC) for applicants born after 1992, or formal Age Declaration sworn at court.",
            "accepted_alternatives": [
              "National Population Commission (NPC) Birth Certificate",
              "High Court Statutory Declaration of Age"
            ],
            "original_or_copy": "Original document",
            "translation_or_legalisation": "Nigerian civil status document",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Guarantor's Form Sworn Before Court",
            "requiredness": "required",
            "conditions": "Signed by an adult Nigerian citizen guarantor with copy of guarantor's passport data page and National ID.",
            "accepted_alternatives": [],
            "original_or_copy": "Original sworn form",
            "translation_or_legalisation": "Judicial sworn statement",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "conditions": "Captured live at NIS enrollment center. Applicants must bring two passport photos (white background) for manual filing backing."
        },
        "fees": {
          "currency": "NGN",
          "effective_date": "2025-09-01",
          "statutory_authority": "Federal Ministry of Interior / Nigeria Immigration Service (NIS)",
          "statutory_notice": "Official fees updated pursuant to Federal Ministry of Interior directive effective 1 September 2025.",
          "booklet_32_pages_5_year": 100000,
          "booklet_64_pages_10_year": 200000,
          "diaspora_overseas_usd": {
            "currency": "USD",
            "booklet_32_pages_5_year": 150,
            "booklet_64_pages_10_year": 230
          },
          "payment_method": "Strictly online via passport.immigration.gov.ng official payment gateway; cash payments at passport control offices are strictly prohibited.",
          "nin_validation_mandate": "National Identification Number (NIN) must be validated before payment and enrollment booking for both domestic and diaspora applications.",
          "confirmation_required": false,
          "fee_records": [
            {
              "currency": "NGN",
              "amount": 100000,
              "applicant_category": "general",
              "application_channel": "domestic_online",
              "validity_period": "5_years",
              "applicable_conditions": "32-page booklet for domestic Nigerian citizens with verified NIN.",
              "official_source_url": "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
              "date_checked": "2026-11-26",
              "effective_date": "2025-09-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            },
            {
              "currency": "NGN",
              "amount": 200000,
              "applicant_category": "general",
              "application_channel": "domestic_online",
              "validity_period": "10_years",
              "applicable_conditions": "64-page booklet for domestic Nigerian citizens aged 18+ with verified NIN.",
              "official_source_url": "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
              "date_checked": "2026-11-26",
              "effective_date": "2025-09-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            },
            {
              "currency": "USD",
              "amount": 150,
              "applicant_category": "diaspora",
              "application_channel": "consular_overseas",
              "validity_period": "5_years",
              "applicable_conditions": "32-page booklet for Nigerian citizens residing abroad.",
              "official_source_url": "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
              "date_checked": "2026-11-26",
              "effective_date": "2025-09-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            },
            {
              "currency": "USD",
              "amount": 230,
              "applicant_category": "diaspora",
              "application_channel": "consular_overseas",
              "validity_period": "10_years",
              "applicable_conditions": "64-page booklet for Nigerian citizens residing abroad.",
              "official_source_url": "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
              "date_checked": "2026-11-26",
              "effective_date": "2025-09-01",
              "verification_status": "verified",
              "verification_date": "2026-11-26"
            }
          ]
        },
        "processing_times": {
          "standard_charter_renewal": "3 weeks post-enrolment",
          "standard_charter_fresh": "6 weeks post-enrolment"
        },
        "sources": [
          {
            "url": "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
            "publisher": "Nigeria Immigration Service (NIS)",
            "page_title": "NIS Announces Upward Review of Nigerian Standard Passport Fees",
            "checked_at": "2026-10-19"
          },
          {
            "url": "https://passport.immigration.gov.ng/",
            "publisher": "Nigeria Immigration Service (NIS)",
            "page_title": "Official Passport Application Portal",
            "checked_at": "2026-10-19",
            "homepage_claim_exception": true,
            "exception_rationale": "Official Nigeria Immigration Service portal for passport registration and statutory fee payment",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Present previous standard Nigerian passport booklet and verified NIN slip.",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Apply online on NIS portal for Reissue, pay fee, and present old booklet for physical cancellation at appointment.",
            "source_url": "https://passport.immigration.gov.ng/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Nigerian Passport Booklet",
            "requiredness": "required",
            "conditions": "Must be presented at enrollment.",
            "accepted_alternatives": [],
            "original_or_copy": "Original booklet + photocopy of data page",
            "translation_or_legalisation": "Nigerian travel document",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://passport.immigration.gov.ng/",
            "publisher": "Nigeria Immigration Service",
            "page_title": "Passport Renewal Guidelines",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Minors under 18 require Letter of Consent from both parents, plus child's NIN and NPC Birth Certificate.",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit online, present letter of consent signed by parents with copies of parents' passport data pages.",
            "source_url": "https://passport.immigration.gov.ng/"
          }
        ],
        "documents": [
          {
            "document_name": "Parental Consent Letter & Child's NPC Birth Certificate",
            "requiredness": "required",
            "conditions": "Signed by parents with ID photocopies.",
            "accepted_alternatives": [
              "Court custody order if single legal guardian"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Nigerian civil documents",
            "source_url": "https://passport.immigration.gov.ng/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://passport.immigration.gov.ng/",
            "publisher": "Nigeria Immigration Service",
            "page_title": "Minor Passport Requirements",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://immigration.gov.ng/nigeria-immigration-service-announces-upward-review-of-nigerian-standard-passport-fees/",
        "publisher": "Nigeria Immigration Service (NIS)",
        "page_title": "NIS Announces Upward Review of Nigerian Standard Passport Fees",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://passport.immigration.gov.ng/",
        "publisher": "Nigeria Immigration Service (NIS)",
        "page_title": "Official Passport Application Portal",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "immigration.gov.ng"
    ],
    "fee_review_notes": [
      "A 64-page, 5-year option also exists and is not listed here."
    ]
  },
  "IT": {
    "country_code": "IT",
    "country_name": "Italy",
    "authority_name": "Polizia di Stato (Questura) · Ministero dell'Interno & MAECI",
    "official_portal_url": "https://passaportonline.poliziadistato.it/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Domestic (Questura / Commissariato via Agenda Passaporto)",
        "application_channel": "domestic",
        "source_url": "https://passaportonline.poliziadistato.it/"
      },
      {
        "name": "Consular Services (Italian Consular Network via Prenot@Mi)",
        "application_channel": "consular",
        "source_url": "https://prenotami.esteri.it/"
      }
    ],
    "age_bands": [
      {
        "label": "Infant (0 to 3)",
        "min_age": 0,
        "max_age": 2,
        "age_basis_source": "https://www.poliziadistato.it/articolo/1087"
      },
      {
        "label": "Minor (3 to 17)",
        "min_age": 3,
        "max_age": 17,
        "age_basis_source": "https://www.poliziadistato.it/articolo/1087"
      },
      {
        "label": "Adult (18 and above)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.poliziadistato.it/articolo/1087"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Must be an Italian citizen under Legge 1185/1967.",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Under Decreto Legge 69/2023, adult applicants with minor children NO LONGER require the consent of the other parent for their own passport.",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Book appointment on Agenda Passaporto portal (passaportonline.poliziadistato.it) using SPID or CIE digital identity credentials.",
            "source_url": "https://passaportonline.poliziadistato.it/"
          },
          {
            "step": "Purchase official administrative tax stamp (Contrassegno telematico) of €73.50 at a tobacconist (rivendita di valori bollati / tabaccaio).",
            "source_url": "https://www.poliziadistato.it/articolo/1087"
          },
          {
            "step": "Pay €42.50 booklet fee via pre-printed postal bulletin (bollettino postale c/c 67428014 payable to Ministero dell'Economia e delle Finanze).",
            "source_url": "https://www.poliziadistato.it/articolo/1087"
          },
          {
            "step": "Attend appointment at Questura or Commissariato with 2 photos, payment receipts, identity card, and submit digital fingerprints.",
            "source_url": "https://www.poliziadistato.it/articolo/1087"
          },
          {
            "step": "Collect electronic biometric passport in person or via Poste Italiane home delivery service (€9.55).",
            "source_url": "https://www.poliziadistato.it/articolo/1087"
          }
        ],
        "documents": [
          {
            "document_name": "Valid Italian Identity Document (Carta d'Identità)",
            "requiredness": "required",
            "conditions": "Valid paper or electronic Carta d'Identità (CIE).",
            "accepted_alternatives": [
              "Carta d'Identità Elettronica (CIE)",
              "Carta d'Identità cartacea",
              "Valid military or official state service ID"
            ],
            "original_or_copy": "Original document + 1 photocopy",
            "translation_or_legalisation": "Italian statutory ID",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Administrative Revenue Stamp (Contrassegno telematico da €73,50)",
            "requiredness": "required",
            "conditions": "Purchased at tabaccheria for passport issuance.",
            "accepted_alternatives": [],
            "original_or_copy": "Original stamp voucher",
            "translation_or_legalisation": "Italian fiscal stamp",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Postal Payment Receipt (Ricevuta di versamento di €42,50 su c/c 67428014)",
            "requiredness": "required",
            "conditions": "Paid at Poste Italiane to Dipartimento del Tesoro.",
            "accepted_alternatives": [],
            "original_or_copy": "Original receipt with postal machine validation",
            "translation_or_legalisation": "Italian postal payment voucher",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          }
        ],
        "photo_rules": {
          "dimensions": "35mm x 40mm",
          "background": "White background without shadows or reflection",
          "conditions": "Two identical recent photos compliant with ICAO standard. Face straight, neutral expression, no glare on spectacles."
        },
        "fees": {
          "currency": "EUR",
          "contrassegno_telematico": 73.5,
          "costo_libretto": 42.5,
          "total_standard_fee": 116,
          "poste_delivery_optional": 9.55,
          "fee_records": [
            {
              "currency": "EUR",
              "amount": 116,
              "base_amount": 116,
              "emergency_surcharge": 0,
              "total_payable": 116,
              "applicant_category": "standard_issuance_total",
              "application_channel": "domestic_questura",
              "validity_period": "by_age_3_5_or_10_years",
              "discount_eligibility": "Standard passport fee (€73.50 marca da bollo + €42.50 booklet fee).",
              "applicable_conditions": "Italian citizens. Legge 89/2014.",
              "official_source_url": "https://ambaccra.esteri.it/wp-content/uploads/2024/05/FAQ-PASSAPORTO-E-CIE.pdf",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "standard": "15 to 30 days depending on local Questura volume",
          "urgent_emergency": "Fast-track available for proven medical, work, or study emergencies"
        },
        "sources": [
          {
            "url": "https://www.poliziadistato.it/articolo/1087",
            "publisher": "Polizia di Stato",
            "page_title": "Il Passaporto per i cittadini maggiorenni",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Italy issues a fresh passport upon expiry or page exhaustion. The previous booklet must be surrendered for cancellation.",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Book appointment via Agenda Passaporto, pay fee, and surrender old passport booklet at the Questura.",
            "source_url": "https://www.poliziadistato.it/articolo/1087"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Italian Passport",
            "requiredness": "required",
            "conditions": "Physically surrendered for cancellation. If stolen/lost, original police report (denuncia di smarrimento o furto) is required.",
            "accepted_alternatives": [
              "Denuncia di smarrimento o furto from Carabinieri or Polizia"
            ],
            "original_or_copy": "Original booklet or stamped complaint",
            "translation_or_legalisation": "Italian official document",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.poliziadistato.it/articolo/1087",
            "publisher": "Polizia di Stato",
            "page_title": "Rilascio e Rinnovo del Passaporto",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Both parents must grant formal written consent (atto di assenso tra genitori) for the issuance of a passport to a minor child under 18.",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Both parents appear at the Questura with child or provide signed consent with copy of valid ID card.",
            "source_url": "https://www.poliziadistato.it/articolo/1087"
          }
        ],
        "documents": [
          {
            "document_name": "Parental Consent Declaration (Atto di assenso dei genitori)",
            "requiredness": "required",
            "conditions": "Signed by both parents. If one parent refuses, an authorization order from the Guardianship Judge (Giudice Tutelare) is legally required.",
            "accepted_alternatives": [
              "Nulla osta del Giudice Tutelare"
            ],
            "original_or_copy": "Original signed form",
            "translation_or_legalisation": "Italian statutory legal declaration",
            "source_url": "https://www.poliziadistato.it/articolo/1087",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.poliziadistato.it/articolo/1087",
            "publisher": "Polizia di Stato",
            "page_title": "Passaporto per Minori",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://passaportonline.poliziadistato.it/",
        "publisher": "Polizia di Stato · Ministero dell'Interno",
        "page_title": "Agenda Passaporto Online",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.poliziadistato.it/articolo/1087",
        "publisher": "Polizia di Stato",
        "page_title": "Passaporto Elettronico e Documenti di Viaggio",
        "checked_at": "2026-10-19"
      }
    ],
    "trusted_domains": [
      "poliziadistato.it",
      "esteri.it"
    ],
    "fee_review_notes": [
      "Source is an Italian consular FAQ. Validity depends on age: 3 years (0-3), 5 years (3-18), 10 years (18+). The optional Poste delivery fee is not confirmed."
    ]
  },
  "IE": {
    "country_code": "IE",
    "country_name": "Ireland",
    "authority_name": "Passport Service, Department of Foreign Affairs (An tSeirbhís Pasport)",
    "official_portal_url": "https://www.dfa.ie/passports/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Passport Online (Worldwide & Domestic)",
        "application_channel": "domestic",
        "source_url": "https://www.dfa.ie/passportonline/"
      },
      {
        "name": "Post Passport (An Post in Ireland / Great Britain)",
        "application_channel": "domestic",
        "source_url": "https://www.dfa.ie/passports/how-to-apply-for-a-passport/post-passport/"
      },
      {
        "name": "Irish Diplomatic Missions Abroad (Embassies & Consulates)",
        "application_channel": "consular",
        "source_url": "https://www.dfa.ie/embassies/"
      }
    ],
    "age_bands": [
      {
        "label": "Child (Under 18 years of age)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.dfa.ie/passports/documentary-requirements/child/"
      },
      {
        "label": "Adult (18 years and older)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.dfa.ie/passports/documentary-requirements/adult/"
      }
    ],
    "sources": [
      {
        "url": "https://www.dfa.ie/passports/",
        "publisher": "Department of Foreign Affairs, Ireland",
        "page_title": "Passport Service Ireland",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.dfa.ie/passportonline/",
        "publisher": "Department of Foreign Affairs, Ireland",
        "page_title": "Passport Online Application Service",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.dfa.ie/passports/passport-fees/",
        "publisher": "Department of Foreign Affairs, Ireland",
        "page_title": "Statutory Passport Fees & Charges",
        "checked_at": "2026-10-19"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Irish citizens applying for their first passport must apply online via Passport Online or paper Post Passport and complete identity verification before an authorized witness.",
            "source_url": "https://www.dfa.ie/passports/how-to-apply-for-a-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Adult passports are valid for 10 years. Child passports are valid for 5 years.",
            "source_url": "https://www.dfa.ie/passports/passport-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit online application via Passport Online (upload digital photo and pay fee by card).",
            "source_url": "https://www.dfa.ie/passportonline/"
          },
          {
            "step": "Print the identity verification form and have it witnessed in person by an approved professional (Garda, lawyer, doctor, accountant, teacher, or bank manager).",
            "source_url": "https://www.dfa.ie/passports/how-to-apply-for-a-passport/"
          },
          {
            "step": "Post the original supporting documents (civil birth certificate, witnessed form, photo ID, proof of address and name) to the Passport Service in Dublin or Cork.",
            "source_url": "https://www.dfa.ie/passports/how-to-apply-for-a-passport/"
          },
          {
            "step": "Track application progress via the DFA Passport Tracking system; passport and documents are returned by registered post.",
            "source_url": "https://www.dfa.ie/passports/"
          }
        ],
        "documents": [
          {
            "document_name": "Full Civil Birth Certificate (Long Form)",
            "requiredness": "required",
            "conditions": "Issued by the General Register Office (GRO) showing parents names. If born abroad to Irish-born parent, Foreign Births Registration certificate is required.",
            "accepted_alternatives": [
              "Foreign Births Registration (FBR) Certificate",
              "Certificate of Naturalisation"
            ],
            "original_or_copy": "Original civil certificate",
            "translation_or_legalisation": "Certified English/Irish translation if issued abroad",
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/adult/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Identity Verification Form (Witnessed)",
            "requiredness": "required",
            "conditions": "Signed in the physical presence of an approved witness who knows the applicant or has verified photo ID.",
            "accepted_alternatives": [],
            "original_or_copy": "Original signed and stamped form",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.dfa.ie/passports/how-to-apply-for-a-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Proof of Address and Name",
            "requiredness": "required",
            "conditions": "Utility bill, bank statement, or government letter dated within the last 6 months.",
            "accepted_alternatives": [
              "Revenue tax document",
              "Social welfare letter"
            ],
            "original_or_copy": "Original or official printout",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/adult/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "EUR",
          "fiscal_year": 2026,
          "statutory_source": "Passports Act 2008 & Passport Regulations (Department of Foreign Affairs)",
          "standard_online_eur": {
            "adult_standard_34_pages": 75,
            "adult_large_66_pages": 105,
            "child_standard_5_years": 20,
            "passport_card_alone": 35,
            "adult_bundle_booklet_and_card": 100
          },
          "post_passport_paper_eur": {
            "adult_standard": 80,
            "child_standard": 30,
            "an_post_handling_charge": 9.5
          },
          "urgent_appointment_service_eur": {
            "same_day_renewal": 150,
            "four_day_renewal": 110
          },
          "fee_records": [
            {
              "currency": "EUR",
              "amount": 75,
              "base_amount": 75,
              "emergency_surcharge": 0,
              "total_payable": 75,
              "applicant_category": "adult_18_and_over",
              "application_channel": "online",
              "validity_period": "10_years",
              "discount_eligibility": "Standard statutory rate for 34-page booklet via Passport Online.",
              "applicable_conditions": "Online application via dfa.ie/passportonline.",
              "official_source_url": "https://www.dfa.ie/passports/passport-fees/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 20,
              "base_amount": 20,
              "emergency_surcharge": 0,
              "total_payable": 20,
              "applicant_category": "child_under_18",
              "application_channel": "online",
              "validity_period": "5_years",
              "discount_eligibility": "Statutory child rate.",
              "applicable_conditions": "For all children under 18 years of age applying online.",
              "official_source_url": "https://www.ireland.ie/en/dfa/passports/how-to-apply-for-a-passport/renew-child-passport/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "adult_bundle",
              "application_channel": "online",
              "validity_period": "10_years_booklet_and_5_years_card",
              "discount_eligibility": "Discounted bundle price (€10 saving versus separate purchase of €75 booklet + €35 card).",
              "applicable_conditions": "Ordered simultaneously via Passport Online.",
              "official_source_url": "https://www.dfa.ie/passports/passport-fees/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 150,
              "base_amount": 75,
              "emergency_surcharge": 75,
              "total_payable": 150,
              "applicant_category": "adult_urgent_same_day",
              "application_channel": "counter_urgent",
              "validity_period": "10_years",
              "discount_eligibility": "Includes €75 statutory urgent appointment surcharge.",
              "applicable_conditions": "Urgent appointment booked in Dublin or Cork office for urgent travel within 3 working days.",
              "official_source_url": "https://www.dfa.ie/passports/passport-fees/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.dfa.ie/passports/passport-fees/",
            "publisher": "Department of Foreign Affairs, Ireland",
            "page_title": "Passport Fees",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Irish citizens whose passport has expired within the last 5 years or is within 12 months of expiry can renew 100% online without sending paper documents (for adult simple renewals).",
            "source_url": "https://www.dfa.ie/passportonline/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Apply online at dfa.ie/passportonline with existing passport details and upload a compliant digital photo.",
            "source_url": "https://www.dfa.ie/passportonline/"
          },
          {
            "step": "Pay €75 fee online. No witness or physical old passport return is required for routine adult renewals if passport is less than 5 years expired.",
            "source_url": "https://www.dfa.ie/passportonline/"
          }
        ],
        "documents": [
          {
            "document_name": "Existing Irish Passport Details",
            "requiredness": "required",
            "conditions": "Passport number and expiry date must be entered online.",
            "accepted_alternatives": [],
            "source_url": "https://www.dfa.ie/passportonline/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dfa.ie/passportonline/",
            "publisher": "Department of Foreign Affairs, Ireland",
            "page_title": "Adult Passport Renewal",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passports for children under 18 have a 5-year validity. Consent of all legal guardians (both parents) is mandatory under Irish law.",
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/child/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit child application via Passport Online and print Child Identity and Consent Form.",
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/child/"
          },
          {
            "step": "Both parents/guardians must sign the consent form in the presence of an approved witness (Garda/police officer or practicing professional).",
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/child/"
          },
          {
            "step": "Post original long-form civil birth certificate and witnessed consent form to Passport Service.",
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/child/"
          }
        ],
        "documents": [
          {
            "document_name": "Full Civil Birth Certificate of Child",
            "requiredness": "required",
            "conditions": "Showing parents names.",
            "accepted_alternatives": [],
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/child/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Witnessed Child Consent Form (Form APS2 / Online Consent)",
            "requiredness": "required",
            "conditions": "Signed by all legal guardians in presence of designated witness.",
            "accepted_alternatives": [
              "Court Order dispensing with guardian consent",
              "Sole Guardian Affidavit (Form AFF1)"
            ],
            "source_url": "https://www.dfa.ie/passports/documentary-requirements/child/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dfa.ie/passports/documentary-requirements/child/",
            "publisher": "Department of Foreign Affairs, Ireland",
            "page_title": "Child Passport Requirements",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost or stolen Irish passports must be reported immediately. The loss is registered with Interpol and the passport is permanently invalidated.",
            "source_url": "https://www.dfa.ie/passports/lost-stolen-damaged-passports/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Declare the passport lost or stolen when applying via Passport Online.",
            "source_url": "https://www.dfa.ie/passports/lost-stolen-damaged-passports/"
          },
          {
            "step": "If applying on paper, file a report with An Garda Síochána (or local police abroad) and have Section 8 of the paper form witnessed by the police.",
            "source_url": "https://www.dfa.ie/passports/lost-stolen-damaged-passports/"
          }
        ],
        "documents": [
          {
            "document_name": "Police Report / Garda Witnessed Form",
            "requiredness": "required",
            "conditions": "Required for paper applications or emergency travel abroad.",
            "accepted_alternatives": [],
            "source_url": "https://www.dfa.ie/passports/lost-stolen-damaged-passports/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dfa.ie/passports/lost-stolen-damaged-passports/",
            "publisher": "Department of Foreign Affairs, Ireland",
            "page_title": "Lost and Stolen Passports",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "dfa.ie"
    ],
    "fee_review_notes": [
      "Official Irish adult, bundle and urgent fees could not be read and are not confirmed. The urgent appointment service is for renewals only."
    ]
  },
  "KE": {
    "country_code": "KE",
    "country_name": "Kenya",
    "authority_name": "Directorate of Immigration Services (State Department for Immigration and Citizen Services)",
    "official_portal_url": "https://immigration.go.ke/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      "KE",
      "KEN",
      "404"
    ],
    "age_bands": {
      "adult_minimum_age": 18,
      "child_upper_age": 17,
      "standard_adult_validity_years": 10,
      "child_validity_years": 5
    },
    "sources": [
      {
        "url": "https://immigration.go.ke/type-and-fees/",
        "publisher": "Directorate of Immigration Services Kenya",
        "page_title": "Passport Types and Statutory Fees",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://immigration.go.ke/",
        "publisher": "Directorate of Immigration Services Kenya",
        "page_title": "Official Immigration Portal",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://accounts.ecitizen.go.ke/",
        "publisher": "eCitizen Official Portal",
        "page_title": "eCitizen Kenyan Government Services",
        "checked_at": "2026-10-19"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Kenyan citizens aged 18 and older must hold a valid National Identity Card (Kitambula) to apply for an East African Community (EAC) e-Passport.",
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "All passport applications and payments must be submitted online via the official eCitizen portal before booking biometric enrollment.",
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Create or log in to your account on official eCitizen portal (accounts.ecitizen.go.ke).",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Select Directorate of Immigration Services and choose Ordinary Passport Application.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Select passport booklet size: Series A (34 pages: KES 7,550), Series B (50 pages: KES 9,550), or Series C (66 pages: KES 12,050) and pay via eCitizen.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Book appointment and print completed Form 19 and payment invoice.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Attend biometric capture at Nyayo House (Nairobi) or designated regional immigration offices (Mombasa, Kisumu, Nakuru, Eldoret, Embu, Kisii).",
            "source_url": "https://immigration.go.ke/"
          }
        ],
        "documents": [
          {
            "document_name": "Original Kenyan National Identity Card (Kitambula)",
            "requiredness": "required",
            "conditions": "Original ID card plus photocopy.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original Birth Certificate",
            "requiredness": "required",
            "conditions": "Plus photocopy.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Recommender National ID Card Photocopy",
            "requiredness": "required",
            "conditions": "Recommender must be a Kenyan citizen (not immediate relative) who signs Section 7 of Form 19.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Printed eCitizen Application Form 19 & Payment Receipts",
            "requiredness": "required",
            "conditions": "Two printed copies.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "KES",
          "fiscal_year": 2026,
          "statutory_source": "Official Ministry of Interior and National Administration Gazette Notice on Revised Immigration Fees (https://immigration.go.ke/type-and-fees/)",
          "standard_domestic_kes": {
            "ordinary_a_series_34_pages": 7550,
            "ordinary_b_series_50_pages": 9550,
            "ordinary_c_series_66_pages": 12050,
            "diplomatic_50_pages": 15050,
            "replacement_lost_passport": 20050,
            "replacement_mutilated_passport": 20050
          },
          "fee_records": [
            {
              "currency": "KES",
              "amount": 7550,
              "base_amount": 7550,
              "emergency_surcharge": 0,
              "total_payable": 7550,
              "applicant_category": "general_series_a",
              "application_channel": "domestic_ecitizen",
              "validity_period": "10_years",
              "discount_eligibility": "Standard statutory rate for Ordinary 34-page EAC e-Passport (Series A).",
              "applicable_conditions": "Standard EAC e-Passport Series A. Paid via official eCitizen portal.",
              "official_source_url": "https://immigration.go.ke/type-and-fees/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "KES",
              "amount": 9550,
              "base_amount": 9550,
              "emergency_surcharge": 0,
              "total_payable": 9550,
              "applicant_category": "general_series_b",
              "application_channel": "domestic_ecitizen",
              "validity_period": "10_years",
              "discount_eligibility": "Standard rate for 50-page frequent traveller booklet (Series B).",
              "applicable_conditions": "Standard EAC e-Passport Series B. Paid via official eCitizen portal.",
              "official_source_url": "https://immigration.go.ke/type-and-fees/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "KES",
              "amount": 12050,
              "base_amount": 12050,
              "emergency_surcharge": 0,
              "total_payable": 12050,
              "applicant_category": "general_series_c",
              "application_channel": "domestic_ecitizen",
              "validity_period": "10_years",
              "discount_eligibility": "Standard rate for 66-page frequent traveller booklet (Series C).",
              "applicable_conditions": "Standard EAC e-Passport Series C. Paid via official eCitizen portal.",
              "official_source_url": "https://immigration.go.ke/type-and-fees/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "KES",
              "amount": 20050,
              "base_amount": 20050,
              "emergency_surcharge": 0,
              "total_payable": 20050,
              "applicant_category": "lost_passport_replacement",
              "application_channel": "domestic_ecitizen",
              "validity_period": "10_years_or_5_years",
              "discount_eligibility": "Statutory replacement fee for lost passport (KES 20,050).",
              "applicable_conditions": "Requires police abstract and sworn affidavit of loss. Paid via official eCitizen portal.",
              "official_source_url": "https://immigration.go.ke/type-and-fees/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "KES",
              "amount": 20050,
              "base_amount": 20050,
              "emergency_surcharge": 0,
              "total_payable": 20050,
              "applicant_category": "mutilated_passport_replacement",
              "application_channel": "domestic_ecitizen",
              "validity_period": "10_years_or_5_years",
              "discount_eligibility": "Statutory replacement fee for mutilated/damaged passport (KES 20,050).",
              "applicable_conditions": "Damaged booklet must be presented for inspection. Paid via official eCitizen portal.",
              "official_source_url": "https://immigration.go.ke/type-and-fees/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://immigration.go.ke/type-and-fees/",
            "publisher": "Directorate of Immigration Services Kenya",
            "page_title": "Passport Service Fees",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Kenyan citizens replacing an expired, expiring, or full passport must apply via eCitizen and present the old booklet for cancellation.",
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit renewal application on eCitizen, pay fee (KES 7,550 for 34-page Series A, KES 9,550 for Series B, or KES 12,050 for Series C), and print application invoice.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Appear for appointment with previous passport booklet and National ID card.",
            "source_url": "https://immigration.go.ke/"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Passport Booklet",
            "requiredness": "required",
            "conditions": "Original passport booklet; will be cancelled and returned.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original National ID Card",
            "requiredness": "required",
            "conditions": "Plus photocopy.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://immigration.go.ke/type-and-fees/",
            "publisher": "Directorate of Immigration Services Kenya",
            "page_title": "Passport Renewal Service",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passports for children under 18 have 5-year validity. Consent of both legal parents/guardians is mandatory.",
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Parent applies on behalf of child via parent eCitizen portal.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Child and parent attend in-person enrollment with child birth certificate and parents IDs.",
            "source_url": "https://immigration.go.ke/"
          }
        ],
        "documents": [
          {
            "document_name": "Child Original Birth Certificate",
            "requiredness": "required",
            "conditions": "Plus photocopy.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Both Parents National ID Cards",
            "requiredness": "required",
            "conditions": "Originals and copies.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Parental Written Consent Letter",
            "requiredness": "required",
            "conditions": "Signed by parents granting permission for passport issuance.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://immigration.go.ke/type-and-fees/",
            "publisher": "Directorate of Immigration Services Kenya",
            "page_title": "Child Passport Requirements",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost passports must be reported immediately to police and immigration. A statutory fee of KES 20,050 applies for replacement.",
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Obtain official Police Abstract from Kenya Police reporting the lost passport booklet.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Swear an Affidavit of Loss before a Commissioner for Oaths or Magistrate.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          },
          {
            "step": "Apply online on eCitizen under Replacement of Lost Passport and pay statutory fee of KES 20,050.",
            "source_url": "https://immigration.go.ke/type-and-fees/"
          }
        ],
        "documents": [
          {
            "document_name": "Police Abstract Report",
            "requiredness": "required",
            "conditions": "Original stamped police report.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Sworn Affidavit of Loss",
            "requiredness": "required",
            "conditions": "Certified by Commissioner for Oaths detailing how the passport was lost.",
            "accepted_alternatives": [],
            "source_url": "https://immigration.go.ke/type-and-fees/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://immigration.go.ke/type-and-fees/",
            "publisher": "Directorate of Immigration Services Kenya",
            "page_title": "Replacement of Lost Passport",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "immigration.go.ke",
      "ecitizen.go.ke"
    ],
    "fee_review_notes": [
      "Child and urgent/express fees are not published on the official pages that were checked."
    ]
  },
  "MY": {
    "country_code": "MY",
    "country_name": "Malaysia",
    "authority_name": "Jabatan Imigresen Malaysia (JIM)",
    "official_portal_url": "https://www.imi.gov.my/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      "MY",
      "MYS",
      "458"
    ],
    "age_bands": {
      "adult_minimum_age": 18,
      "child_upper_age": 17,
      "child_under_12_max_age": 11,
      "youth_min_age": 12,
      "youth_max_age": 17,
      "senior_minimum_age": 60,
      "standard_adult_validity_years": [
        5,
        10
      ],
      "minor_validity_years": [
        5
      ]
    },
    "sources": [
      {
        "url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
        "publisher": "Jabatan Imigresen Malaysia",
        "page_title": "Malaysian International Passport Eligibility & Fee Schedule",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://imigresen-online.imi.gov.my/eservices/myPasport",
        "publisher": "Jabatan Imigresen Malaysia",
        "page_title": "MyOnline Pasport Renewal Portal",
        "checked_at": "2026-10-19"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Adults aged 18 to 59 are eligible for either a 5-year passport (RM 200) or a 10-year passport (RM 350).",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Applicants under 18 years of age are eligible only for the 5-year passport (RM 200 for ages 13–17; RM 100 for children under 12); they are NOT eligible for the 10-year option.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Senior Citizens aged 60 and above receive a statutory 50% concession: RM 100 for 5 years or RM 175 for 10 years.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Persons with Disabilities (Orang Kurang Upaya / OKU) holding an official JKM registration card are 100% exempt from passport fees (RM 0 for both 5-year and 10-year options).",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Malaysian students under 21 years studying abroad at degree level receive a concession rate of RM 100 for a 5-year passport upon presenting proof of study.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Officers and Staff of the Immigration Department of Malaysia (Pegawai dan Kakitangan JIM) receive 100% statutory fee exemption (Gratis / RM 0) for 10-year passports only upon departmental verification. Five-year passports are NOT eligible for this category under the official JIM fee schedule.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Diplomatic (PMD) and Official (PMR) passport holders receive 100% statutory fee exemption (Gratis / RM 0) with approval periods aligned with Kementerian Luar Negeri (KLN / Wisma Putra).",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "PMA Dependents receive 100% statutory fee exemption (Gratis / RM 0) aligned with PMD or PMR Principal authorization.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Check eligibility and apply in person at any Jabatan Imigresen Malaysia (JIM) passport office or Urban Transformation Centre (UTC).",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Present original MyKad (identity smartcard) for biometric verification.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Choose validity period (5 years or 10 years, if eligible) and pay official statutory fee by debit/credit card.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Capture live biometric facial photo and thumbprints at the counter; collect finished passport typically within 1 hour after payment.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          }
        ],
        "documents": [
          {
            "document_name": "MyKad (National Identity Card)",
            "requiredness": "required",
            "conditions": "Original MyKad in good condition with functional chip. For children under 12, MyKid and original Birth Certificate required.",
            "accepted_alternatives": [
              "Temporary ID (JPN KPPK 09 / 11)"
            ],
            "original_or_copy": "Original",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Kad Pendaftaran OKU (if claiming disability exemption)",
            "requiredness": "conditional",
            "conditions": "Original OKU card issued by Jabatan Kebajikan Masyarakat (JKM).",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Official Immigration Department / Ministry Service Credentials (for official exemptions)",
            "requiredness": "conditional",
            "conditions": "Official Immigration Department service ID for JIM staff; official Kementerian Luar Negeri (KLN) authorization letter for PMD/PMR; formal principal dependency confirmation for PMA dependents.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + certified official copy",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "MYR",
          "fiscal_year": 2026,
          "statutory_source": "Fees (Passports and Visas) (Amendment) Order & Jabatan Imigresen Malaysia (https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/)",
          "verification_date": "2026-10-19",
          "official_source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
          "fee_schedule_by_category": {
            "adult_18_to_59_years": {
              "category_label": "Adults aged 18 to 59 years",
              "validity_5_year": {
                "status": "eligible",
                "amount": 200
              },
              "validity_10_year": {
                "status": "eligible",
                "amount": 350
              }
            },
            "applicants_under_18": {
              "category_label": "Youth / Minors aged 12 to 17 years",
              "validity_5_year": {
                "status": "eligible",
                "amount": 200
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Ten-year validity is restricted to adult applicants aged 18 and older."
              }
            },
            "children_under_12_years": {
              "category_label": "Children under 12 years (0 to 11)",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Ten-year validity is restricted to adult applicants aged 18 and older."
              }
            },
            "senior_citizens_60_and_older": {
              "category_label": "Senior Citizens aged 60 and older",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "eligible",
                "amount": 175
              }
            },
            "students_under_21_degree_abroad": {
              "category_label": "Students under 21 pursuing a Bachelor's degree overseas",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Student concession is restricted to 5-year validity."
              }
            },
            "hajj_pilgrims": {
              "category_label": "Hajj Pilgrims with Tabung Haji letter",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Hajj pilgrim concession is restricted to 5-year validity."
              }
            },
            "oku_under_18": {
              "category_label": "Persons with Disabilities (OKU cardholders under 18)",
              "validity_5_year": {
                "status": "eligible",
                "amount": 0,
                "exemption": "100% statutory fee exemption upon presenting valid JKM OKU card."
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Minors under 18 are not eligible for 10-year validity."
              }
            },
            "oku_18_and_older": {
              "category_label": "Persons with Disabilities (OKU cardholders aged 18 and older)",
              "validity_5_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Adult OKU applicants are issued 10-year validity passports under current JIM regulations."
              },
              "validity_10_year": {
                "status": "eligible",
                "amount": 0,
                "exemption": "100% statutory fee exemption upon presenting valid JKM OKU card."
              }
            },
            "immigration_officers_staff": {
              "category_label": "Officers and Staff of the Immigration Department of Malaysia (Pegawai dan Kakitangan JIM)",
              "validity_5_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Malaysian Immigration Department (JIM) fee schedule restricts officers and staff (Pegawai dan Kakitangan JIM) to 10-year validity only. Five-year passports are not issued to this category under the official JIM fee schedule."
              },
              "validity_10_year": {
                "status": "eligible_free",
                "amount": 0,
                "exemption": "Official service allocation for immigration officers and staff — 10-year passport issued Gratis (RM 0) upon departmental verification."
              }
            },
            "pmd_pmr_diplomatic_official": {
              "category_label": "PMD and PMR (Diplomatic & Official Passports - KLN approval)",
              "validity_5_year": {
                "status": "eligible_free",
                "amount": 0,
                "approval": "Aligned with Kementerian Luar Negeri (KLN) approval."
              },
              "validity_10_year": {
                "status": "eligible_free",
                "amount": 0,
                "approval": "Aligned with Kementerian Luar Negeri (KLN) approval."
              }
            },
            "pma_dependents": {
              "category_label": "PMA Dependents (aligned with PMD or PMR Principal)",
              "validity_5_year": {
                "status": "eligible_free",
                "amount": 0,
                "approval": "Aligned with PMD or PMR Principal authorization."
              },
              "validity_10_year": {
                "status": "eligible_free",
                "amount": 0,
                "approval": "Aligned with PMD or PMR Principal authorization."
              }
            }
          },
          "lost_and_damaged_replacement_schedule": {
            "validity_5_year": {
              "adult_18_to_59_years": {
                "first_loss": 400,
                "second_loss": 700,
                "third_loss": 1200
              },
              "applicants_under_18": {
                "first_loss": 400,
                "second_loss": 700,
                "third_loss": 1200
              },
              "children_under_12_years": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "senior_citizens_60_and_older": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "students_under_21_degree_abroad": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "hajj_pilgrims": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "oku_under_18": {
                "first_loss": 200,
                "second_loss": 500,
                "third_loss": 1000
              },
              "oku_18_and_older": {
                "status": "not_eligible",
                "reason": "Adult OKU replacement is processed under the 10-year validity schedule."
              },
              "immigration_officers_staff": {
                "status": "not_eligible",
                "reason": "Malaysian Immigration Department (JIM) staff are not eligible for 5-year passport replacement. Staff category is restricted to 10-year passports only under the official JIM fee schedule."
              },
              "pmd_pmr_diplomatic_official": {
                "first_loss": 0,
                "second_loss": 0,
                "third_loss": 0,
                "note": "Gratis across all replacement tiers"
              },
              "pma_dependents": {
                "first_loss": 0,
                "second_loss": 0,
                "third_loss": 0,
                "note": "Gratis across all replacement tiers"
              }
            },
            "validity_10_year": {
              "adult_18_to_59_years": {
                "first_loss": 550,
                "second_loss": 850,
                "third_loss": 1350
              },
              "senior_citizens_60_and_older": {
                "first_loss": 375,
                "second_loss": 675,
                "third_loss": 1175
              },
              "oku_18_and_older": {
                "first_loss": 200,
                "second_loss": 500,
                "third_loss": 1000
              },
              "applicants_under_18": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available to applicants under 18."
              },
              "children_under_12_years": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available to children under 12."
              },
              "oku_under_18": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available to OKU under 18."
              },
              "students_under_21_degree_abroad": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available under student concession."
              },
              "hajj_pilgrims": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available under Hajj concession."
              },
              "immigration_officers_staff": {
                "first_loss": 200,
                "second_loss": 500,
                "third_loss": 1000,
                "note": "Official replacement amounts per the JIM fee schedule. Departmental verification, police report (Borang IM.42c), and investigation approval by the Director General of Immigration are required."
              },
              "pmd_pmr_diplomatic_official": {
                "first_loss": 0,
                "second_loss": 0,
                "third_loss": 0,
                "note": "Gratis across all replacement tiers"
              },
              "pma_dependents": {
                "first_loss": 0,
                "second_loss": 0,
                "third_loss": 0,
                "note": "Gratis across all replacement tiers"
              }
            }
          },
          "lost_passport_replacement_penalties": {
            "standard_adults_13_to_59": {
              "first_loss": 400,
              "second_loss": 700,
              "third_loss": 1200
            },
            "children_under_12_and_oku": {
              "first_loss": 300,
              "second_loss": 600,
              "third_loss": 1100
            }
          },
          "fee_records": [
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 200,
              "emergency_surcharge": 0,
              "total_payable": 200,
              "applicant_category": "adult_18_to_59_years",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "5_years",
              "discount_eligibility": "Standard statutory adult rate for 5-year passport.",
              "applicable_conditions": "Malaysian adults aged 18 to 59.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 350,
              "base_amount": 350,
              "emergency_surcharge": 0,
              "total_payable": 350,
              "applicant_category": "adult_18_to_59_years",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "10_years",
              "discount_eligibility": "Standard statutory adult rate for 10-year passport.",
              "applicable_conditions": "Malaysian adults aged 18 to 59.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 200,
              "emergency_surcharge": 0,
              "total_payable": 200,
              "applicant_category": "applicants_under_18",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Standard youth rate for applicants aged 12 to 17. Not eligible for 10-year validity.",
              "applicable_conditions": "Applicants aged 12 to 17 years.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "children_under_12_years",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Statutory concession for children under 12 years (0 to 11). Not eligible for 10-year validity.",
              "applicable_conditions": "Children under 12 years of age.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "senior_citizens_60_and_older",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "5_years",
              "discount_eligibility": "Statutory 50% concession for senior citizens aged 60+ (5-year passport).",
              "applicable_conditions": "Senior citizens aged 60 and older.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 175,
              "base_amount": 175,
              "emergency_surcharge": 0,
              "total_payable": 175,
              "applicant_category": "senior_citizens_60_and_older",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "10_years",
              "discount_eligibility": "Statutory 50% concession for senior citizens aged 60+ (10-year passport).",
              "applicable_conditions": "Senior citizens aged 60 and older.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "students_under_21_degree_abroad",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Concession rate for students under 21 pursuing a Bachelor degree overseas.",
              "applicable_conditions": "Letter of offer and student visa required.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "hajj_pilgrims",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Concession rate for pilgrims performing Hajj.",
              "applicable_conditions": "Letter from Lembaga Tabung Haji required.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "oku_under_18",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "100% statutory fee exemption for OKU cardholders under 18 (5-year passport only).",
              "applicable_conditions": "Must present official OKU registration card issued by JKM. Minors under 18 ineligible for 10-year validity.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "oku_18_and_older",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "100% statutory fee exemption for OKU cardholders aged 18+ (issued 10-year passport).",
              "applicable_conditions": "Must present official OKU registration card issued by JKM. Adult OKU applicants receive 10-year validity.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 400,
              "base_amount": 200,
              "emergency_surcharge": 200,
              "total_payable": 400,
              "applicant_category": "lost_passport_adult_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for adult 5-year passport first loss (RM 200 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 550,
              "base_amount": 350,
              "emergency_surcharge": 200,
              "total_payable": 550,
              "applicant_category": "lost_passport_adult_10yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "Replacement fee for adult 10-year passport first loss (RM 350 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 300,
              "base_amount": 100,
              "emergency_surcharge": 200,
              "total_payable": 300,
              "applicant_category": "lost_passport_child_under_12_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for child under 12 5-year passport first loss (RM 100 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 300,
              "base_amount": 100,
              "emergency_surcharge": 200,
              "total_payable": 300,
              "applicant_category": "lost_passport_senior_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for senior citizen 5-year passport first loss (RM 100 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 375,
              "base_amount": 175,
              "emergency_surcharge": 200,
              "total_payable": 375,
              "applicant_category": "lost_passport_senior_10yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "Replacement fee for senior citizen 10-year passport first loss (RM 175 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 0,
              "emergency_surcharge": 200,
              "total_payable": 200,
              "applicant_category": "lost_passport_oku_under_18_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for OKU under 18 first loss (RM 0 base + RM 200 penalty).",
              "applicable_conditions": "Must present JKM card, police report and Borang IM.42c.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 0,
              "emergency_surcharge": 200,
              "total_payable": 200,
              "applicant_category": "lost_passport_oku_18_and_older_10yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "Replacement fee for OKU aged 18+ first loss (RM 0 base + RM 200 penalty).",
              "applicable_conditions": "Must present JKM card, police report and Borang IM.42c.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "immigration_officers_staff",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "100% statutory fee exemption for officers and staff of the Immigration Department of Malaysia.",
              "applicable_conditions": "Must provide departmental service identification and verification.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "pmd_pmr_diplomatic_official",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "100% statutory fee exemption for Diplomatic (PMD) and Official (PMR) passports.",
              "applicable_conditions": "Approval period aligned with Kementerian Luar Negeri (KLN).",
              "official_source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "pmd_pmr_diplomatic_official",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "100% statutory fee exemption for Diplomatic (PMD) and Official (PMR) passports.",
              "applicable_conditions": "Approval period aligned with Kementerian Luar Negeri (KLN).",
              "official_source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "pma_dependents",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "100% statutory fee exemption for PMA Dependents.",
              "applicable_conditions": "Approval aligned with PMD or PMR Principal.",
              "official_source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "pma_dependents",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "100% statutory fee exemption for PMA Dependents.",
              "applicable_conditions": "Approval aligned with PMD or PMR Principal.",
              "official_source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "publisher": "Jabatan Imigresen Malaysia",
            "page_title": "Malaysian International Passport",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Malaysian citizens aged 13 and above can renew their passport online via MyOnline Pasport (imigresen-online.imi.gov.my) or at any JIM counter/UTC.",
            "source_url": "https://imigresen-online.imi.gov.my/eservices/myPasport",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Access MyOnline Pasport portal and enter MyKad number and current passport number.",
            "source_url": "https://imigresen-online.imi.gov.my/eservices/myPasport"
          },
          {
            "step": "Upload photo meeting official JIM specifications (plain white background, dark clothing).",
            "source_url": "https://imigresen-online.imi.gov.my/eservices/myPasport"
          },
          {
            "step": "Pay renewal fee (RM 200 for 5 years, RM 350 for 10 years, or RM 100/175 for seniors) via FPX online banking or credit card.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Collect new passport at the chosen JIM office by presenting original MyKad and old passport booklet for cancellation.",
            "source_url": "https://imigresen-online.imi.gov.my/eservices/myPasport"
          }
        ],
        "documents": [
          {
            "document_name": "Existing Malaysian Passport",
            "requiredness": "required",
            "conditions": "Must be presented upon collection for physical cancellation.",
            "accepted_alternatives": [],
            "source_url": "https://imigresen-online.imi.gov.my/eservices/myPasport",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original MyKad",
            "requiredness": "required",
            "conditions": "Owner must appear in person to verify fingerprint upon collection.",
            "accepted_alternatives": [],
            "source_url": "https://imigresen-online.imi.gov.my/eservices/myPasport",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://imigresen-online.imi.gov.my/eservices/myPasport",
            "publisher": "Jabatan Imigresen Malaysia",
            "page_title": "MyOnline Pasport Renewal",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Children under 18 receive 5-year validity passports (RM 100 for children under 12; RM 200 for ages 13–17); they are not eligible for 10-year validity.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Parent or legal guardian who signed consent must accompany the child in person to the immigration office with the child birth certificate and parent MyKad.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Parent and child attend in person at any JIM passport issuing office or UTC.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Present child MyKid and original Birth Certificate alongside parent MyKad.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Capture child photo and thumbprints at the counter; pay RM 100 fee (under 12) or RM 200 (ages 13–17).",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          }
        ],
        "documents": [
          {
            "document_name": "Child MyKid & Original Birth Certificate (Sijil Kelahiran)",
            "requiredness": "required",
            "conditions": "Both original MyKid and original birth certificate from JPN must be produced.",
            "accepted_alternatives": [],
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Parent / Legal Guardian Original MyKad",
            "requiredness": "required",
            "conditions": "Parent who appears must be the biological parent named on birth certificate or legal guardian with court adoption/custody order.",
            "accepted_alternatives": [],
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "publisher": "Jabatan Imigresen Malaysia",
            "page_title": "Child Passport Guidelines",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "A lost Malaysian passport must be reported to the Royal Malaysia Police (PDRM) immediately, followed by personal appearance at JIM for an investigation interview.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Statutory penalties apply for lost passport replacement: Adults pay RM 400 (1st loss), RM 700 (2nd loss), or RM 1,200 (3rd loss); children under 12 and OKU pay RM 300 (1st loss), RM 600 (2nd loss), or RM 1,100 (3rd loss), in addition to the passport issuance fee.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Lodge an official police report at any PDRM station describing when, where, and how the passport was lost.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Attend a JIM passport enforcement counter in person with the certified police report and MyKad.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          },
          {
            "step": "Complete investigation questionnaire (Borang Soal Selidik Kehilangan Pasport IM.42c) and pay the statutory penalty plus passport fee upon approval.",
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/"
          }
        ],
        "documents": [
          {
            "document_name": "Original Police Report (Laporan Polis)",
            "requiredness": "required",
            "conditions": "Certified police report detailing loss.",
            "accepted_alternatives": [],
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original MyKad",
            "requiredness": "required",
            "conditions": "Identity verification.",
            "accepted_alternatives": [],
            "source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
            "publisher": "Jabatan Imigresen Malaysia",
            "page_title": "Lost Passport Procedures",
            "checked_at": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "MYR",
          "fiscal_year": 2026,
          "statutory_source": "Fees (Passports and Visas) (Amendment) Order & Jabatan Imigresen Malaysia (https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/)",
          "verification_date": "2026-10-19",
          "official_source_url": "https://www.imi.gov.my/index.php/en/main-services/passport/malaysian-international-passport/",
          "fee_schedule_by_category": {
            "adult_18_to_59_years": {
              "category_label": "Adults aged 18 to 59 years",
              "validity_5_year": {
                "status": "eligible",
                "amount": 200
              },
              "validity_10_year": {
                "status": "eligible",
                "amount": 350
              }
            },
            "applicants_under_18": {
              "category_label": "Youth / Minors aged 12 to 17 years",
              "validity_5_year": {
                "status": "eligible",
                "amount": 200
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Ten-year validity is restricted to adult applicants aged 18 and older."
              }
            },
            "children_under_12_years": {
              "category_label": "Children under 12 years (0 to 11)",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Ten-year validity is restricted to adult applicants aged 18 and older."
              }
            },
            "senior_citizens_60_and_older": {
              "category_label": "Senior Citizens aged 60 and older",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "eligible",
                "amount": 175
              }
            },
            "students_under_21_degree_abroad": {
              "category_label": "Students under 21 pursuing a Bachelor's degree overseas",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Student concession is restricted to 5-year validity."
              }
            },
            "hajj_pilgrims": {
              "category_label": "Hajj Pilgrims with Tabung Haji letter",
              "validity_5_year": {
                "status": "eligible",
                "amount": 100
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Hajj pilgrim concession is restricted to 5-year validity."
              }
            },
            "oku_under_18": {
              "category_label": "Persons with Disabilities (OKU cardholders under 18)",
              "validity_5_year": {
                "status": "eligible",
                "amount": 0,
                "exemption": "100% statutory fee exemption upon presenting valid JKM OKU card."
              },
              "validity_10_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Minors under 18 are not eligible for 10-year validity."
              }
            },
            "oku_18_and_older": {
              "category_label": "Persons with Disabilities (OKU cardholders aged 18 and older)",
              "validity_5_year": {
                "status": "not_eligible",
                "amount": null,
                "reason": "Adult OKU applicants are issued 10-year validity passports under current JIM regulations."
              },
              "validity_10_year": {
                "status": "eligible",
                "amount": 0,
                "exemption": "100% statutory fee exemption upon presenting valid JKM OKU card."
              }
            }
          },
          "lost_and_damaged_replacement_schedule": {
            "validity_5_year": {
              "adult_18_to_59_years": {
                "first_loss": 400,
                "second_loss": 700,
                "third_loss": 1200
              },
              "applicants_under_18": {
                "first_loss": 400,
                "second_loss": 700,
                "third_loss": 1200
              },
              "children_under_12_years": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "senior_citizens_60_and_older": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "students_under_21_degree_abroad": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "hajj_pilgrims": {
                "first_loss": 300,
                "second_loss": 600,
                "third_loss": 1100
              },
              "oku_under_18": {
                "first_loss": 200,
                "second_loss": 500,
                "third_loss": 1000
              },
              "oku_18_and_older": {
                "status": "not_eligible",
                "reason": "Adult OKU replacement is processed under the 10-year validity schedule."
              }
            },
            "validity_10_year": {
              "adult_18_to_59_years": {
                "first_loss": 550,
                "second_loss": 850,
                "third_loss": 1350
              },
              "senior_citizens_60_and_older": {
                "first_loss": 375,
                "second_loss": 675,
                "third_loss": 1175
              },
              "oku_18_and_older": {
                "first_loss": 200,
                "second_loss": 500,
                "third_loss": 1000
              },
              "applicants_under_18": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available to applicants under 18."
              },
              "children_under_12_years": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available to children under 12."
              },
              "oku_under_18": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available to OKU under 18."
              },
              "students_under_21_degree_abroad": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available under student concession."
              },
              "hajj_pilgrims": {
                "status": "not_eligible",
                "reason": "Ten-year validity not available under Hajj concession."
              }
            }
          },
          "lost_passport_replacement_penalties": {
            "standard_adults_13_to_59": {
              "first_loss": 400,
              "second_loss": 700,
              "third_loss": 1200
            },
            "children_under_12_and_oku": {
              "first_loss": 300,
              "second_loss": 600,
              "third_loss": 1100
            }
          },
          "fee_records": [
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 200,
              "emergency_surcharge": 0,
              "total_payable": 200,
              "applicant_category": "adult_18_to_59_years",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "5_years",
              "discount_eligibility": "Standard statutory adult rate for 5-year passport.",
              "applicable_conditions": "Malaysian adults aged 18 to 59.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 350,
              "base_amount": 350,
              "emergency_surcharge": 0,
              "total_payable": 350,
              "applicant_category": "adult_18_to_59_years",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "10_years",
              "discount_eligibility": "Standard statutory adult rate for 10-year passport.",
              "applicable_conditions": "Malaysian adults aged 18 to 59.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 200,
              "emergency_surcharge": 0,
              "total_payable": 200,
              "applicant_category": "applicants_under_18",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Standard youth rate for applicants aged 12 to 17. Not eligible for 10-year validity.",
              "applicable_conditions": "Applicants aged 12 to 17 years.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "children_under_12_years",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Statutory concession for children under 12 years (0 to 11). Not eligible for 10-year validity.",
              "applicable_conditions": "Children under 12 years of age.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "senior_citizens_60_and_older",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "5_years",
              "discount_eligibility": "Statutory 50% concession for senior citizens aged 60+ (5-year passport).",
              "applicable_conditions": "Senior citizens aged 60 and older.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 175,
              "base_amount": 175,
              "emergency_surcharge": 0,
              "total_payable": 175,
              "applicant_category": "senior_citizens_60_and_older",
              "application_channel": "domestic_counter_or_online",
              "validity_period": "10_years",
              "discount_eligibility": "Statutory 50% concession for senior citizens aged 60+ (10-year passport).",
              "applicable_conditions": "Senior citizens aged 60 and older.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "students_under_21_degree_abroad",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Concession rate for students under 21 pursuing a Bachelor degree overseas.",
              "applicable_conditions": "Letter of offer and student visa required.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "hajj_pilgrims",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Concession rate for pilgrims performing Hajj.",
              "applicable_conditions": "Letter from Lembaga Tabung Haji required.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "oku_under_18",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "100% statutory fee exemption for OKU cardholders under 18 (5-year passport only).",
              "applicable_conditions": "Must present official OKU registration card issued by JKM. Minors under 18 ineligible for 10-year validity.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "oku_18_and_older",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "100% statutory fee exemption for OKU cardholders aged 18+ (issued 10-year passport).",
              "applicable_conditions": "Must present official OKU registration card issued by JKM. Adult OKU applicants receive 10-year validity.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 400,
              "base_amount": 200,
              "emergency_surcharge": 200,
              "total_payable": 400,
              "applicant_category": "lost_passport_adult_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for adult 5-year passport first loss (RM 200 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 550,
              "base_amount": 350,
              "emergency_surcharge": 200,
              "total_payable": 550,
              "applicant_category": "lost_passport_adult_10yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "Replacement fee for adult 10-year passport first loss (RM 350 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 300,
              "base_amount": 100,
              "emergency_surcharge": 200,
              "total_payable": 300,
              "applicant_category": "lost_passport_child_under_12_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for child under 12 5-year passport first loss (RM 100 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 300,
              "base_amount": 100,
              "emergency_surcharge": 200,
              "total_payable": 300,
              "applicant_category": "lost_passport_senior_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for senior citizen 5-year passport first loss (RM 100 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 375,
              "base_amount": 175,
              "emergency_surcharge": 200,
              "total_payable": 375,
              "applicant_category": "lost_passport_senior_10yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "Replacement fee for senior citizen 10-year passport first loss (RM 175 base + RM 200 penalty).",
              "applicable_conditions": "Police report and Borang IM.42c required; subject to DG evaluation.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 0,
              "emergency_surcharge": 200,
              "total_payable": 200,
              "applicant_category": "lost_passport_oku_under_18_5yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "5_years",
              "discount_eligibility": "Replacement fee for OKU under 18 first loss (RM 0 base + RM 200 penalty).",
              "applicable_conditions": "Must present JKM card, police report and Borang IM.42c.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "MYR",
              "amount": 200,
              "base_amount": 0,
              "emergency_surcharge": 200,
              "total_payable": 200,
              "applicant_category": "lost_passport_oku_18_and_older_10yr_first_loss",
              "application_channel": "domestic_counter",
              "validity_period": "10_years",
              "discount_eligibility": "Replacement fee for OKU aged 18+ first loss (RM 0 base + RM 200 penalty).",
              "applicable_conditions": "Must present JKM card, police report and Borang IM.42c.",
              "official_source_url": "https://www.imi.gov.my/index.php/perkhidmatan-utama/pasport/pasport-malaysia-antarabangsa/",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        }
      }
    },
    "trusted_domains": [
      "imi.gov.my"
    ],
    "fee_review_notes": [
      "The 10-year RM350 option was reported in the press as starting in June 2026; confirm the start date with the Immigration Department (JIM). PMD/PMR and PMA dependants fees are not confirmed."
    ]
  },
  "NP": {
    "country_code": "NP",
    "country_name": "Nepal",
    "authority_name": "Department of Passports (राहदानी विभाग), Ministry of Foreign Affairs",
    "official_portal_url": "https://nepalpassport.gov.np/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "District Administration Offices (DAO), Area Administration Offices & DoP Kathmandu",
        "application_channel": "domestic",
        "source_url": "https://emrtds.nepalpassport.gov.np/"
      },
      {
        "name": "Nepali Diplomatic Missions Abroad (Embassies & Consulates General)",
        "application_channel": "consular",
        "source_url": "https://nepalpassport.gov.np/"
      }
    ],
    "age_bands": [
      {
        "label": "Minor under 10 years",
        "min_age": 0,
        "max_age": 9,
        "age_basis_source": "https://nepalpassport.gov.np/"
      },
      {
        "label": "Minor 10 to 15 years",
        "min_age": 10,
        "max_age": 15,
        "age_basis_source": "https://nepalpassport.gov.np/"
      },
      {
        "label": "Adult (16 years and older)",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://nepalpassport.gov.np/"
      }
    ],
    "sources": [
      {
        "url": "https://nepalpassport.gov.np/",
        "publisher": "Department of Passports, Nepal",
        "page_title": "राहदानी विभाग (Department of Passports Official Portal)",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://emrtds.nepalpassport.gov.np/",
        "publisher": "Department of Passports, Nepal",
        "page_title": "Online e-Passport Pre-Enrollment System",
        "checked_at": "2026-10-19"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "All Nepali citizens applying for an e-Passport must pre-enroll online at emrtds.nepalpassport.gov.np and obtain a verified National Identity Card (NID) number.",
            "source_url": "https://emrtds.nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Adult passports (16+) are issued with 10-year validity. Minors under 16 are issued with 5-year validity.",
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Fill out online pre-enrollment form on emrtds.nepalpassport.gov.np and select appointment location and time.",
            "source_url": "https://emrtds.nepalpassport.gov.np/"
          },
          {
            "step": "Pay the statutory fee through ConnectIPS, bank voucher, or designated revenue counter.",
            "source_url": "https://nepalpassport.gov.np/"
          },
          {
            "step": "Attend appointment with printed pre-enrollment slip, original Citizenship Certificate, and verified NID number for live biometric photo, fingerprints, and iris capture.",
            "source_url": "https://nepalpassport.gov.np/"
          },
          {
            "step": "Collect the e-Passport upon receiving SMS notification from the issuing office.",
            "source_url": "https://nepalpassport.gov.np/"
          }
        ],
        "documents": [
          {
            "document_name": "Original Nepali Citizenship Certificate (Nagarikta)",
            "requiredness": "required",
            "conditions": "Issued by District Administration Office.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "National Identity Card (NID) Number",
            "requiredness": "required",
            "conditions": "Verified NID number (or NID slip) issued by Department of National ID and Civil Registration is mandatory for adult domestic applicants.",
            "accepted_alternatives": [],
            "original_or_copy": "Official NID slip / card",
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Printed Pre-Enrollment Application Slip with Barcode",
            "requiredness": "required",
            "conditions": "Generated from emrtds.nepalpassport.gov.np.",
            "accepted_alternatives": [],
            "original_or_copy": "Printed slip",
            "source_url": "https://emrtds.nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "NPR",
          "fiscal_year": 2026,
          "statutory_source": "Department of Passports, Nepal — official fee table",
          "fee_records": [
            {
              "currency": "NPR",
              "amount": 12000,
              "base_amount": 12000,
              "emergency_surcharge": 0,
              "total_payable": 12000,
              "applicant_category": "adult_new_or_renewal_34p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "New / renewal, 34 pages (official fee table)",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 20000,
              "base_amount": 20000,
              "emergency_surcharge": 0,
              "total_payable": 20000,
              "applicant_category": "adult_new_or_renewal_66p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "New / renewal, 66 pages (official fee table)",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 9500,
              "base_amount": 9500,
              "emergency_surcharge": 0,
              "total_payable": 9500,
              "applicant_category": "minor_under_10_new_or_renewal_34p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Minors under 10, 34 pages",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 14500,
              "base_amount": 14500,
              "emergency_surcharge": 0,
              "total_payable": 14500,
              "applicant_category": "minor_under_10_new_or_renewal_66p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Minors under 10, 66 pages",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 17000,
              "base_amount": 17000,
              "emergency_surcharge": 0,
              "total_payable": 17000,
              "applicant_category": "lost_damaged_34p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Lost / torn pages / damaged / unusable, 34 pages",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 25000,
              "base_amount": 25000,
              "emergency_surcharge": 0,
              "total_payable": 25000,
              "applicant_category": "lost_damaged_66p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Lost / torn pages / damaged / unusable, 66 pages",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 14500,
              "base_amount": 14500,
              "emergency_surcharge": 0,
              "total_payable": 14500,
              "applicant_category": "lost_damaged_minor_under_10_34p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Lost / damaged, minors under 10, 34 pages",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 19500,
              "base_amount": 19500,
              "emergency_surcharge": 0,
              "total_payable": 19500,
              "applicant_category": "lost_damaged_minor_under_10_66p",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Lost / damaged, minors under 10, 66 pages",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "official_error_replacement",
              "application_channel": "general_regular",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Official error: free of cost",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-25",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 19000,
              "base_amount": 12000,
              "emergency_surcharge": 7000,
              "total_payable": 19000,
              "applicant_category": "urgent_34p",
              "application_channel": "department_of_passports_kathmandu",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Urgent service at Department of Passports. Official page states NPR 7,000 as an ADDITIONAL fee on top of the regular fee; total shown is base + additional.",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-20",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "NPR",
              "amount": 32000,
              "base_amount": 20000,
              "emergency_surcharge": 12000,
              "total_payable": 32000,
              "applicant_category": "urgent_66p",
              "application_channel": "department_of_passports_kathmandu",
              "validity_period": "not_stated_on_official_fee_page",
              "applicable_conditions": "Urgent service at Department of Passports. Official page states NPR 12,000 as an ADDITIONAL fee on top of the regular fee; total shown is base + additional.",
              "official_source_url": "https://nepalpassport.gov.np/en/process/process-20",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            }
          ],
          "fee_review_notes": [
            "Fees replaced on 2026-11-28 with the figures on nepalpassport.gov.np (fee table and urgent-service page). Earlier figures (NPR 5,000 / 10,000) could not be found on any official page and were removed.",
            "The official pages state no effective date and no overseas (consular) fee; overseas fees are not listed here — check the Nepali mission in your country."
          ]
        },
        "sources": [
          {
            "url": "https://nepalpassport.gov.np/",
            "publisher": "Department of Passports, Nepal",
            "page_title": "Passport Fees and Tariffs",
            "checked_at": "2026-10-19",
            "homepage_claim_exception": true,
            "exception_rationale": "Official Nepal Department of Passports portal for statutory requirements and tariffs",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Nepali citizens can renew an e-Passport within 1 year before expiry or anytime after expiry by applying through emrtds.nepalpassport.gov.np.",
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Select Renewal option on emrtds.nepalpassport.gov.np, enter old passport number and citizenship details.",
            "source_url": "https://emrtds.nepalpassport.gov.np/"
          },
          {
            "step": "Attend appointment with existing passport booklet, Citizenship certificate, and NID number.",
            "source_url": "https://nepalpassport.gov.np/"
          }
        ],
        "documents": [
          {
            "document_name": "Existing Passport Booklet",
            "requiredness": "required",
            "conditions": "Original old passport booklet.",
            "accepted_alternatives": [],
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Nepali Citizenship Certificate & NID",
            "requiredness": "required",
            "conditions": "Original Nagarikta and verified NID.",
            "accepted_alternatives": [],
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://nepalpassport.gov.np/",
            "publisher": "Department of Passports, Nepal",
            "page_title": "Re-issue of e-Passport",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passports for minors under 16 have 5-year validity. Issued based on Minor Identity Certificate (Nabalak Parichayapatra) and parents citizenship documents.",
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Parent fills out pre-enrollment for minor using Minor ID Certificate (Nabalak Parichayapatra).",
            "source_url": "https://emrtds.nepalpassport.gov.np/"
          },
          {
            "step": "Child and parent appear in person at DAO or DoP with original birth certificate, Nabalak Parichayapatra, parents citizenship, and marriage registration certificate.",
            "source_url": "https://nepalpassport.gov.np/"
          }
        ],
        "documents": [
          {
            "document_name": "Minor Identity Certificate (Nabalak Parichayapatra)",
            "requiredness": "required",
            "conditions": "Issued by District Administration Office.",
            "accepted_alternatives": [],
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Parents Citizenship Certificates & Marriage Certificate",
            "requiredness": "required",
            "conditions": "Both parents Nagarikta and formal civil marriage registration.",
            "accepted_alternatives": [],
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://nepalpassport.gov.np/",
            "publisher": "Department of Passports, Nepal",
            "page_title": "Minor Passport Requirements",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost or damaged passports require an official Nepal Police report and carry a double fee penalty (NPR 10,000 at DAO / NPR 17,000 at DoP Kathmandu).",
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Obtain official police loss verification report from Nepal Police.",
            "source_url": "https://nepalpassport.gov.np/"
          },
          {
            "step": "Pre-enroll online under Lost/Damaged category and attend appointment with police report and Nagarikta.",
            "source_url": "https://nepalpassport.gov.np/"
          }
        ],
        "documents": [
          {
            "document_name": "Nepal Police Loss Report",
            "requiredness": "required",
            "conditions": "Official police verification report certifying passport loss.",
            "accepted_alternatives": [],
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Citizenship Certificate and NID",
            "requiredness": "required",
            "conditions": "Original documents.",
            "accepted_alternatives": [],
            "source_url": "https://nepalpassport.gov.np/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://nepalpassport.gov.np/",
            "publisher": "Department of Passports, Nepal",
            "page_title": "Lost Passport Replacement",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "nepalpassport.gov.np"
    ],
    "fee_review_notes": [
      "Official Nepal pages show different fees by channel (Department of Passports, district offices, embassies). The amounts below do not match the Department of Passports page and are not confirmed. Check nepalpassport.gov.np."
    ]
  },
  "NZ": {
    "country_code": "NZ",
    "country_name": "New Zealand",
    "authority_name": "Te Tari Taiwhenua · Department of Internal Affairs",
    "official_portal_url": "https://www.passports.govt.nz/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      "NZ",
      "NZL",
      "554"
    ],
    "age_bands": {
      "adult_minimum_age": 16,
      "child_upper_age": 15,
      "standard_adult_validity_years": 10,
      "child_validity_years": 5
    },
    "sources": [
      {
        "url": "https://www.passports.govt.nz/passport-costs",
        "publisher": "Te Tari Taiwhenua Department of Internal Affairs",
        "page_title": "Passport Costs & Service Levels",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.passports.govt.nz/",
        "publisher": "Te Tari Taiwhenua Department of Internal Affairs",
        "page_title": "Online Passport Application Portal",
        "checked_at": "2026-10-19",
        "homepage_claim_exception": true,
        "exception_rationale": "Official New Zealand Department of Internal Affairs passport portal for requirements and procedures",
        "claims": [
          "documents",
          "eligibility",
          "steps"
        ]
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicants aged 16 and over receive a 10-year validity passport; children under 16 receive a 5-year validity passport.",
            "source_url": "https://www.passports.govt.nz/passport-costs",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "First-time adult applicants require a RealMe account and an eligible New Zealand identity referee who has known them for at least 1 year and holds a valid NZ passport.",
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Log in to passports.govt.nz using a RealMe verified account.",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Upload a digital passport photo meeting DIA technical biometric specifications.",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Provide contact details of an eligible New Zealand passport holder to act as your identity referee.",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Select standard (NZD 247 adult / NZD 144 child), urgent (NZD 494 adult / NZD 391 child), or after-hours callout service (NZD 1,001 adult / NZD 898 child) and pay official fees online. Note courier delivery is an additional cost.",
            "source_url": "https://www.passports.govt.nz/passport-costs"
          }
        ],
        "documents": [
          {
            "document_name": "Digital Passport Photo",
            "requiredness": "required",
            "conditions": "High quality color digital photograph complying with DIA specifications.",
            "accepted_alternatives": [],
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Identity Referee Details",
            "requiredness": "required",
            "conditions": "Must be aged 16+, hold a valid NZ passport, have known applicant for 1+ year, not be related or live at same address.",
            "accepted_alternatives": [],
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "NZD",
          "fiscal_year": 2026,
          "statutory_source": "Passports Act 1992 & Passports Regulations (Department of Internal Affairs published fee schedule)",
          "standard_service_nzd": {
            "adult_10_year": 247,
            "child_5_year": 144,
            "turnaround_working_days": "Up to 10 to 15 working days"
          },
          "urgent_service_nzd": {
            "adult_10_year": 494,
            "child_5_year": 391,
            "turnaround_working_days": "Up to 3 working days"
          },
          "after_hours_callout_service_nzd": {
            "adult_10_year": 1001,
            "child_5_year": 898,
            "turnaround": "Immediate emergency turnaround outside normal business hours"
          },
          "courier_delivery_cost_note": "Courier delivery within New Zealand and international destinations is an additional cost and is not included in the passport fee.",
          "fee_records": [
            {
              "currency": "NZD",
              "amount": 247,
              "base_amount": 247,
              "emergency_surcharge": 0,
              "total_payable": 247,
              "applicant_category": "adult_16_and_over",
              "application_channel": "online_standard",
              "validity_period": "10_years",
              "discount_eligibility": "Standard adult rate.",
              "applicable_conditions": "Standard online service (ready in up to 10–15 working days). Courier delivery is an additional cost.",
              "official_source_url": "https://www.passports.govt.nz/passport-costs",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "NZD",
              "amount": 144,
              "base_amount": 144,
              "emergency_surcharge": 0,
              "total_payable": 144,
              "applicant_category": "child_under_16",
              "application_channel": "online_standard",
              "validity_period": "5_years",
              "discount_eligibility": "Statutory child concession.",
              "applicable_conditions": "Standard service for children under 16 (ready in up to 10–15 working days). Courier delivery is an additional cost.",
              "official_source_url": "https://www.passports.govt.nz/passport-costs",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "NZD",
              "amount": 494,
              "base_amount": 494,
              "emergency_surcharge": 0,
              "total_payable": 494,
              "applicant_category": "adult_urgent",
              "application_channel": "online_urgent",
              "validity_period": "10_years",
              "discount_eligibility": "Official urgent service total fee.",
              "applicable_conditions": "Urgent service total fee (ready in up to 3 working days). Courier delivery is an additional cost.",
              "official_source_url": "https://www.passports.govt.nz/passport-costs",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "NZD",
              "amount": 391,
              "base_amount": 391,
              "emergency_surcharge": 0,
              "total_payable": 391,
              "applicant_category": "child_urgent",
              "application_channel": "online_urgent",
              "validity_period": "5_years",
              "discount_eligibility": "Official urgent child service total fee.",
              "applicable_conditions": "Urgent service total fee for children under 16 (ready in up to 3 working days). Courier delivery is an additional cost.",
              "official_source_url": "https://www.passports.govt.nz/passport-costs",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "NZD",
              "amount": 1001,
              "base_amount": 1001,
              "emergency_surcharge": 0,
              "total_payable": 1001,
              "applicant_category": "adult_after_hours_callout",
              "application_channel": "after_hours_callout",
              "validity_period": "10_years",
              "discount_eligibility": "Total official fee for after-hours emergency callout service.",
              "applicable_conditions": "Total fee for urgent after-hours callout service outside normal business hours. Courier delivery is an additional cost.",
              "official_source_url": "https://www.passports.govt.nz/passport-costs",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "NZD",
              "amount": 898,
              "base_amount": 898,
              "emergency_surcharge": 0,
              "total_payable": 898,
              "applicant_category": "child_after_hours_callout",
              "application_channel": "after_hours_callout",
              "validity_period": "5_years",
              "discount_eligibility": "Total official fee for child after-hours emergency callout service.",
              "applicable_conditions": "Total fee for child after-hours callout service outside normal business hours. Courier delivery is an additional cost.",
              "official_source_url": "https://www.passports.govt.nz/passport-costs",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.passports.govt.nz/passport-costs",
            "publisher": "Te Tari Taiwhenua Department of Internal Affairs",
            "page_title": "Passport Costs",
            "checked_at": "2026-10-19",
            "claim_scope": "statutory_fee_schedule"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Adults renewing an existing passport can apply online using their previous passport details without needing a new identity referee if identity was already confirmed.",
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Log in to passports.govt.nz, enter previous passport number, and upload new digital photo.",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Pay official fee (Standard NZD 247 or Urgent NZD 494) online; courier delivery is an additional cost.",
            "source_url": "https://www.passports.govt.nz/passport-costs"
          }
        ],
        "documents": [
          {
            "document_name": "Previous New Zealand Passport",
            "requiredness": "required",
            "conditions": "Number and expiry date entered online; physical book does not normally need to be returned if expired.",
            "accepted_alternatives": [],
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.passports.govt.nz/passport-costs",
            "publisher": "Te Tari Taiwhenua Department of Internal Affairs",
            "page_title": "Renew Adult Passport",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Child passports have 5-year maximum validity for applicants under 16. Both parents or legal guardians must provide consent.",
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Parent or legal guardian applies online at passports.govt.nz on behalf of the child.",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Provide consent details and an identity referee who has known the child for at least 1 year (or since birth).",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Pay child statutory fee (Standard NZD 144 or Urgent NZD 391); courier delivery is an additional cost.",
            "source_url": "https://www.passports.govt.nz/passport-costs"
          }
        ],
        "documents": [
          {
            "document_name": "Child Digital Photo",
            "requiredness": "required",
            "conditions": "Must meet DIA biometric requirements; neutral expression with eyes open.",
            "accepted_alternatives": [],
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Parental Consent & Referee Confirmation",
            "requiredness": "required",
            "conditions": "Consent given online or via signed consent form.",
            "accepted_alternatives": [],
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.passports.govt.nz/passport-costs",
            "publisher": "Te Tari Taiwhenua Department of Internal Affairs",
            "page_title": "Child Passports",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost, stolen, or damaged passports must be cancelled immediately online or by phone to prevent identity fraud.",
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Report the passport lost or stolen immediately on passports.govt.nz or by calling DIA.",
            "source_url": "https://www.passports.govt.nz/"
          },
          {
            "step": "Submit replacement application online and pay the replacement fee (Standard NZD 247 adult / NZD 144 child, or Urgent NZD 494 / NZD 391). Courier delivery is an additional cost.",
            "source_url": "https://www.passports.govt.nz/passport-costs"
          }
        ],
        "documents": [
          {
            "document_name": "Statement of Lost/Stolen Passport",
            "requiredness": "required",
            "conditions": "Details of when and where the passport was lost or stolen.",
            "accepted_alternatives": [],
            "source_url": "https://www.passports.govt.nz/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.passports.govt.nz/passport-costs",
            "publisher": "Te Tari Taiwhenua Department of Internal Affairs",
            "page_title": "Lost or Stolen Passports",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "passports.govt.nz"
    ],
    "fee_review_notes": [
      "Non-residents applying online do not pay GST on standard and urgent fees."
    ]
  },
  "SG": {
    "country_code": "SG",
    "country_name": "Singapore",
    "authority_name": "Immigration & Checkpoints Authority (ICA), Ministry of Home Affairs",
    "official_portal_url": "https://www.ica.gov.sg/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "MyICA Online Portal & ICA Building (Kallang Road) / SingPost Outlets",
        "application_channel": "domestic",
        "source_url": "https://eservices.ica.gov.sg/esvclandingpage/myica"
      },
      {
        "name": "Singapore Overseas Missions (High Commissions, Embassies, Consulates)",
        "application_channel": "consular",
        "source_url": "https://www.mfa.gov.sg/"
      }
    ],
    "age_bands": [
      {
        "label": "Child (Under 16 years of age)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.ica.gov.sg/"
      },
      {
        "label": "Adult (16 years and older)",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://www.ica.gov.sg/"
      }
    ],
    "sources": [
      {
        "url": "https://www.ica.gov.sg/",
        "publisher": "Immigration & Checkpoints Authority, Singapore",
        "page_title": "ICA Singapore Official Portal",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.ica.gov.sg/enter-transit-depart/more-information/singapore-citizenship/singapore-passport",
        "publisher": "Immigration & Checkpoints Authority, Singapore",
        "page_title": "Apply for or Renew Singapore Passport",
        "checked_at": "2026-10-19",
        "claims": [
          "fee",
          "documents",
          "eligibility",
          "steps"
        ]
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Singapore citizens must submit applications online through MyICA using Singpass authentication.",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Passports issued to citizens aged 16 and above have a 10-year validity. Children under 16 are issued 5-year passports.",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Log in to MyICA using Singpass, complete online application form, and upload passport photo meeting ICA specifications.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "Pay the SGD 70 application fee online via PayNow, credit/debit card, or internet banking.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "Book collection appointment online upon receiving email/SMS notification that passport is ready.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "Collect passport in person at selected SingPost post office, or at ICA Building via automated iCollect biometric kiosks.",
            "source_url": "https://www.ica.gov.sg/"
          }
        ],
        "documents": [
          {
            "document_name": "Digital Passport Photograph",
            "requiredness": "required",
            "conditions": "Taken within last 3 months, plain white background, matt or semi-matt finish, even lighting without shadows or glasses glare.",
            "accepted_alternatives": [],
            "original_or_copy": "Digital upload (JPEG, max 2MB)",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "National Registration Identity Card (NRIC)",
            "requiredness": "required",
            "conditions": "Mandatory for citizens aged 15 and above upon collection.",
            "accepted_alternatives": [],
            "original_or_copy": "Original physical NRIC",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "SGD",
          "fiscal_year": 2026,
          "statutory_source": "Passports Act 2007 & Passports Regulations (Immigration & Checkpoints Authority)",
          "standard_online_sgd": 70,
          "counter_in_person_sgd": 80,
          "lost_passport_penalty_fees_sgd": {
            "first_loss": 50,
            "second_and_subsequent_loss": 100
          },
          "damaged_passport_fee_sgd": 50,
          "fee_records": [
            {
              "currency": "SGD",
              "amount": 70,
              "base_amount": 70,
              "emergency_surcharge": 0,
              "total_payable": 70,
              "applicant_category": "general_online",
              "application_channel": "online_myica",
              "validity_period": "10_years_or_5_years",
              "discount_eligibility": "Standard rate for all Singapore citizens applying online.",
              "applicable_conditions": "Online submission via MyICA.",
              "official_source_url": "https://www.ica.gov.sg/documents/passport/apply",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "SGD",
              "amount": 80,
              "base_amount": 80,
              "emergency_surcharge": 0,
              "total_payable": 80,
              "applicant_category": "counter_applicant",
              "application_channel": "in_person_ica",
              "validity_period": "10_years_or_5_years",
              "discount_eligibility": "In-person counter surcharge (+SGD 10).",
              "applicable_conditions": "Exceptional counter application at ICA Building.",
              "official_source_url": "https://www.ica.gov.sg/documents/passport/apply",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "SGD",
              "amount": 120,
              "base_amount": 70,
              "emergency_surcharge": 50,
              "total_payable": 120,
              "applicant_category": "first_loss_replacement",
              "application_channel": "online_myica",
              "validity_period": "10_years_or_5_years",
              "discount_eligibility": "Includes statutory SGD 50 first loss fee + SGD 70 booklet fee.",
              "applicable_conditions": "Replacement for 1st lost passport.",
              "official_source_url": "https://www.ica.gov.sg/documents/passport/apply",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "SGD",
              "amount": 170,
              "base_amount": 70,
              "emergency_surcharge": 100,
              "total_payable": 170,
              "applicant_category": "repeat_loss_replacement",
              "application_channel": "online_myica",
              "validity_period": "10_years_or_5_years",
              "discount_eligibility": "Includes statutory SGD 100 repeat loss penalty + SGD 70 booklet fee.",
              "applicable_conditions": "Replacement for 2nd or subsequent loss within 3 years.",
              "official_source_url": "https://www.ica.gov.sg/documents/passport/apply",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.ica.gov.sg/enter-transit-depart/more-information/singapore-citizenship/singapore-passport",
            "publisher": "Immigration & Checkpoints Authority, Singapore",
            "page_title": "Apply for or Renew Singapore Passport",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Citizens can apply for renewal anytime online; remaining validity up to 9 months will be carried over to the new 10-year passport.",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Log in to MyICA with Singpass, submit renewal application, and upload new photograph.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "Bring existing physical passport upon collection for invalidation.",
            "source_url": "https://www.ica.gov.sg/"
          }
        ],
        "documents": [
          {
            "document_name": "Existing Passport Booklet",
            "requiredness": "required",
            "conditions": "Must be brought to collection appointment for physical cancellation.",
            "accepted_alternatives": [],
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.ica.gov.sg/",
            "publisher": "Immigration & Checkpoints Authority, Singapore",
            "page_title": "Passport Renewal",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Child passports (under 16) are valid for 5 years. A parent must apply on behalf of the child using the parents Singpass account.",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Parent logs into MyICA, selects Child Passport, inputs child birth certificate number, and uploads child photo.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "Parent collects passport with child (child must be present for biometric identity confirmation if aged 6 and above).",
            "source_url": "https://www.ica.gov.sg/"
          }
        ],
        "documents": [
          {
            "document_name": "Child Birth Certificate or Citizenship Certificate",
            "requiredness": "required",
            "conditions": "Verified electronically against Dukcapil/ICA national registries.",
            "accepted_alternatives": [],
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.ica.gov.sg/",
            "publisher": "Immigration & Checkpoints Authority, Singapore",
            "page_title": "Child Passport Application",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost passports must be reported immediately via MyICA e-Service. First loss carries a statutory penalty of SGD 50; repeat loss within 3 years carries SGD 100 penalty.",
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Report lost passport immediately online through MyICA Report Lost Passport e-Service.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "If stolen or lost overseas, lodge a report with the local police department.",
            "source_url": "https://www.ica.gov.sg/"
          },
          {
            "step": "Apply for replacement passport online and pay replacement fee plus loss penalty.",
            "source_url": "https://www.ica.gov.sg/"
          }
        ],
        "documents": [
          {
            "document_name": "Online Loss Declaration / Police Report",
            "requiredness": "required",
            "conditions": "Police report mandatory if passport was stolen or lost through crime.",
            "accepted_alternatives": [],
            "source_url": "https://www.ica.gov.sg/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.ica.gov.sg/",
            "publisher": "Immigration & Checkpoints Authority, Singapore",
            "page_title": "Report Lost or Damaged Passport",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "ica.gov.sg",
      "mfa.gov.sg"
    ],
    "fee_review_notes": [
      "A newborn fee waiver applies to MyICA applications made before the first birthday."
    ]
  },
  "ES": {
    "country_code": "ES",
    "country_name": "Spain",
    "authority_name": "Dirección General de la Policía (Policía Nacional, Ministerio del Interior) & MAEC",
    "official_portal_url": "https://www.dgp.mir.es/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      {
        "name": "Comisarías de Policía Nacional (Cita Previa en España - Expedición en el acto)",
        "application_channel": "domestic",
        "source_url": "https://www.citapreviadnie.es/"
      },
      {
        "name": "Consulados Generales de España en el Exterior (Registro de Matrícula Consular)",
        "application_channel": "consular",
        "source_url": "https://www.exteriores.gob.es/"
      }
    ],
    "age_bands": [
      {
        "label": "Menores de 5 años",
        "min_age": 0,
        "max_age": 4,
        "age_basis_source": "https://www.dgp.mir.es/"
      },
      {
        "label": "Menores y jóvenes (5 a 29 años)",
        "min_age": 5,
        "max_age": 29,
        "age_basis_source": "https://www.dgp.mir.es/"
      },
      {
        "label": "Adultos (30 años en adelante)",
        "min_age": 30,
        "max_age": null,
        "age_basis_source": "https://www.dgp.mir.es/"
      }
    ],
    "sources": [
      {
        "url": "https://www.dgp.mir.es/",
        "publisher": "Policía Nacional, Ministerio del Interior, España",
        "page_title": "Documentación y Pasaportes",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.citapreviadnie.es/",
        "publisher": "Policía Nacional, España",
        "page_title": "Cita Previa DNI y Pasaporte",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Pasaportes-y-otros-documentos.aspx",
        "publisher": "Ministerio de Asuntos Exteriores, Unión Europea y Cooperación (MAEC)",
        "page_title": "Pasaportes y Salvoconductos en el Exterior",
        "checked_at": "2026-10-19",
        "claims": [
          "fee",
          "documents",
          "eligibility",
          "steps"
        ]
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Spanish citizens must schedule an in-person appointment at a Policía Nacional station (domestically) or Spanish Consulate (abroad). The passport is manufactured and delivered on the spot during domestic police appointments.",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Validity: 2 years for children under 5; 5 years for applicants aged 5 to 29; 10 years for adults aged 30 and older.",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Book appointment (Cita Previa) online at citapreviadnie.es or phone 060.",
            "source_url": "https://www.citapreviadnie.es/"
          },
          {
            "step": "Attend appointment at designated Comisaría de Policía with valid DNI, photograph, and statutory fee.",
            "source_url": "https://www.dgp.mir.es/"
          },
          {
            "step": "Provide live fingerprints, verify digital data on counter terminal, and pay €30.00 in cash or card (or pre-paid online).",
            "source_url": "https://www.dgp.mir.es/"
          },
          {
            "step": "Receive the physical biometric electronic passport immediately in person before leaving the counter.",
            "source_url": "https://www.dgp.mir.es/"
          }
        ],
        "documents": [
          {
            "document_name": "Documento Nacional de Identidad (DNI)",
            "requiredness": "required",
            "conditions": "Original DNI in force (mandatory for all Spanish citizens resident in Spain aged 14+).",
            "accepted_alternatives": [],
            "original_or_copy": "Original DNI",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Recent Color Photograph (32 x 26 mm)",
            "requiredness": "conditional",
            "conditions": "White background, front view. Not required if DNI was renewed recently at a station with digital capture.",
            "accepted_alternatives": [],
            "original_or_copy": "Original physical photo",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "EUR",
          "fiscal_year": 2026,
          "statutory_source": "Ley de Presupuestos Generales del Estado & Tasas de la Policía Nacional",
          "standard_domestic_eur": 30,
          "large_family_exemption_eur": 0,
          "fee_records": [
            {
              "currency": "EUR",
              "amount": 30,
              "base_amount": 30,
              "emergency_surcharge": 0,
              "total_payable": 30,
              "applicant_category": "general_standard",
              "application_channel": "domestic_police_station",
              "validity_period": "2_5_or_10_years",
              "discount_eligibility": "Standard statutory rate for Spanish electronic passport.",
              "applicable_conditions": "Standard issuance at Comisarías de Policía.",
              "official_source_url": "https://www.dnielectronico.es/PortalDNIe/PRF1_Cons02.action?pag=REF_1086",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "familia_numerosa",
              "application_channel": "domestic_police_station",
              "validity_period": "2_5_or_10_years",
              "discount_eligibility": "100% statutory fee exemption.",
              "applicable_conditions": "Must present valid accreditation card of Familia Numerosa (General or Especial) under Ley 40/2003.",
              "official_source_url": "https://www.dnielectronico.es/PortalDNIe/PRF1_Cons02.action?pag=REF_1086",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.dgp.mir.es/",
            "publisher": "Policía Nacional, España",
            "page_title": "Tasa de Expedición del Pasaporte",
            "checked_at": "2026-10-19",
            "homepage_claim_exception": true,
            "exception_rationale": "Official Dirección General de la Policía portal for passport issuance fees and appointment procedures",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passports can be renewed when valid for less than 1 year or when all pages are full.",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Book appointment on citapreviadnie.es.",
            "source_url": "https://www.citapreviadnie.es/"
          },
          {
            "step": "Bring valid DNI and previous passport booklet to the appointment; new passport is issued on the spot.",
            "source_url": "https://www.dgp.mir.es/"
          }
        ],
        "documents": [
          {
            "document_name": "Existing Passport Booklet & Valid DNI",
            "requiredness": "required",
            "conditions": "Old passport is physically perforated and returned.",
            "accepted_alternatives": [],
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dgp.mir.es/",
            "publisher": "Policía Nacional, España",
            "page_title": "Renovación de Pasaporte",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Minors must appear in person accompanied by all persons exercising parental authority (patria potestad) or provide formal notary consent.",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Both parents attend the appointment with the minor and sign the official parental consent form before the police officer.",
            "source_url": "https://www.dgp.mir.es/"
          }
        ],
        "documents": [
          {
            "document_name": "Consentimiento Expreso de Quienes Ejerzan la Patria Potestad",
            "requiredness": "required",
            "conditions": "Executed in person before the police or via notarial deed/judicial resolution.",
            "accepted_alternatives": [
              "Poder Notarial de consentimiento",
              "Resolución judicial de patria potestad exclusiva"
            ],
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Certificación Literal de Nacimiento del Registro Civil",
            "requiredness": "conditional",
            "conditions": "Required if minor does not hold a DNI; issued within last 6 months for passport purposes.",
            "accepted_alternatives": [],
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dgp.mir.es/",
            "publisher": "Policía Nacional, España",
            "page_title": "Pasaportes para Menores",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "A lost or stolen passport must be reported immediately (Denuncia previa) before a replacement or provisional passport can be issued.",
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "File a theft or loss complaint at a Policía Nacional or Guardia Civil station (or foreign police abroad).",
            "source_url": "https://www.dgp.mir.es/"
          },
          {
            "step": "Book appointment and present complaint copy to obtain replacement passport or temporary Salvoconducto (consular travel document).",
            "source_url": "https://www.dgp.mir.es/"
          }
        ],
        "documents": [
          {
            "document_name": "Denuncia por Pérdida o Sustracción",
            "requiredness": "required",
            "conditions": "Official police complaint document.",
            "accepted_alternatives": [],
            "source_url": "https://www.dgp.mir.es/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.dgp.mir.es/",
            "publisher": "Policía Nacional, España",
            "page_title": "Sustracción o Extravío de Pasaporte",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "mir.es",
      "citapreviadnie.es",
      "exteriores.gob.es"
    ],
    "fee_review_notes": [
      "Validity depends on age: 2 years (under 5), 5 years (under 30), 10 years (30+)."
    ]
  },
  "LK": {
    "country_code": "LK",
    "country_name": "Sri Lanka",
    "authority_name": "Department of Immigration and Emigration (DIE / Aapada)",
    "official_portal_url": "https://www.immigration.gov.lk/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      "LK",
      "LKA",
      "144"
    ],
    "age_bands": {
      "adult_minimum_age": 16,
      "child_upper_age": 15,
      "standard_adult_validity_years": 10,
      "child_minor_validity_years": 3
    },
    "sources": [
      {
        "url": "https://www.immigration.gov.lk/pages_e.php?id=8",
        "publisher": "Department of Immigration and Emigration Sri Lanka",
        "page_title": "Issuance of Passports & Fees",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.immigration.gov.lk/",
        "publisher": "Department of Immigration and Emigration Sri Lanka",
        "page_title": "Official Portal of the Department of Immigration & Emigration",
        "checked_at": "2026-10-19"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Sri Lankan citizens aged 16 and over are issued standard 10-year validity All Countries passports.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Children under 16 years of age may be issued either a 3-year minor passport (Normal: LKR 3,000 / Urgent: LKR 9,000) or a standard 10-year passport (Normal: LKR 10,000 / Urgent: LKR 20,000) upon submission of parental consent.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Applicants must obtain an official digital studio photo acknowledgment receipt from an authorized studio certified by the Department of Immigration and Emigration before attending biometric enrollment.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Visit an authorized photo studio certified by DIE to have a digital photograph taken and obtain a studio acknowledgment receipt with barcode.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Complete Form K. 35 A (Application for a Sri Lankan Travel Document) in English and local language.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Attend in person at DIE Head Office (Suhurupaya, Battaramulla) or regional offices (Kandy, Matara, Vavuniya, Kurunegala) for biometric fingerprint capture.",
            "source_url": "https://www.immigration.gov.lk/"
          },
          {
            "step": "Pay official fee at the bank counter inside DIE: All Countries Normal (LKR 10,000) or Urgent One-Day Service (LKR 20,000). Urgent passports are issued on the same day at Battaramulla.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          }
        ],
        "documents": [
          {
            "document_name": "National Identity Card (NIC)",
            "requiredness": "required",
            "conditions": "Original NIC issued by Department for Registration of Persons plus photocopy.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original Birth Certificate",
            "requiredness": "required",
            "conditions": "Must be issued by Divisional Secretariat (certified copy issued within 3 months recommended).",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Photo Studio Digital Acknowledgment Receipt",
            "requiredness": "required",
            "conditions": "Official acknowledgment slip containing reference number from DIE-authorized digital photo studio.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "LKR",
          "fiscal_year": 2026,
          "statutory_source": "Official Gazette Extraordinary of the Democratic Socialist Republic of Sri Lanka & DIE Fee Schedule (https://www.immigration.gov.lk/pages_e.php?id=8)",
          "standard_domestic_lkr": {
            "all_countries_normal": 10000,
            "all_countries_urgent_one_day": 20000,
            "child_under_16_three_year_normal": 3000,
            "child_under_16_three_year_urgent_one_day": 9000
          },
          "lost_passport_conditional_penalties_lkr": {
            "lost_within_1_year_of_issue": 20000,
            "lost_after_1_year_with_validity_remaining": 15000,
            "lost_after_validity_expired": 0
          },
          "fee_records": [
            {
              "currency": "LKR",
              "amount": 10000,
              "base_amount": 10000,
              "emergency_surcharge": 0,
              "total_payable": 10000,
              "applicant_category": "adult_16_and_over",
              "application_channel": "domestic_normal",
              "validity_period": "10_years",
              "discount_eligibility": "Standard All Countries statutory fee (Normal service).",
              "applicable_conditions": "All Countries 10-year validity passport under normal processing.",
              "official_source_url": "https://immigration.gov.lk/pages_e.php?id=8",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "LKR",
              "amount": 20000,
              "base_amount": 20000,
              "emergency_surcharge": 0,
              "total_payable": 20000,
              "applicant_category": "adult_16_and_over_urgent",
              "application_channel": "domestic_urgent_one_day",
              "validity_period": "10_years",
              "discount_eligibility": "Urgent One-Day Service rate (issued same day at Battaramulla Head Office).",
              "applicable_conditions": "All Countries 10-year validity passport issued same day.",
              "official_source_url": "https://immigration.gov.lk/pages_e.php?id=8",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "LKR",
              "amount": 3000,
              "base_amount": 3000,
              "emergency_surcharge": 0,
              "total_payable": 3000,
              "applicant_category": "child_under_16_three_year",
              "application_channel": "domestic_normal",
              "validity_period": "3_years",
              "discount_eligibility": "Statutory concession for children under 16 selecting 3-year validity (Normal service).",
              "applicable_conditions": "Children under 16 years for 3-year validity.",
              "official_source_url": "https://immigration.gov.lk/pages_e.php?id=8",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "LKR",
              "amount": 9000,
              "base_amount": 9000,
              "emergency_surcharge": 0,
              "total_payable": 9000,
              "applicant_category": "child_under_16_three_year_urgent",
              "application_channel": "domestic_urgent_one_day",
              "validity_period": "3_years",
              "discount_eligibility": "Statutory Urgent One-Day rate for children under 16 selecting 3-year validity.",
              "applicable_conditions": "Children under 16 years for 3-year validity under urgent same-day processing.",
              "official_source_url": "https://immigration.gov.lk/pages_e.php?id=8",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "LKR",
              "amount": 20000,
              "base_amount": 0,
              "emergency_surcharge": 20000,
              "total_payable": 20000,
              "applicant_category": "lost_passport_penalty_under_1_year",
              "application_channel": "domestic_penalty",
              "validity_period": "varies",
              "discount_eligibility": "Statutory penalty for passport lost within 1 year of issue date.",
              "applicable_conditions": "Penalty payable in addition to the passport issuance fee if the lost passport was issued within the preceding 12 months.",
              "official_source_url": "https://immigration.gov.lk/pages_e.php?id=8",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "LKR",
              "amount": 15000,
              "base_amount": 0,
              "emergency_surcharge": 15000,
              "total_payable": 15000,
              "applicant_category": "lost_passport_penalty_over_1_year",
              "application_channel": "domestic_penalty",
              "validity_period": "varies",
              "discount_eligibility": "Statutory penalty for passport lost after 1 year of issue date with validity remaining.",
              "applicable_conditions": "Penalty payable in addition to the passport issuance fee if the lost passport was issued more than 1 year ago and has unexpired validity.",
              "official_source_url": "https://immigration.gov.lk/pages_e.php?id=8",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "publisher": "Department of Immigration and Emigration Sri Lanka",
            "page_title": "Passport Fees and Processing Services",
            "checked_at": "2026-10-19",
            "claims": [
              "fee",
              "documents",
              "eligibility",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Sri Lankan citizens renewing an expired or expiring passport must submit their previous passport booklet for cancellation.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Obtain digital photo studio acknowledgment slip and complete Form K. 35 A.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Attend DIE office with original NIC, Birth Certificate, and previous passport booklet.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Pay renewal fee (Normal LKR 10,000 or Urgent LKR 20,000).",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          }
        ],
        "documents": [
          {
            "document_name": "Previous Sri Lankan Passport Booklet",
            "requiredness": "required",
            "conditions": "Original passport booklet; cancelled and returned to holder.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original National Identity Card (NIC)",
            "requiredness": "required",
            "conditions": "Plus copy.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "publisher": "Department of Immigration and Emigration Sri Lanka",
            "page_title": "Renewal Requirements",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "For children under 16, parents may opt for a 3-year minor passport (Normal: LKR 3,000 / Urgent: LKR 9,000) or a standard 10-year passport (Normal: LKR 10,000 / Urgent: LKR 20,000).",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Consent of both biological parents or legally appointed guardian is mandatory, confirmed via Form K. 35 A and letter of consent.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Take digital photo at DIE-certified photo studio for child and receive acknowledgment receipt.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Both parents accompany the child to DIE with original birth certificate, parents NICs, and marriage certificate.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Pay child statutory fee (3-year: LKR 3,000 normal / LKR 9,000 urgent; 10-year: LKR 10,000 normal / LKR 20,000 urgent).",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          }
        ],
        "documents": [
          {
            "document_name": "Original Child Birth Certificate",
            "requiredness": "required",
            "conditions": "Issued by Registrar of Births / Divisional Secretariat.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Parents NICs & Marriage Certificate",
            "requiredness": "required",
            "conditions": "Originals and copies of both parents national ID cards.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Letter of Parental Consent",
            "requiredness": "required",
            "conditions": "Signed by both parents granting consent for passport issuance.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "publisher": "Department of Immigration and Emigration Sri Lanka",
            "page_title": "Child Passport Requirements",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost passports must be reported immediately to the nearest police station to obtain a certified copy of the complaint (Form D.I.E. 39).",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Statutory penalty depends on date of issuance: LKR 20,000 if lost within 1 year of issue date; LKR 15,000 if lost after 1 year with validity remaining. No penalty applies if validity had already expired before loss.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Lodge complaint at local police station and obtain certified copy of police entry / Form D.I.E. 39.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Obtain digital studio photo acknowledgment receipt.",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          },
          {
            "step": "Attend DIE office with police report, NIC, and birth certificate; pay passport fee plus conditional penalty (LKR 20,000 if <1 year; LKR 15,000 if >1 year).",
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8"
          }
        ],
        "documents": [
          {
            "document_name": "Police Complaint Certified Copy / Form D.I.E. 39",
            "requiredness": "required",
            "conditions": "Original stamped police complaint citing lost passport details.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Original National Identity Card (NIC)",
            "requiredness": "required",
            "conditions": "Identity verification.",
            "accepted_alternatives": [],
            "source_url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.immigration.gov.lk/pages_e.php?id=8",
            "publisher": "Department of Immigration and Emigration Sri Lanka",
            "page_title": "Lost Passport Replacement",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "immigration.gov.lk"
    ],
    "fee_review_notes": [
      "A 10-year child passport option (LKR 10,000 normal / 20,000 urgent) also exists and is not listed here."
    ]
  },
  "ID": {
    "country_code": "ID",
    "country_name": "Indonesia",
    "authority_name": "Direktorat Jenderal Imigrasi (Ditjen Imigrasi, Kementerian Hukum dan HAM)",
    "official_portal_url": "https://www.imigrasi.go.id/",
    "rule_pack_status": "verified",
    "last_reviewed": "2026-11-26",
    "reviewed_by": "PassportReady Senior Research Analyst",
    "jurisdictions": [
      "ID",
      "IDN",
      "360"
    ],
    "age_bands": {
      "adult_minimum_age": 17,
      "child_upper_age": 16,
      "standard_adult_validity_years": 10,
      "child_validity_years": 5,
      "statutory_exceptions": [
        {
          "code": "LEGAL_MARRIAGE_UNDER_17",
          "citation": "Permenkumham No. 18/2022 Pasal 2A ayat (1) dan (2)",
          "rule": "WNI di bawah 17 tahun yang telah menikah secara sah memenuhi syarat untuk paspor dengan masa berlaku 10 tahun dengan menyertakan bukti perkawinan yang sah (Buku Nikah / Akta Perkawinan).",
          "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/"
        }
      ]
    },
    "sources": [
      {
        "url": "https://www.imigrasi.go.id/id/biaya-paspor/",
        "publisher": "Direktorat Jenderal Imigrasi",
        "page_title": "Tarif Paspor dan Penerimaan Negara Bukan Pajak (PNBP)",
        "checked_at": "2026-10-19"
      },
      {
        "url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
        "publisher": "Direktorat Jenderal Imigrasi",
        "page_title": "Permohonan Paspor Baru Umum",
        "checked_at": "2026-10-19",
        "claims": [
          "documents",
          "eligibility",
          "steps"
        ]
      },
      {
        "url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
        "publisher": "Direktorat Jenderal Imigrasi",
        "page_title": "Permohonan Paspor Baru Anak di Bawah 17 Tahun",
        "checked_at": "2026-10-19"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Under Permenkumham No. 18/2022, 10-year validity is granted to Indonesian citizens aged 17 and older or those who are legally married.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Citizens under 17 years of age (who are unmarried) and dual-nationality children are granted passports with a maximum validity of 5 years.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "All domestic regular applications must be registered in advance through the official Aplikasi M-Paspor.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Download and register on Aplikasi M-Paspor (official Ditjen Imigrasi mobile app).",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/"
          },
          {
            "step": "Select passport type (Non-electronic or Electronic) and validity period (5 years for under 17 / general; 10 years for 17+ or married).",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/"
          },
          {
            "step": "Pay official PNBP fee via banking app, ATM, or marketplace (Tokopedia/Bukalapak/Indomaret) using the MPN billing code.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/"
          },
          {
            "step": "Attend scheduled appointment at chosen Kantor Imigrasi with original documents for biometric photo and fingerprint capture.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/"
          }
        ],
        "documents": [
          {
            "document_name": "Kartu Tanda Penduduk Elektronik (e-KTP)",
            "requiredness": "required",
            "conditions": "Original electronic national ID card (or Surat Keterangan Pengganti KTP from Dukcapil).",
            "accepted_alternatives": [
              "Surat Keterangan Pengganti KTP dari Dinas Dukcapil"
            ],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Kartu Keluarga (KK)",
            "requiredness": "required",
            "conditions": "Original Family Card with registered NIK.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Akta Kelahiran / Akta Perkawinan / Buku Nikah / Ijazah",
            "requiredness": "required",
            "conditions": "Must state applicant name, place and date of birth, and parents names. Spelling must strictly match KTP.",
            "accepted_alternatives": [
              "Akta Kelahiran",
              "Buku Nikah / Akta Perkawinan",
              "Ijazah Terakhir",
              "Surat Baptis"
            ],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "fees": {
          "currency": "IDR",
          "fiscal_year": 2026,
          "statutory_source": "Peraturan Pemerintah No. 28/2019 & No. 45/2024 tentang Jenis dan Tarif atas Jenis Penerimaan Negara Bukan Pajak (PNBP)",
          "passport_fees_by_product_and_validity_idr": {
            "paspor_biasa_non_elektronik_5_tahun": 350000,
            "paspor_biasa_non_elektronik_10_tahun": 650000,
            "paspor_biasa_elektronik_5_tahun": 650000,
            "paspor_biasa_elektronik_10_tahun": 950000
          },
          "express_same_day_surcharge": 1000000,
          "lost_passport_fine": 1000000,
          "damaged_passport_fine": 500000,
          "force_majeure_fine_exemption": 0,
          "fee_records": [
            {
              "currency": "IDR",
              "amount": 350000,
              "base_amount": 350000,
              "emergency_surcharge": 0,
              "total_payable": 350000,
              "applicant_category": "general_or_minor",
              "application_channel": "domestic_mpaspor",
              "validity_period": "5_years",
              "discount_eligibility": "Standard statutory rate for 5-year non-electronic passport booklet.",
              "applicable_conditions": "Paspor biasa non-elektronik masa berlaku 5 tahun (tersedia untuk semua usia termasuk anak di bawah 17 tahun).",
              "official_source_url": "https://www.imigrasi.go.id/biaya_imigrasi/index?lang=en-US",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 650000,
              "base_amount": 650000,
              "emergency_surcharge": 0,
              "total_payable": 650000,
              "applicant_category": "adult_17_and_over_or_married",
              "application_channel": "domestic_mpaspor",
              "validity_period": "10_years",
              "discount_eligibility": "Standard statutory rate for 10-year non-electronic passport booklet.",
              "applicable_conditions": "Paspor biasa non-elektronik masa berlaku 10 tahun (khusus WNI berusia 17 tahun ke atas atau sudah menikah).",
              "official_source_url": "https://www.imigrasi.go.id/biaya_imigrasi/index?lang=en-US",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 650000,
              "base_amount": 650000,
              "emergency_surcharge": 0,
              "total_payable": 650000,
              "applicant_category": "general_or_minor",
              "application_channel": "domestic_mpaspor",
              "validity_period": "5_years",
              "discount_eligibility": "Standard statutory rate for 5-year electronic passport booklet.",
              "applicable_conditions": "Paspor biasa elektronik (e-Passport) masa berlaku 5 tahun dengan chip biometrik.",
              "official_source_url": "https://www.imigrasi.go.id/biaya_imigrasi/index?lang=en-US",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 950000,
              "base_amount": 950000,
              "emergency_surcharge": 0,
              "total_payable": 950000,
              "applicant_category": "adult_17_and_over_or_married",
              "application_channel": "domestic_mpaspor",
              "validity_period": "10_years",
              "discount_eligibility": "Standard statutory rate for 10-year electronic passport booklet.",
              "applicable_conditions": "Paspor biasa elektronik (e-Passport) masa berlaku 10 tahun (khusus WNI berusia 17 tahun ke atas atau sudah menikah).",
              "official_source_url": "https://www.imigrasi.go.id/biaya_imigrasi/index?lang=en-US",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 1000000,
              "base_amount": 0,
              "emergency_surcharge": 1000000,
              "total_payable": 1000000,
              "applicant_category": "express_same_day_surcharge",
              "application_channel": "domestic_express",
              "validity_period": "varies",
              "discount_eligibility": "Statutory express service surcharge under PP PNBP.",
              "applicable_conditions": "Layanan percepatan paspor selesai pada hari yang sama (biaya beban tambahan IDR 1,000,000 di luar biaya buku paspor pilihan).",
              "official_source_url": "https://www.imigrasi.go.id/wni/paspor-baru/masyarakat-umum",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 1000000,
              "base_amount": 0,
              "emergency_surcharge": 1000000,
              "total_payable": 1000000,
              "applicant_category": "lost_passport_fine",
              "application_channel": "domestic_kantor_imigrasi",
              "validity_period": "varies",
              "discount_eligibility": "Statutory fine for lost passport.",
              "applicable_conditions": "Biaya beban paspor hilang (IDR 1,000,000) yang harus dibayar di samping biaya buku paspor baru setelah BAP.",
              "official_source_url": "https://www.imigrasi.go.id/wni/paspor-baru/masyarakat-umum",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 500000,
              "base_amount": 0,
              "emergency_surcharge": 500000,
              "total_payable": 500000,
              "applicant_category": "damaged_passport_fine",
              "application_channel": "domestic_kantor_imigrasi",
              "validity_period": "varies",
              "discount_eligibility": "Statutory fine for damaged passport.",
              "applicable_conditions": "Biaya beban paspor rusak (IDR 500,000) yang harus dibayar di samping biaya buku paspor baru.",
              "official_source_url": "https://www.imigrasi.go.id/wni/paspor-baru/masyarakat-umum",
              "effective_date": null,
              "verification_date": "2026-11-26",
              "date_checked": "2026-11-26",
              "verification_status": "verified"
            },
            {
              "currency": "IDR",
              "amount": 350000,
              "base_amount": 350000,
              "emergency_surcharge": 0,
              "total_payable": 350000,
              "applicant_category": "minor_under_17_conditional_marital_status",
              "application_channel": "domestic_kantor_imigrasi_or_mpaspor",
              "validity_period": "5_year_standard_or_10_year_if_married",
              "discount_eligibility": "Conditional statutory evaluation under Permenkumham No. 18/2022 Pasal 2A.",
              "applicable_conditions": "WNI di bawah 17 tahun: standar masa berlaku 5 tahun (Rp 350.000 / Rp 650.000); syarat 10 tahun (Rp 650.000 / Rp 950.000) memerlukan konfirmasi status perkawinan yang sah.",
              "official_source_url": "https://www.imigrasi.go.id/id/biaya-paspor/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-26",
              "verification_status": "unverified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "publisher": "Direktorat Jenderal Imigrasi",
            "page_title": "Tarif Paspor dan Layanan Keimigrasian",
            "checked_at": "2026-10-19",
            "claim_scope": "statutory_fee_schedule"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Indonesian citizens whose passport validity is ending (within 6 months of expiry) or full may apply for renewal (Penggantian Paspor).",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "For passports issued in Indonesia on or after 2009 with unchanged biometric data, simplified renewal requires only e-KTP and the existing passport booklet.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Submit renewal application through Aplikasi M-Paspor and choose Penggantian Paspor service.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/"
          },
          {
            "step": "Attend appointment at Kantor Imigrasi with e-KTP and existing passport booklet for biometric verification.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/"
          }
        ],
        "documents": [
          {
            "document_name": "Existing Passport Booklet (Paspor Lama)",
            "requiredness": "required",
            "conditions": "Original physical passport booklet must be presented; will be cancelled and returned.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Kartu Tanda Penduduk Elektronik (e-KTP)",
            "requiredness": "required",
            "conditions": "Original e-KTP.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + photocopy",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "publisher": "Direktorat Jenderal Imigrasi",
            "page_title": "Penggantian Paspor",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "minor_child": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Under Permenkumham No. 18/2022, children under 17 years of age are issued passports with 5-year maximum validity.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Both parents must give formal statutory consent, and both parents plus the child must be physically present at Kantor Imigrasi.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Register child application in Aplikasi M-Paspor under parent account.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/"
          },
          {
            "step": "Attend in-person appointment accompanied by both parents with original civil certificates and signed statement of parental consent.",
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/"
          }
        ],
        "documents": [
          {
            "document_name": "Akta Kelahiran Anak",
            "requiredness": "required",
            "conditions": "Original child birth certificate issued by Dukcapil.",
            "accepted_alternatives": [],
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "e-KTP of Both Parents",
            "requiredness": "required",
            "conditions": "Both mother and father electronic ID cards.",
            "accepted_alternatives": [],
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Akta Perkawinan / Buku Nikah Orang Tua",
            "requiredness": "required",
            "conditions": "Parents marriage certificate or civil registry record.",
            "accepted_alternatives": [],
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "Surat Pernyataan Orang Tua (Parental Consent Letter)",
            "requiredness": "required",
            "conditions": "Signed by both parents on official stamp duty (Meterai IDR 10,000).",
            "accepted_alternatives": [],
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-anak/",
            "publisher": "Direktorat Jenderal Imigrasi",
            "page_title": "Permohonan Paspor Anak",
            "checked_at": "2026-10-19"
          }
        ]
      },
      "lost_stolen": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Lost or damaged passports require a formal Police Report (Surat Keterangan Kehilangan Kepolisian) and a formal Investigation Process (Berita Acara Pemeriksaan - BAP) at Kantor Imigrasi.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "last_reviewed": "2026-10-19"
          },
          {
            "rule": "Under PP No. 28/2019, statutory non-tax revenue penalty of IDR 1,000,000 applies for lost passports, or IDR 500,000 for damaged passports, in addition to the booklet fee.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "steps": [
          {
            "step": "Immediately file a missing passport report at the local Police Station (Polsek/Polres) and obtain Surat Keterangan Kehilangan.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/"
          },
          {
            "step": "Appear in person at Kantor Imigrasi for formal interrogation and drafting of Berita Acara Pemeriksaan (BAP).",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/"
          },
          {
            "step": "Upon approval of the BAP by the Head of the Immigration Office, pay the statutory fine (IDR 1,000,000 for loss) plus the new passport booklet fee.",
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/"
          }
        ],
        "documents": [
          {
            "document_name": "Surat Tanda Penerimaan Laporan Kehilangan (Police Report)",
            "requiredness": "required",
            "conditions": "Official police report stating passport number, circumstances, and date of loss.",
            "accepted_alternatives": [],
            "source_url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "last_reviewed": "2026-10-19"
          },
          {
            "document_name": "e-KTP & Kartu Keluarga",
            "requiredness": "required",
            "conditions": "Proof of citizenship and registered identity.",
            "accepted_alternatives": [],
            "source_url": "https://www.imigrasi.go.id/id/permohonan-paspor-baru-untuk-masyarakat-secara-umum/",
            "last_reviewed": "2026-10-19"
          }
        ],
        "sources": [
          {
            "url": "https://www.imigrasi.go.id/id/biaya-paspor/",
            "publisher": "Direktorat Jenderal Imigrasi",
            "page_title": "Penggantian Paspor Karena Hilang atau Rusak",
            "checked_at": "2026-10-19"
          }
        ]
      }
    },
    "trusted_domains": [
      "imigrasi.go.id"
    ],
    "fee_review_notes": [
      "Fees come from the Directorate General of Immigration pages. The minor/marital-status condition is not confirmed on those pages."
    ]
  },
  "EG": {
    "country_code": "EG",
    "country_name": "Egypt",
    "authority_name": "Passports, Emigration and Nationality Administration (Ministry of Interior) / Ministry of Foreign Affairs, Consular Affairs (overseas)",
    "official_portal_url": "https://moi.gov.eg/passportsen_fr",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (Passports, Emigration and Nationality Administration, Ministry of Interior)",
        "application_channel": "domestic",
        "source_url": "https://moi.gov.eg/passportsen_fr"
      },
      {
        "name": "Overseas (Egyptian Embassies and Consulates, Ministry of Foreign Affairs)",
        "application_channel": "consular",
        "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 15)",
        "min_age": 0,
        "max_age": 14,
        "age_basis_source": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73"
      },
      {
        "label": "Adult (15 and over)",
        "min_age": 15,
        "max_age": null,
        "age_basis_source": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "First-time issuance (consular channel): a father or mother must attend to complete the application; originals must be shown.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "For newborns, proof of Egyptian identity of both parents is required.",
            "source_url": "https://cs.mfa.gov.eg/en/CHI/faq",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Apply in person at the Egyptian mission; the applicant (or a parent for a child) must attend.",
            "source_url": "https://cs.mfa.gov.eg/ar/QAT/faq"
          },
          {
            "step": "Submit the documents and copies and show originals for inspection; additional documents may be requested depending on the case.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73"
          },
          {
            "step": "Keep the application receipt; you are notified when the application arrives and must hand in the original receipt (and expired passport, if any) at collection.",
            "source_url": "https://cs.mfa.gov.eg/ar/QAT/faq"
          }
        ],
        "documents": [
          {
            "document_name": "Computerized (digitized) Egyptian birth certificate",
            "requiredness": "required",
            "conditions": "Original plus a copy; originals must be shown for inspection.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Egyptian computerized record",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Passports of both parents",
            "requiredness": "required",
            "conditions": "Father's and mother's passports, original plus a copy of each.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Computerized Egyptian marriage record of the parents (with the child's entry)",
            "requiredness": "required",
            "conditions": "Original plus a copy.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Egyptian computerized record",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Four recent 4x6 cm personal photos on a white background",
            "requiredness": "required",
            "conditions": "Four photos, 4x6 cm, white background.",
            "accepted_alternatives": [],
            "original_or_copy": "Photos",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "Four 4x6 cm photos on a white background (consular first-time issuance per MFA page). Live capture is not stated."
        },
        "fees": {
          "currency": "EGP",
          "fee_records": [
            {
              "currency": null,
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "consular_overseas",
              "validity_period": "not_confirmed",
              "discount_eligibility": "Fee amount not confirmed on an official page opened during research.",
              "applicable_conditions": "Overseas consular fee. The MFA passport service page and the consular FAQ state that fees are on a separate 'Transaction fees' page; the fees page opened (pages 1-2) listed only visa fees, with no passport entries.",
              "official_source_url": "https://cs.mfa.gov.eg/ar/MAR/transaction-fees",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "EGP",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "domestic_moi",
              "validity_period": "not_confirmed",
              "discount_eligibility": "Fee amount not confirmed on an official page opened during research.",
              "applicable_conditions": "Domestic Ministry of Interior fee. No official domestic fee page could be opened (moi.gov.eg and egypt.gov.eg service pages blocked automated access).",
              "official_source_url": "https://moi.gov.eg/passportsen_fr",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "consular_overseas": "Not stated for normal issuance on opened pages.",
          "domestic": "Not found",
          "lost_passport_replacement_overseas": "Approval from the Passport Authority in Cairo takes 20 to 60 days per the Doha consulate FAQ (a different section says about one month)."
        },
        "sources": [
          {
            "url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "publisher": "Ministry of Foreign Affairs, Egypt",
            "page_title": "Issuance or renewal of passport (Arabic)",
            "checked_at": "2026-11-28",
            "claims": [
              "documents",
              "eligibility"
            ]
          },
          {
            "url": "https://cs.mfa.gov.eg/en/CHI/faq",
            "publisher": "Ministry of Foreign Affairs, Egypt (consular FAQ)",
            "page_title": "FAQ",
            "checked_at": "2026-11-28",
            "claims": [
              "steps",
              "eligibility"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicant must attend in person (overseas). For under 15, a parent or legal guardian attends.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Males aged 29 and over must show military status documents.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Passport validity is 7 years with a valid National ID; 3 years if the National ID is expired or absent (3 years once only if absent, then 1 year until a National ID is issued).",
            "source_url": "https://cs.mfa.gov.eg/ar/QAT/faq",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Lost or damaged passport replacement requires prior approval from the Passports authority in Cairo, a local police report, and the applicant in person.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Attend the Egyptian mission in person with the current passport, National ID (or birth certificate if under 15) and photos.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73"
          },
          {
            "step": "For lost or damaged passports the mission first obtains approval from the Passports authority in Cairo.",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73"
          },
          {
            "step": "Collect the new passport by handing in the original receipt and the expired passport.",
            "source_url": "https://cs.mfa.gov.eg/ar/QAT/faq"
          }
        ],
        "documents": [
          {
            "document_name": "Current Egyptian passport",
            "requiredness": "required",
            "conditions": "Original plus a copy. Original expired passport and the application receipt are handed in when collecting the new passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Valid Egyptian National ID card (applicants over 15)",
            "requiredness": "required",
            "conditions": "Needed for 7-year validity. If expired: passport issued for 3 years only. If none: computerized birth certificate required and 3-year passport (once only), then 1 year until a National ID is obtained.",
            "accepted_alternatives": [
              "Computerized Egyptian birth certificate (if no or expired National ID, per FAQ)"
            ],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Computerized Egyptian birth certificate (applicants under 15)",
            "requiredness": "conditional",
            "conditions": "For renewal for applicants under 15; a parent or legal guardian must attend and bring a parent's passport (original + copy).",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Egyptian computerized record",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Attested school/university enrollment certificate marked 'Student Abroad'",
            "requiredness": "conditional",
            "conditions": "Only if the applicant wishes to be recorded as a student abroad.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Attested",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of military status (males aged 29 and over)",
            "requiredness": "conditional",
            "conditions": "One of: 'not required for conscription' card/certificate, military service completion certificate, exemption certificate, or letter from the Egyptian military attache confirming status and payment of the fine with the original receipt. Reserve officers over 45 submit Form (100).",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copies",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of marital status (female applicants over 15)",
            "requiredness": "conditional",
            "conditions": "Unmarried: written declaration. Married: attested computerized marriage record plus husband's passport. Divorced: attested divorce record. Widowed: computerized death record or attested foreign death certificate.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Attested by MFA where foreign",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Four recent 4x6 cm personal photos on a white background",
            "requiredness": "required",
            "conditions": "Four photos, 4x6 cm, white background.",
            "accepted_alternatives": [],
            "original_or_copy": "Photos",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "last_reviewed": "2026-11-28"
          }
        ],
        "sources": [
          {
            "url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
            "publisher": "Ministry of Foreign Affairs, Egypt",
            "page_title": "Issuance or renewal of passport (Arabic)",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://cs.mfa.gov.eg/ar/QAT/faq",
            "publisher": "Ministry of Foreign Affairs, Egypt (consular FAQ, Doha)",
            "page_title": "Frequently asked questions",
            "checked_at": "2026-11-28"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/73",
        "publisher": "Ministry of Foreign Affairs, Egypt",
        "page_title": "Issuance or renewal of passport",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mfa.gov.eg/js/ConsularServicesAndTransactions/Details/74",
        "publisher": "Ministry of Foreign Affairs, Egypt",
        "page_title": "Issuance or Renewal of an Egyptian Passport",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://cs.mfa.gov.eg/en/CHI/faq",
        "publisher": "Ministry of Foreign Affairs, Egypt (consular FAQ)",
        "page_title": "FAQ",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://cs.mfa.gov.eg/ar/QAT/faq",
        "publisher": "Ministry of Foreign Affairs, Egypt (consular FAQ)",
        "page_title": "Frequently asked questions",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mfa.gov.eg/ar/ConsularServicesAndTransactions/Details/2",
        "publisher": "Ministry of Foreign Affairs, Egypt",
        "page_title": "Temporary travel document for newborns",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://cs.mfa.gov.eg/ar/MAR/transaction-fees",
        "publisher": "Ministry of Foreign Affairs, Egypt (Masry Bil Kharij)",
        "page_title": "Transaction fees",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://moi.gov.eg/passportsen_fr",
        "publisher": "Ministry of Interior, Egypt",
        "page_title": "Passports, Emigration & Nationality Administration",
        "checked_at": "2026-11-28"
      }
    ],
    "trusted_domains": [
      "mfa.gov.eg",
      "cs.mfa.gov.eg",
      "moi.gov.eg",
      "egypt.gov.eg"
    ],
    "fee_review_notes": [
      "No passport fee amount could be confirmed. The MFA passport pages say fees are listed on a separate 'Transaction fees' page; pages 1-2 of that page showed only visa fees. Both fee records are therefore unverified with null amounts.",
      "Domestic (Ministry of Interior) document, fee and step details could not be read: moi.gov.eg and egypt.gov.eg service pages refused automated fetching (robots.txt unreachable). Only the Administration's about page was read. Documents and steps in this pack come from the MFA consular pages and apply to the overseas channel.",
      "Temporary travel document for newborns (MFA Details/2) lists no fee or validity. Not modelled as a separate service."
    ]
  },
  "AR": {
    "country_code": "AR",
    "country_name": "Argentina",
    "authority_name": "Registro Nacional de las Personas (RENAPER) / Registro Civil offices (domestic)",
    "official_portal_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (Registro Civil offices and Renaper Documentation Centers)",
        "application_channel": "domestic",
        "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Anyone travelling abroad, or wishing to correct data in their passport. Passport is needed abroad except for MERCOSUR member or associate countries, where the DNI can be used.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Applicants under 18 must be accompanied by a parent, legal guardian or representative (see documents).",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Choose the nearest Registro Civil in your jurisdiction, or book an appointment at a Renaper Documentation Center through the Mi Argentina app.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          },
          {
            "step": "Attend the chosen office with the appointment confirmation and payment receipt.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          },
          {
            "step": "Keep the application receipt (constancia de solicitud) and track status online with your ID at the Renaper tracking site.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          },
          {
            "step": "When the passport is mailed to your address, the applicant or an adult (18+) can receive it, presenting the application receipt.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Valid DNI card (tarjeta vigente)",
            "requiredness": "required",
            "conditions": "Applicants aged 18 or older.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Previous passport",
            "requiredness": "conditional",
            "conditions": "Page says it is recommended but not required.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Valid DNI of accompanying parent, legal guardian or representative",
            "requiredness": "conditional",
            "conditions": "Applicants under 18 must be accompanied by a parent, legal guardian or representative with a valid DNI.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Permit certified by a notary (escribano) or judge",
            "requiredness": "conditional",
            "conditions": "Under 18 when the parents are not present; must expressly cover passports, DNI, travel documents and similar.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Certified by notary or judge",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of legal representation (court order / guardianship testimony / authority authorization)",
            "requiredness": "conditional",
            "conditions": "Under 18 where representation is by a guardian or institution (court order or guardianship testimony with seal and signature; for a minor in a residential home, authorization signed and sealed by the competent authority; provisional guardianship for adoption purposes). Emancipated minors: judicial testimony signed by the competent official.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Judicial/official seal and signature",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Judicial testimony or authorization and guardian/curator DNI (incapacitated persons)",
            "requiredness": "conditional",
            "conditions": "Judicial testimony appointing the guardian or curator (or judicial authorization) when the companion appears with the applicant, the companion's DNI, and express consent of the holder of parental responsibility/guardianship/curatorship stating authority is not limited (otherwise judicial authorization).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Fee payment receipt",
            "requiredness": "required",
            "conditions": "Step 2 says to attend with the appointment confirmation and payment receipt.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": null,
          "details": "Not stated on the official page opened."
        },
        "fees": {
          "currency": "ARS",
          "fee_records": [
            {
              "currency": "ARS",
              "amount": 100000,
              "base_amount": 100000,
              "emergency_surcharge": null,
              "total_payable": 100000,
              "applicant_category": "standard_passport_first",
              "application_channel": "domestic",
              "validity_period": "10 years (applicants 18 or older); 5 years (under 18), from issue date",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Single arancel shown on the official procedure page; the page does not distinguish first issue from renewal or by age. The page shows only the '$' symbol with no currency code (ARS inferred from the Argentine government page).",
              "official_source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "domestic": "Page lists 15 minutes for the in-person procedure; issuance is subject to document verification and external controls, regardless of delivery method.",
          "overseas": "Not found"
        },
        "sources": [
          {
            "url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "publisher": "Argentina.gob.ar (Government of Argentina)",
            "page_title": "Tramitar el Pasaporte",
            "checked_at": "2026-11-28",
            "claims": [
              "eligibility",
              "steps",
              "documents",
              "fees",
              "validity"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Anyone travelling abroad, or wishing to correct data in their passport. Passport is needed abroad except for MERCOSUR member or associate countries, where the DNI can be used.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Applicants under 18 must be accompanied by a parent, legal guardian or representative (see documents).",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Choose the nearest Registro Civil in your jurisdiction, or book an appointment at a Renaper Documentation Center through the Mi Argentina app.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          },
          {
            "step": "Attend the chosen office with the appointment confirmation and payment receipt.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          },
          {
            "step": "Keep the application receipt (constancia de solicitud) and track status online with your ID at the Renaper tracking site.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          },
          {
            "step": "When the passport is mailed to your address, the applicant or an adult (18+) can receive it, presenting the application receipt.",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte"
          }
        ],
        "documents": [
          {
            "document_name": "Valid DNI card (tarjeta vigente)",
            "requiredness": "required",
            "conditions": "Applicants aged 18 or older.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Previous passport",
            "requiredness": "conditional",
            "conditions": "Page says it is recommended but not required.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Valid DNI of accompanying parent, legal guardian or representative",
            "requiredness": "conditional",
            "conditions": "Applicants under 18 must be accompanied by a parent, legal guardian or representative with a valid DNI.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Permit certified by a notary (escribano) or judge",
            "requiredness": "conditional",
            "conditions": "Under 18 when the parents are not present; must expressly cover passports, DNI, travel documents and similar.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Certified by notary or judge",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of legal representation (court order / guardianship testimony / authority authorization)",
            "requiredness": "conditional",
            "conditions": "Under 18 where representation is by a guardian or institution (court order or guardianship testimony with seal and signature; for a minor in a residential home, authorization signed and sealed by the competent authority; provisional guardianship for adoption purposes). Emancipated minors: judicial testimony signed by the competent official.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Judicial/official seal and signature",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Judicial testimony or authorization and guardian/curator DNI (incapacitated persons)",
            "requiredness": "conditional",
            "conditions": "Judicial testimony appointing the guardian or curator (or judicial authorization) when the companion appears with the applicant, the companion's DNI, and express consent of the holder of parental responsibility/guardianship/curatorship stating authority is not limited (otherwise judicial authorization).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Fee payment receipt",
            "requiredness": "required",
            "conditions": "Step 2 says to attend with the appointment confirmation and payment receipt.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": null,
          "details": "Not stated on the official page opened."
        },
        "fees": {
          "currency": "ARS",
          "fee_records": [
            {
              "currency": "ARS",
              "amount": 100000,
              "base_amount": 100000,
              "emergency_surcharge": null,
              "total_payable": 100000,
              "applicant_category": "standard_passport_renewal",
              "application_channel": "domestic",
              "validity_period": "10 years (applicants 18 or older); 5 years (under 18), from issue date",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Single arancel shown on the official procedure page; the page does not distinguish first issue from renewal or by age. The page shows only the '$' symbol with no currency code (ARS inferred from the Argentine government page).",
              "official_source_url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "domestic": "Page lists 15 minutes for the in-person procedure; issuance is subject to document verification and external controls, regardless of delivery method.",
          "overseas": "Not found"
        },
        "sources": [
          {
            "url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
            "publisher": "Argentina.gob.ar (Government of Argentina)",
            "page_title": "Tramitar el Pasaporte",
            "checked_at": "2026-11-28",
            "claims": [
              "eligibility",
              "steps",
              "documents",
              "fees",
              "validity"
            ]
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.argentina.gob.ar/servicio/tramitar-el-pasaporte",
        "publisher": "Argentina.gob.ar (Government of Argentina)",
        "page_title": "Tramitar el Pasaporte (published 2021-03-15, last modified 2026-03-06)",
        "checked_at": "2026-11-28"
      }
    ],
    "trusted_domains": [
      "argentina.gob.ar",
      "renaper.gob.ar"
    ],
    "fee_review_notes": [
      "Fee 100000 confirmed on the argentina.gob.ar procedure page (last modified 2026-03-06). The page states no effective date and shows '$' without a currency code; ARS is inferred. Human check recommended.",
      "The page does not separate first-time issue from renewal/reissue, nor fees by age; the same single fee and requirements are recorded under both services. Renewal-specific rules (expiry, lost/stolen, damaged) were not found on the opened page.",
      "Photo rules not stated on the page; processing time of '15 minutes' is the in-person procedure time only.",
      "Overseas (consular) channel not documented: the page 'Tramitar el pasaporte argentino en el exterior' appeared in search results but was not opened, so no overseas facts or fees are included.",
      "Pack kept review_pending: no effective date, currency inferred, renewal-specific and overseas rules missing."
    ]
  },
  "TH": {
    "country_code": "TH",
    "country_name": "Thailand",
    "authority_name": "Department of Consular Affairs, Ministry of Foreign Affairs (domestic) / Royal Thai Embassies and Consulates-General (overseas)",
    "official_portal_url": "https://www.mfa.go.th/en/page/electronic-passport",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (Department of Consular Affairs, Chaengwattana Bangkok, and passport offices)",
        "application_channel": "domestic",
        "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf"
      },
      {
        "name": "Overseas (Royal Thai Embassies and Consulates-General)",
        "application_channel": "consular",
        "source_url": "https://www.mfa.go.th/en/page/frequently-asked-questions-faqs"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 20)",
        "min_age": 0,
        "max_age": 19,
        "age_basis_source": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf"
      },
      {
        "label": "Adult (20 and over)",
        "min_age": 20,
        "max_age": null,
        "age_basis_source": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Adults (20 full years or older) may choose a 5-year or a 10-year e-passport; applicants under 20, monks and novices may only receive a passport valid up to 5 years.",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Applicant must apply in person because biometric data (photo, fingerprints, iris) is captured. Applicants under 15 must be accompanied by a parent or legal guardian; those 15 to under 20 may apply without a parent with a parental consent letter.",
            "source_url": "https://www.mfa.go.th/en/page/frequently-asked-questions-faqs",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Minors aged 7 or older must have an ID card; those under 7 use a birth certificate. A parent or guardian signs consent in person unless a listed exception applies (separation, divorce, adoption, death of a parent, court order); if neither parent can attend, a consent letter is needed (a power of attorney as well for children under 15).",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Document check (about 15 minutes).",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf"
          },
          {
            "step": "Queue call and height measurement (about 5 minutes).",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf"
          },
          {
            "step": "Identity verification and biometric capture: photo, 10 fingerprints, iris, signature (about 12 minutes).",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf"
          },
          {
            "step": "Pay the fee (about 5 minutes) and keep the receipt slip.",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf"
          },
          {
            "step": "Collect in person (about 2 to 3 working days) or by EMS post (3 to 7 working days); urgent service: submit and pay by 11:30 and collect 14:30-16:30 the same working day.",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf"
          },
          {
            "step": "Overseas: apply in person at the Thai embassy or consulate-general; booking is typically via an online appointment system (Seoul and London pages).",
            "source_url": "https://seoul.thaiembassy.org/en/publicservice/thai-national-passport"
          }
        ],
        "documents": [
          {
            "document_name": "Original valid Thai national ID card (13-digit personal number), adults 20+",
            "requiredness": "required",
            "conditions": "Original only, no copies needed; must be valid and not cancelled.",
            "accepted_alternatives": [
              "House registration and other official documents if no 13-digit number (older MFA page, 2022)"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Previous e-passport",
            "requiredness": "conditional",
            "conditions": "Only if the applicant already holds one that is still valid; if lost, a police report for the lost passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Birth certificate (minors under 7)",
            "requiredness": "conditional",
            "conditions": "Minors aged 7 and over present an original ID card instead; birth certificate also listed for minors.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Original ID cards or passports of both parents (minors)",
            "requiredness": "conditional",
            "conditions": "Parents or guardians sign consent in person; if not possible, a consent letter (plus power of attorney for under 15).",
            "accepted_alternatives": [
              "Custody, divorce, death or court documents where a parent cannot attend"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Monks and novices: certified passport book, temple or ID records, and permission to travel abroad",
            "requiredness": "conditional",
            "conditions": "Only for monks and novices (5-year passport only); novices also need temple supervision documents.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Hajj passport: letter from the Chularatchamontri or provincial Islamic committee",
            "requiredness": "conditional",
            "conditions": "Only for a Hajj passport (validity up to 3 years).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "details": "Photo, 10 fingerprints and iris are captured live at the counter; no applicant-supplied photo is listed in the Department guide. Overseas photo rules not read."
        },
        "fees": {
          "currency": "THB",
          "fee_records": [
            {
              "currency": "THB",
              "amount": 1000,
              "base_amount": 1000,
              "emergency_surcharge": 0,
              "total_payable": 1000,
              "applicant_category": "adult_20plus_or_minor_under_20_5yr",
              "application_channel": "domestic_normal",
              "validity_period": "up_to_5_years",
              "discount_eligibility": "Normal service, e-passport valid up to 5 years.",
              "applicable_conditions": "Domestic Ministry of Foreign Affairs fee schedule dated 23 Feb 2021 as reproduced in the Department of Consular Affairs e-passport guide (status September 2024). Available to adults and the only option for under-20s, monks and novices.",
              "official_source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "THB",
              "amount": 1500,
              "base_amount": 1500,
              "emergency_surcharge": 0,
              "total_payable": 1500,
              "applicant_category": "adult_20plus_10yr",
              "application_channel": "domestic_normal",
              "validity_period": "up_to_10_years",
              "discount_eligibility": "Normal service, e-passport valid up to 10 years.",
              "applicable_conditions": "Domestic Ministry of Foreign Affairs fee schedule dated 23 Feb 2021 as reproduced in the Department of Consular Affairs e-passport guide (status September 2024). 10-year validity only for applicants aged 20 and over.",
              "official_source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "THB",
              "amount": 3000,
              "base_amount": 1000,
              "emergency_surcharge": 2000,
              "total_payable": 3000,
              "applicant_category": "adult_20plus_or_minor_under_20_5yr",
              "application_channel": "domestic_urgent",
              "validity_period": "up_to_5_years",
              "discount_eligibility": "Urgent (same-day collection) service, 5-year e-passport.",
              "applicable_conditions": "Domestic Ministry of Foreign Affairs fee schedule dated 23 Feb 2021 as reproduced in the Department of Consular Affairs e-passport guide (status September 2024). Urgent adds 2,000 baht to the normal fee; submit and pay by 11:30; limited to 2,000 books per day.",
              "official_source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "THB",
              "amount": 3500,
              "base_amount": 1500,
              "emergency_surcharge": 2000,
              "total_payable": 3500,
              "applicant_category": "adult_20plus_10yr",
              "application_channel": "domestic_urgent",
              "validity_period": "up_to_10_years",
              "discount_eligibility": "Urgent (same-day collection) service, 10-year e-passport.",
              "applicable_conditions": "Domestic Ministry of Foreign Affairs fee schedule dated 23 Feb 2021 as reproduced in the Department of Consular Affairs e-passport guide (status September 2024). Urgent adds 2,000 baht to the normal fee.",
              "official_source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "THB",
              "amount": 500,
              "base_amount": 500,
              "emergency_surcharge": 0,
              "total_payable": 500,
              "applicant_category": "hajj_passport",
              "application_channel": "domestic_normal",
              "validity_period": "up_to_3_years",
              "discount_eligibility": "Hajj passport valid up to 3 years.",
              "applicable_conditions": "Domestic Ministry of Foreign Affairs fee schedule dated 23 Feb 2021 as reproduced in the Department of Consular Affairs e-passport guide (status September 2024). Requires a letter from the Chularatchamontri or the provincial Islamic committee.",
              "official_source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "THB",
              "amount": 40,
              "base_amount": 40,
              "emergency_surcharge": null,
              "total_payable": 40,
              "applicant_category": "postal_delivery_ems_optional",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Optional EMS postal delivery of the passport (add-on, not a passport fee).",
              "applicable_conditions": "Postal delivery fee of 40 baht per the Sept 2024 guide; an older MFA page (2022) says 35 baht.",
              "official_source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 45,
              "base_amount": 45,
              "emergency_surcharge": null,
              "total_payable": 45,
              "applicant_category": "adult_10yr",
              "application_channel": "consular_overseas_london",
              "validity_period": "10_years",
              "discount_eligibility": "Royal Thai Embassy London; card payment only.",
              "applicable_conditions": "Embassy-specific fee (page updated 6 Nov 2026). Fees at other missions differ.",
              "official_source_url": "https://london.thaiembassy.org/en/publicservice/ordinary-passport",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 30,
              "base_amount": 30,
              "emergency_surcharge": null,
              "total_payable": 30,
              "applicant_category": "5yr",
              "application_channel": "consular_overseas_london",
              "validity_period": "5_years",
              "discount_eligibility": "Royal Thai Embassy London; card payment only.",
              "applicable_conditions": "Embassy-specific fee (page updated 6 Nov 2026).",
              "official_source_url": "https://london.thaiembassy.org/en/publicservice/ordinary-passport",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "KRW",
              "amount": 75000,
              "base_amount": 75000,
              "emergency_surcharge": null,
              "total_payable": 75000,
              "applicant_category": "adult_10yr",
              "application_channel": "consular_overseas_seoul",
              "validity_period": "10_years",
              "discount_eligibility": "Royal Thai Embassy Seoul; cash only.",
              "applicable_conditions": "Embassy-specific fee (page updated 5 Nov 2026). Fees at other missions differ.",
              "official_source_url": "https://seoul.thaiembassy.org/en/publicservice/thai-national-passport",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "KRW",
              "amount": 50000,
              "base_amount": 50000,
              "emergency_surcharge": null,
              "total_payable": 50000,
              "applicant_category": "5yr",
              "application_channel": "consular_overseas_seoul",
              "validity_period": "5_years",
              "discount_eligibility": "Royal Thai Embassy Seoul; cash only.",
              "applicable_conditions": "Embassy-specific fee (page updated 5 Nov 2026).",
              "official_source_url": "https://seoul.thaiembassy.org/en/publicservice/thai-national-passport",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": null,
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "consular_overseas_other_missions",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Overseas fees are set per mission in local currency.",
              "applicable_conditions": "No single overseas fee exists; only London and Seoul fee pages were read. A temporary passport abroad costs 200 baht per the MFA FAQ but its validity (1 year) is the only term read.",
              "official_source_url": "https://www.mfa.go.th/en/page/frequently-asked-questions-faqs",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "domestic_normal": "Total about 3 working days; collection about 2 to 3 working days after application (guide is inconsistent).",
          "domestic_urgent": "Same working day: submit and pay by 11:30, collect 14:30-16:30; guide also says 1 working day.",
          "domestic_postal": "EMS delivery 3 to 7 working days after submission.",
          "consular_overseas": "About 4-6 weeks (London and Seoul pages); about 30-45 days (Abu Dhabi page, Jan 2024)."
        },
        "sources": [
          {
            "url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "publisher": "Department of Consular Affairs, Ministry of Foreign Affairs, Thailand",
            "page_title": "E-passport issuance guide (status Sept 2024)",
            "checked_at": "2026-11-28",
            "claims": [
              "fees",
              "eligibility",
              "steps",
              "documents",
              "processing_times"
            ]
          },
          {
            "url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "publisher": "Department of Consular Affairs, Ministry of Foreign Affairs, Thailand",
            "page_title": "E-passport issuance - adults",
            "checked_at": "2026-11-28",
            "claims": [
              "fees",
              "documents",
              "steps"
            ]
          },
          {
            "url": "https://www.mfa.go.th/en/page/frequently-asked-questions-faqs",
            "publisher": "Ministry of Foreign Affairs, Thailand",
            "page_title": "Consular Services FAQ",
            "checked_at": "2026-11-28",
            "claims": [
              "eligibility"
            ]
          },
          {
            "url": "https://london.thaiembassy.org/en/publicservice/ordinary-passport",
            "publisher": "Royal Thai Embassy London",
            "page_title": "Ordinary Passport",
            "checked_at": "2026-11-28",
            "claims": [
              "fees",
              "documents"
            ]
          },
          {
            "url": "https://seoul.thaiembassy.org/en/publicservice/thai-national-passport",
            "publisher": "Royal Thai Embassy Seoul",
            "page_title": "Thai National Passport",
            "checked_at": "2026-11-28",
            "claims": [
              "fees",
              "documents"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Extending the validity of an e-passport is not allowed; a new e-passport must be applied for when it expires. Adding pages is not possible.",
            "source_url": "https://www.mfa.go.th/en/page/e-passport",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Name, surname and marital-status changes are not allowed on an e-passport (record the change with the Ministry of Interior first, then apply for a new passport).",
            "source_url": "https://www.mfa.go.th/en/page/passport-amendments",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Lost or stolen in Thailand: file a police report, then apply for a new e-passport. Lost abroad: report to local authorities, then apply at the nearest Thai embassy or consulate with proof of Thai nationality. A Certificate of Identity valid only for return to Thailand may be issued if urgent.",
            "source_url": "https://www.mfa.go.th/en/page/passport-amendments",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Same age rules as a first passport: 20 and over may choose 5 or 10 years; under 20 only 5 years. Applicants should apply when the passport has under 6 months validity left (MFA travel tip).",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Apply in person (biometrics required) with the original ID card and the current e-passport; present the valid previous passport for cancellation (Bangkok: when collecting the new passport; outside Bangkok or by post: on the application day).",
            "source_url": "https://www.mfa.go.th/en/page/passport-amendments"
          },
          {
            "step": "Pay the fee and keep the receipt slip; collect in person or by EMS.",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf"
          },
          {
            "step": "Overseas: book an appointment and apply in person at the Thai embassy or consulate-general.",
            "source_url": "https://london.thaiembassy.org/en/publicservice/ordinary-passport"
          }
        ],
        "documents": [
          {
            "document_name": "Previous e-passport",
            "requiredness": "required",
            "conditions": "Original valid previous e-passport if held; if lost, a police report (Thailand) or local police report (abroad).",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Original valid Thai national ID card (adults 20+)",
            "requiredness": "required",
            "conditions": "Original only.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Passport receipt slip",
            "requiredness": "required",
            "conditions": "Issued after submission and payment; needed for collection.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Name-change certificate",
            "requiredness": "conditional",
            "conditions": "Only if the name has changed; London and Abu Dhabi pages list it.",
            "accepted_alternatives": [],
            "original_or_copy": "Copy (Abu Dhabi page)",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://image.mfa.go.th/mfa/0/2QL32ZatFo/Consular_Menu/การขอทำหนังสือเดินทางหรือเอกสารเดินทางฉุกเฉิน_JAN_2024.pdf",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Minor documents: ID card (7+), birth certificate, existing e-passport, parents' ID cards or passports, consent documents",
            "requiredness": "conditional",
            "conditions": "For applicants under 20; see first passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "last_reviewed": "2026-11-28"
          }
        ],
        "sources": [
          {
            "url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
            "publisher": "Department of Consular Affairs, Ministry of Foreign Affairs, Thailand",
            "page_title": "E-passport issuance guide (status Sept 2024)",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://www.mfa.go.th/en/page/e-passport",
            "publisher": "Ministry of Foreign Affairs, Thailand",
            "page_title": "e-Passport",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://www.mfa.go.th/en/page/passport-amendments",
            "publisher": "Ministry of Foreign Affairs, Thailand",
            "page_title": "Passport amendments, lost or stolen passports",
            "checked_at": "2026-11-28"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์.pdf",
        "publisher": "Department of Consular Affairs, Ministry of Foreign Affairs, Thailand",
        "page_title": "E-passport issuance guide (status Sept 2024)",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://image.mfa.go.th/mfa/0/zE6021nSnu/0305/การออกหนังสือเดินทางอิเล็กทรอนิกส์_(บุคคล_1.pdf",
        "publisher": "Department of Consular Affairs, Ministry of Foreign Affairs, Thailand",
        "page_title": "E-passport issuance - adults",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mfa.go.th/en/page/electronic-passport",
        "publisher": "Ministry of Foreign Affairs, Thailand",
        "page_title": "Electronic passport (last updated 30 Nov 2022)",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mfa.go.th/en/page/e-passport",
        "publisher": "Ministry of Foreign Affairs, Thailand",
        "page_title": "e-Passport",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mfa.go.th/en/page/frequently-asked-questions-faqs",
        "publisher": "Ministry of Foreign Affairs, Thailand",
        "page_title": "Consular Services FAQ",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mfa.go.th/en/page/passport-amendments",
        "publisher": "Ministry of Foreign Affairs, Thailand",
        "page_title": "Passport amendments",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://london.thaiembassy.org/en/publicservice/ordinary-passport",
        "publisher": "Royal Thai Embassy London",
        "page_title": "Ordinary Passport",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://seoul.thaiembassy.org/en/publicservice/thai-national-passport",
        "publisher": "Royal Thai Embassy Seoul",
        "page_title": "Thai National Passport",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://image.mfa.go.th/mfa/0/2QL32ZatFo/Consular_Menu/การขอทำหนังสือเดินทางหรือเอกสารเดินทางฉุกเฉิน_JAN_2024.pdf",
        "publisher": "Royal Thai Embassy Abu Dhabi",
        "page_title": "Passport application (Jan 2024)",
        "checked_at": "2026-11-28"
      }
    ],
    "trusted_domains": [
      "mfa.go.th",
      "image.mfa.go.th",
      "thaiembassy.org"
    ],
    "fee_review_notes": [
      "Domestic fees (1,000 / 1,500 baht normal, 3,000 / 3,500 baht urgent, 500 baht Hajj) are read from two Department of Consular Affairs PDFs on image.mfa.go.th (status September 2024; fee schedule dated 23 Feb 2021). The pages give no explicit effective date, so effective_date is null. Validity is stated as 'up to' 5/10 years.",
      "Overseas fees are set per embassy in local currency. Only London (GBP 45 / 30) and Seoul (KRW 75,000 / 50,000) pages were read; Abu Dhabi (AED 130 / 250, Jan 2024 page) is not modelled. No generic overseas fee exists, hence the unverified placeholder record; this is why the pack is review_pending.",
      "Postal EMS fee: 40 baht per the Sept 2024 guide versus 35 baht on an older MFA page (2022); the newer figure is used.",
      "Dated MFA web pages (electronic-passport, last updated 30 Nov 2022) mention only a 5-year e-passport; the newer Department guide and embassy pages show a 10-year option for adults. Domestic first-time versus renewal is not separated in the guides, so document lists reflect the combined guide.",
      "News articles (Thai PBS, Thairath) and the Sri Lanka embassy fee notices were not used as sources. The qpassport booking site and consular.mfa.go.th were not opened."
    ]
  },
  "KR": {
    "country_code": "KR",
    "country_name": "South Korea",
    "authority_name": "Ministry of Foreign Affairs (MOFA) - passports issued via city/county/district offices (domestic) and Korean missions abroad",
    "official_portal_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (city/county/district passport agency offices, and city/provincial offices)",
        "application_channel": "domestic",
        "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
      },
      {
        "name": "Overseas (Korean embassies and consulates; online reissue via Government24 / Overseas Koreans 365)",
        "application_channel": "consular",
        "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicant or an agent may apply. First-time issuance can only be applied for by visiting a receiving office; online application is only for those who previously held an e-passport.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Minors under 18 additionally need a legal representative's consent form; documents verifiable via the government data-sharing system (family relation certificate, resident registration) need not be submitted.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Overseas (US missions): minors under 18 and first-time e-passport applicants must apply in person; proof of US residency is required; men aged 18-37 who have not completed military service receive a 5-year passport.",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Visit a receiving office: a city/county/district passport agency, city/provincial office, or a Korean mission abroad, with ID and photo.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
          },
          {
            "step": "Pay the fee (see fee records); processing is at the same office.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
          },
          {
            "step": "Collect the passport in person (domestic standard processing is 8 days in total).",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
          }
        ],
        "documents": [
          {
            "document_name": "Identity document",
            "requiredness": "required",
            "conditions": "Shown at application; for applicants aged 18 and over.",
            "accepted_alternatives": [],
            "original_or_copy": "Original (presented)",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Passport photo (1; 2 for sticker-type passport)",
            "requiredness": "required",
            "conditions": "Photo specification was not readable on a page that could be opened.",
            "accepted_alternatives": [],
            "original_or_copy": "Photo",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Legal representative consent form and family documents (minors under 18)",
            "requiredness": "conditional",
            "conditions": "Family relation certificate etc. not needed if verifiable through the government data-sharing system.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of US residency (visa or permanent resident card) - overseas US missions only",
            "requiredness": "conditional",
            "conditions": "Required for applicants at US missions.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Notarized/certified signature documents of legal representative (minors, overseas)",
            "requiredness": "conditional",
            "conditions": "For minors at US missions.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Notarized or certified",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "One passport photo (two for sticker-type passport) is submitted (gov.kr). Size and background rules not read."
        },
        "fees": {
          "currency": "KRW",
          "fee_records": [
            {
              "currency": "KRW",
              "amount": 52000,
              "base_amount": 40000,
              "emergency_surcharge": null,
              "total_payable": 52000,
              "applicant_category": "adult_18plus_58_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "10_years",
              "discount_eligibility": "Electronic multiple-entry passport, 58 pages, age 18+.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). Issuance fee 40,000 + contribution 12,000. Also confirmed on gov.kr (10 years 52,000).",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 49000,
              "base_amount": 37000,
              "emergency_surcharge": null,
              "total_payable": 49000,
              "applicant_category": "adult_18plus_26_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "10_years",
              "discount_eligibility": "Electronic multiple-entry passport, 26 pages, age 18+.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). Issuance fee 37,000 + contribution 12,000.",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 44000,
              "base_amount": 35000,
              "emergency_surcharge": null,
              "total_payable": 44000,
              "applicant_category": "minor_under_18_age_8plus_58_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "5_years",
              "discount_eligibility": "Electronic multiple-entry passport, 58 pages, under 18 and aged 8+.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). Issuance fee 35,000 + contribution 9,000. gov.kr confirms 5 years 44,000.",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 41000,
              "base_amount": 32000,
              "emergency_surcharge": null,
              "total_payable": 41000,
              "applicant_category": "minor_under_18_age_8plus_26_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "5_years",
              "discount_eligibility": "Electronic multiple-entry passport, 26 pages, under 18 and aged 8+.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). Issuance fee 32,000 + contribution 9,000.",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 35000,
              "base_amount": 35000,
              "emergency_surcharge": null,
              "total_payable": 35000,
              "applicant_category": "minor_under_8_58_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "5_years",
              "discount_eligibility": "Electronic multiple-entry passport, 58 pages, under 8.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). No contribution charged.",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 32000,
              "base_amount": 32000,
              "emergency_surcharge": null,
              "total_payable": 32000,
              "applicant_category": "minor_under_8_26_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "5_years",
              "discount_eligibility": "Electronic multiple-entry passport, 26 pages, under 8.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). No contribution charged.",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 17000,
              "base_amount": 17000,
              "emergency_surcharge": null,
              "total_payable": 17000,
              "applicant_category": "single_entry_1yr_electronic",
              "application_channel": "domestic_passport_agency",
              "validity_period": "1_year",
              "discount_eligibility": "Single-entry electronic passport.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금).",
              "official_source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "KRW",
              "amount": 50000,
              "base_amount": 50000,
              "emergency_surcharge": null,
              "total_payable": 50000,
              "applicant_category": "limited_emergency_non_electronic",
              "application_channel": "domestic_passport_agency",
              "validity_period": "1_year",
              "discount_eligibility": "Limited (emergency) non-electronic passport.",
              "applicable_conditions": "Domestic fee as of 2026-03-01 table; includes the international exchange contribution (국제교류기여금). A 33,000 KRW refund is available with proof of a close relative's death or critical illness.",
              "official_source_url": "https://www.incheon.go.kr/IC030106",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "KRW",
              "amount": 27000,
              "base_amount": 27000,
              "emergency_surcharge": null,
              "total_payable": 27000,
              "applicant_category": "remaining_validity_reissue_58_pages",
              "application_channel": "domestic_passport_agency",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Reissue with remaining validity of the old passport (58 pages).",
              "applicable_conditions": "gov.kr lists remaining-validity reissue at 27,000 KRW; Incheon table lists 27,000 for 58 pages and the 26-page amount is unclear.",
              "official_source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "KRW",
              "amount": 25000,
              "base_amount": 25000,
              "emergency_surcharge": null,
              "total_payable": 25000,
              "applicant_category": "travel_certificate",
              "application_channel": "domestic_passport_agency",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Travel certificate (sticker type).",
              "applicable_conditions": "Not a passport; listed with passport fees.",
              "official_source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 50,
              "base_amount": 50,
              "emergency_surcharge": null,
              "total_payable": 50,
              "applicant_category": "adult_18plus_58_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "10_years",
              "discount_eligibility": "Adults 18+, 58 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 47,
              "base_amount": 47,
              "emergency_surcharge": null,
              "total_payable": 47,
              "applicant_category": "adult_18plus_26_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "10_years",
              "discount_eligibility": "Adults 18+, 26 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 42,
              "base_amount": 42,
              "emergency_surcharge": null,
              "total_payable": 42,
              "applicant_category": "minor_8plus_58_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "5_years",
              "discount_eligibility": "Minors aged 8 and over, 58 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 39,
              "base_amount": 39,
              "emergency_surcharge": null,
              "total_payable": 39,
              "applicant_category": "minor_8plus_26_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "5_years",
              "discount_eligibility": "Minors aged 8 and over, 26 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 33,
              "base_amount": 33,
              "emergency_surcharge": null,
              "total_payable": 33,
              "applicant_category": "minor_under_8_58_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "5_years",
              "discount_eligibility": "Minors under 8, 58 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 30,
              "base_amount": 30,
              "emergency_surcharge": null,
              "total_payable": 30,
              "applicant_category": "minor_under_8_26_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "5_years",
              "discount_eligibility": "Minors under 8, 26 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 42,
              "base_amount": 42,
              "emergency_surcharge": null,
              "total_payable": 42,
              "applicant_category": "male_18_37_military_service_not_completed_58_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "5_years",
              "discount_eligibility": "Men 18-37 who have not completed military service, 58 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "USD",
              "amount": 39,
              "base_amount": 39,
              "emergency_surcharge": null,
              "total_payable": 39,
              "applicant_category": "male_18_37_military_service_not_completed_26_pages",
              "application_channel": "consular_overseas_us_missions",
              "validity_period": "5_years",
              "discount_eligibility": "Men 18-37 who have not completed military service, 26 pages.",
              "applicable_conditions": "US-mission fee table is undated on the page and a MOFA mission listing refers to a March 2026 overseas fee increase (about USD 2) that could not be opened to compare; amounts may be stale. Korean Consulate General in New York page (applies to US residents; mission-specific, in USD).",
              "official_source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            }
          ],
          "fee_review_notes": [
            "Amounts sourced from an Incheon city government page (table dated 1 March 2026), not the national passport authority page, are shown as not confirmed until cross-checked against passport.go.kr."
          ]
        },
        "processing_times": {
          "domestic": "8 days in total for an ordinary passport; travel certificate and emergency passport 1 day (gov.kr).",
          "consular_overseas": "About 3 to 4 weeks at US missions; DHL express about 1 week for urgent cases (New York consulate page)."
        },
        "sources": [
          {
            "url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "publisher": "Government of the Republic of Korea (Government24)",
            "page_title": "Passport issuance",
            "checked_at": "2026-11-28",
            "claims": [
              "eligibility",
              "documents",
              "fees",
              "processing_times"
            ]
          },
          {
            "url": "https://www.incheon.go.kr/IC030106",
            "publisher": "Incheon Metropolitan City (local government)",
            "page_title": "Passport issuance fees (as of 1 Mar 2026)",
            "checked_at": "2026-11-28",
            "claims": [
              "fees"
            ]
          },
          {
            "url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "publisher": "Ministry of Foreign Affairs, Republic of Korea (consulate page)",
            "page_title": "Korean Passport application and reissue",
            "checked_at": "2026-11-28",
            "claims": [
              "documents",
              "fees"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Online application is possible only for those who previously received an e-passport: Government24 for domestic collection, Overseas Koreans 365 for collection abroad; the passport must be collected in person and individual postal delivery is not available.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Reissue with remaining validity of the old passport costs 27,000 KRW.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Overseas US missions: online reissue at g4k.go.kr for holders of a previous e-passport; minors under 18 and emergency/official applicants must apply in person.",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Men 25 and over who have not completed military service need Military Manpower Administration permission for overseas travel (US mission page).",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Apply in person at a receiving office, or online if eligible, presenting ID, a photo, and the existing passport.",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001"
          },
          {
            "step": "Overseas: submit by post or in person at the mission with the previous passport and a copy of its photo page; mail return needs a USPS Priority envelope.",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3"
          }
        ],
        "documents": [
          {
            "document_name": "Existing passport with remaining validity",
            "requiredness": "conditional",
            "conditions": "Required if still valid; omitted if expired, lost, or first issuance.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Identity document",
            "requiredness": "required",
            "conditions": "Presented at application.",
            "accepted_alternatives": [],
            "original_or_copy": "Original (presented)",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Passport photo (1; 2 for sticker-type)",
            "requiredness": "required",
            "conditions": "Specification not read.",
            "accepted_alternatives": [],
            "original_or_copy": "Photo",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Romanized name change application form",
            "requiredness": "conditional",
            "conditions": "Only when changing or correcting the romanized name.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Most recent previous passport and copy of its photo page - overseas US missions",
            "requiredness": "required",
            "conditions": "Per New York consulate page.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "last_reviewed": "2026-11-28"
          }
        ],
        "sources": [
          {
            "url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
            "publisher": "Government of the Republic of Korea (Government24)",
            "page_title": "Passport issuance",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
            "publisher": "Ministry of Foreign Affairs, Republic of Korea (consulate page)",
            "page_title": "Korean Passport application and reissue",
            "checked_at": "2026-11-28"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=12600000001",
        "publisher": "Government of the Republic of Korea (Government24)",
        "page_title": "Passport issuance",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.incheon.go.kr/IC030106",
        "publisher": "Incheon Metropolitan City (local government)",
        "page_title": "Passport issuance fees (as of 1 Mar 2026)",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.mofa.go.kr/us-en/brd/m_27802/view.do?seq=3",
        "publisher": "Ministry of Foreign Affairs, Republic of Korea (consulate page)",
        "page_title": "Korean Passport application and reissue",
        "checked_at": "2026-11-28"
      }
    ],
    "trusted_domains": [
      "gov.kr",
      "passport.go.kr",
      "mofa.go.kr",
      "overseas.mofa.go.kr",
      "incheon.go.kr"
    ],
    "fee_review_notes": [
      "passport.go.kr and most mofa.go.kr / overseas.mofa.go.kr pages could not be fetched (robots.txt unreachable or not allowlisted). Domestic fees rely on gov.kr (10-year 52,000 KRW; 5-year 44,000 KRW; single-entry 17,000; remaining-validity reissue 27,000; travel certificate 25,000) and on the Incheon city government table (as of 1 Mar 2026) for the 26-page, under-8 and issuance/contribution breakdowns. The Incheon table is a local-government page, not the national MOFA page; a human should cross-check against passport.go.kr.",
      "The Incheon text for the 26-page reissue amount was unclear, so only the 58-page remaining-validity reissue fee (27,000) is recorded. The 2026-03-01 date appears in the Incheon page title only; effective_date is left null per the rule that a source must state it.",
      "Overseas fees are mission-specific and in local currency. Only the New York consulate USD table was read; it is undated and possibly pre-dating the March 2026 overseas increase, so those eight records are unverified. Other missions are missing.",
      "Photo specifications, the gov.kr list of required documents beyond ID/photo/old passport, and lost-passport procedure were not available from opened pages; the pack is review_pending."
    ]
  },
  "GH": {
    "country_code": "GH",
    "country_name": "Ghana",
    "authority_name": "Ministry of Foreign Affairs, Ghana (Ghana Passport Services / Passport Application Centres)",
    "official_portal_url": "https://passport.mfa.gov.gh/",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (Ghana Passport Services, Ministry of Foreign Affairs, via online application and Passport Application Centres)",
        "application_channel": "domestic",
        "source_url": "https://itcpassport.mfa.gov.gh/"
      }
    ],
    "age_bands": [
      {
        "label": "Applicant under 18",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://itcpassport.mfa.gov.gh/guidelines"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://itcpassport.mfa.gov.gh/guidelines"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Proof of Ghanaian citizenship is by birth certificate; no further formal eligibility criteria are listed on the guidelines page.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Applicants under 18 submit a birth certificate and a parent's or guardian's ID.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Purchase the passport form online via Mobile Money or Visa/MasterCard.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines"
          },
          {
            "step": "Scan and attach the documents required for your application type.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines"
          },
          {
            "step": "On submission, biometric data is captured and a picture is taken (at a Passport Application Centre).",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines"
          },
          {
            "step": "Pay the processing fee through a listed channel (Ecobank Ghana, GCB Bank, Ghana.Gov Pay, Zenith Bank Ghana) and visit a Passport Application Centre to complete the application.",
            "source_url": "https://itcpassport.mfa.gov.gh/"
          },
          {
            "step": "You are given a date for collection of the passport; doorstep delivery at no additional cost is reported by the Ministry.",
            "source_url": "https://mfa.gov.gh/index.php/minister-for-foreign-affairs-outlines-significant-achievements-in-passport-reforms/"
          }
        ],
        "documents": [
          {
            "document_name": "Birth certificate",
            "requiredness": "required",
            "conditions": "Serves as proof of Ghanaian citizenship. Applicants under 18 also submit a parent's or guardian's ID.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Identity document",
            "requiredness": "required",
            "conditions": "Driver's licence or National ID card, per the guidelines page.",
            "accepted_alternatives": [
              "Driver's licence",
              "National ID card"
            ],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of profession",
            "requiredness": "conditional",
            "conditions": "Employed: employer's introductory letter or work ID showing name, organisation and position. Student: student ID. Registered business owner / self-employed: business registration certificate. Homemakers, unemployed and informal-sector applicants need no proof.",
            "accepted_alternatives": [
              "Employer's introductory letter",
              "Work ID",
              "Student ID",
              "Business registration certificate"
            ],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "details": "Picture is taken at the Passport Application Centre during biometric capture; no photo specifications are given on the pages read."
        },
        "fees": {
          "currency": "GHS",
          "standard_application": 350,
          "expedited_24_hour": 2000,
          "fee_records": [
            {
              "currency": "GHS",
              "amount": 350,
              "base_amount": 350,
              "emergency_surcharge": 0,
              "total_payable": 350,
              "applicant_category": "standard_application",
              "application_channel": "domestic_standard",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Standard application fee after 30% reduction from GHS 500; courier delivery reported as no additional charge (other sources, not this page).",
              "applicable_conditions": "Ministry statement does not specify page count, age group or validity for this fee.",
              "official_source_url": "https://mfa.gov.gh/index.php/minister-for-foreign-affairs-outlines-significant-achievements-in-passport-reforms/",
              "effective_date": "2025-11-13",
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "GHS",
              "amount": 2000,
              "base_amount": 2000,
              "emergency_surcharge": 0,
              "total_payable": 2000,
              "applicant_category": "expedited_24_hour",
              "application_channel": "domestic_expedited",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Expedited 24-hour processing.",
              "applicable_conditions": "Ministry statement gives the amount only; page count, age group and validity are not stated.",
              "official_source_url": "https://mfa.gov.gh/index.php/minister-for-foreign-affairs-outlines-significant-achievements-in-passport-reforms/",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "GHS",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_48_pages",
              "application_channel": "domestic_standard",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fee amount not confirmed on an official page opened during research.",
              "applicable_conditions": "An older official application page (itcpassport.mfa.gov.gh) lists GHS 644 for a standard 48-page booklet, but that page still shows the pre-reduction GHS 500 standard fee and is treated as outdated.",
              "official_source_url": "https://itcpassport.mfa.gov.gh/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "GHS",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "applicant_under_18",
              "application_channel": "domestic_standard",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fee amount not confirmed on an official page opened during research.",
              "applicable_conditions": "No official page opened states a separate fee for applicants under 18.",
              "official_source_url": "https://itcpassport.mfa.gov.gh/guidelines",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "GHS",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "renewal_or_replacement",
              "application_channel": "domestic_standard",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fee amount not confirmed on an official page opened during research.",
              "applicable_conditions": "No official page opened states whether renewal or replacement carries a different fee from the standard application.",
              "official_source_url": "https://itcpassport.mfa.gov.gh/guidelines",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            },
            {
              "currency": "GHS",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "consular_overseas",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fee amount not confirmed on an official page opened during research.",
              "applicable_conditions": "Overseas mission pages (london/hamburg/berlin .mfa.gov.gh) returned only a placeholder; no consular fee could be read.",
              "official_source_url": "https://london.mfa.gov.gh/consular-fees",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-28",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "domestic_standard": "Under 15 days (Ministry statement, November 2025).",
          "domestic_expedited": "24 hours (Ministry statement, November 2025).",
          "consular_overseas": "Not found"
        },
        "sources": [
          {
            "url": "https://itcpassport.mfa.gov.gh/guidelines",
            "publisher": "Ministry of Foreign Affairs, Ghana (online passport application portal)",
            "page_title": "Guidelines for Acquiring A Republic of Ghana Passport",
            "checked_at": "2026-11-28",
            "claims": [
              "documents",
              "steps",
              "eligibility",
              "age_bands"
            ]
          },
          {
            "url": "https://itcpassport.mfa.gov.gh/",
            "publisher": "Ministry of Foreign Affairs, Ghana (online passport application portal)",
            "page_title": "Online Passport Application",
            "checked_at": "2026-11-28",
            "claims": [
              "steps",
              "documents",
              "payment_channels"
            ]
          },
          {
            "url": "https://mfa.gov.gh/index.php/minister-for-foreign-affairs-outlines-significant-achievements-in-passport-reforms/",
            "publisher": "Ministry of Foreign Affairs, Ghana",
            "page_title": "Minister for Foreign Affairs outlines significant achievements in passport reforms",
            "checked_at": "2026-11-28",
            "claims": [
              "fees",
              "processing_times"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Renewal and replacement applications use the same online process; the documents required depend on whether the old passport is a biometric passport, a black book (machine readable) passport, missing, or damaged.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Purchase the passport form online via Mobile Money or Visa/MasterCard and attach scans of the documents for your application type.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines"
          },
          {
            "step": "Biometric data is captured and a picture taken on submission; you are given a collection date.",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines"
          }
        ],
        "documents": [
          {
            "document_name": "Old biometric passport: first page, bio-data/information page with picture, and last page",
            "requiredness": "required",
            "conditions": "For renewal of a biometric passport. Include any valid visa from the old passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Scan attached online",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Old black book (machine readable) passport: first page (Coat of Arms and Director's signature), bio-data page with picture, and profession page",
            "requiredness": "required",
            "conditions": "For renewal of a black book passport. Include any valid visa from the old passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Scan attached online",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of profession",
            "requiredness": "conditional",
            "conditions": "Only if the profession has changed since the old passport.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Police report, affidavit, proof of identity and birth certificate",
            "requiredness": "conditional",
            "conditions": "Replacement of a missing passport.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Old damaged passport",
            "requiredness": "conditional",
            "conditions": "Replacement of a damaged passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Marriage or divorce certificate, affidavit and gazette",
            "requiredness": "conditional",
            "conditions": "Name change.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "not_stated_on_official_page",
            "source_url": "https://itcpassport.mfa.gov.gh/guidelines",
            "last_reviewed": "2026-11-28"
          }
        ],
        "sources": [
          {
            "url": "https://itcpassport.mfa.gov.gh/guidelines",
            "publisher": "Ministry of Foreign Affairs, Ghana (online passport application portal)",
            "page_title": "Guidelines for Acquiring A Republic of Ghana Passport",
            "checked_at": "2026-11-28"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://passport.mfa.gov.gh/",
        "publisher": "Ministry of Foreign Affairs, Ghana",
        "page_title": "Ghana Passport Services (page opened; body content not readable by the fetcher)",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://itcpassport.mfa.gov.gh/guidelines",
        "publisher": "Ministry of Foreign Affairs, Ghana (online passport application portal)",
        "page_title": "Guidelines for Acquiring A Republic of Ghana Passport",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://itcpassport.mfa.gov.gh/",
        "publisher": "Ministry of Foreign Affairs, Ghana (online passport application portal)",
        "page_title": "Online Passport Application",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://mfa.gov.gh/index.php/minister-for-foreign-affairs-outlines-significant-achievements-in-passport-reforms/",
        "publisher": "Ministry of Foreign Affairs, Ghana",
        "page_title": "Minister for Foreign Affairs outlines significant achievements in passport reforms",
        "checked_at": "2026-11-28"
      }
    ],
    "trusted_domains": [
      "mfa.gov.gh",
      "passport.mfa.gov.gh",
      "itcpassport.mfa.gov.gh",
      "ghana.gov.gh"
    ],
    "fee_review_notes": [
      "Confirmed on the Ministry of Foreign Affairs page: standard application fee reduced by 30% from GHS 500 to GHS 350 effective 13 November 2025, and 24-hour expedited processing at GHS 2000. The page does not state page count, age group or validity, so validity_period is 'not_stated_on_official_page' and the fees are recorded as general standard/expedited fees.",
      "Effective date for the GHS 2000 expedited fee is not stated on the Ministry page, so it is null. Other outlets (Ghana News Agency, Ghanaian Times) report the 24-hour service as GHS 2000 and the change as live from 13 or 17 November 2025; these are not ministry fee schedules and were not used for any verified record.",
      "The older application portal page (itcpassport.mfa.gov.gh) still lists standard 32 pages GHS 500, standard 48 pages GHS 644, expedited 32 pages GHS 700 and expedited 48 pages GHS 800. These conflict with the November 2025 reduction and appear outdated, so no 48-page, 32-page expedited or 48-page expedited fee is marked verified.",
      "No separate fee for applicants under 18, for renewal/replacement, or for overseas (consular) applications could be confirmed. passport.mfa.gov.gh and the mission websites (london, hamburg, berlin, windhoek, cairo) returned only metadata or placeholder text. Consular channel is therefore not modelled as a jurisdiction.",
      "Passport validity period and photo specifications are not stated on any page read."
    ]
  },
  "CN": {
    "country_code": "CN",
    "country_name": "China (mainland, ordinary passport)",
    "authority_name": "National Immigration Administration (NIA), People's Republic of China - exit-entry administrations of public security organs; Ministry of Foreign Affairs missions overseas",
    "official_portal_url": "https://s.nia.gov.cn/",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-28",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (public security exit-entry administrations, mainland China; nationwide handling at any exit-entry window)",
        "application_channel": "domestic",
        "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/"
      },
      {
        "name": "Overseas (Chinese embassies and consulates authorised by the Ministry of Foreign Affairs)",
        "application_channel": "consular",
        "source_url": "https://english.henan.gov.cn/2020/12-18/2003105.html"
      }
    ],
    "age_bands": [
      {
        "label": "Under 16",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/"
      },
      {
        "label": "16 and over",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Chinese citizens travelling abroad for non-official reasons (settling, visiting relatives, studying, working, travelling, business) may apply for an ordinary passport with their resident identity card.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Registered state functionaries and active-duty military personnel must first obtain consent from their employer or competent authority.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Applicants under 16 must be accompanied by a guardian.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Since 1 April 2019 mainland residents can apply at any exit-entry window nationwide, with the same procedure as at their household registration location.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Optionally book an appointment through the NIA government service platform (s.nia.gov.cn), the 'Immigration 12367' app, or WeChat/Alipay mini-programs.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/"
          },
          {
            "step": "Prepare the documents and submit them at the exit-entry administration of the public security bureau (household registration location, or any window nationwide).",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html"
          },
          {
            "step": "The application is reviewed; the passport is approved and produced within the processing limit.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html"
          },
          {
            "step": "Collect the passport, or choose optional EMS courier delivery (free within Beijing for online-appointment applicants, people aged 60+, people with disabilities and applicants under 16).",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html"
          }
        ],
        "documents": [
          {
            "document_name": "Photo meeting the Exit-Entry Document Photo Guidelines",
            "requiredness": "required",
            "conditions": "Specifications are in the separate guidelines; not listed on this page.",
            "accepted_alternatives": [],
            "original_or_copy": "Photo",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Application Form for Chinese Citizen Exit-Entry Documents",
            "requiredness": "required",
            "conditions": "Application form for Chinese citizen exit-entry documents.",
            "accepted_alternatives": [],
            "original_or_copy": "Completed form",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Resident identity card",
            "requiredness": "required",
            "conditions": "A temporary resident identity card may be submitted while the ID is being issued, replaced or reissued.",
            "accepted_alternatives": [
              "Temporary resident identity card"
            ],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Other materials approved by the provincial exit-entry authority and the National Immigration Administration",
            "requiredness": "conditional",
            "conditions": "Only if required.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Guardianship proof and guardian ID copies (applicants under 16)",
            "requiredness": "conditional",
            "conditions": "Guardian must accompany the child; proof such as birth certificate or household register plus copies of guardian's ID or passport. If the guardian cannot attend, an authorised escort with a guardian authorisation letter and the escort's ID may attend.",
            "accepted_alternatives": [],
            "original_or_copy": "Proof + copies",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Employer approval (registered state functionaries)",
            "requiredness": "conditional",
            "conditions": "Approval from the employing unit or superior authority under personnel management rules.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Military ID and approval (active-duty military)",
            "requiredness": "conditional",
            "conditions": "Identity proof with copy plus approval from the competent military authority.",
            "accepted_alternatives": [],
            "original_or_copy": "Proof + copy",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "last_reviewed": "2026-11-28"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "A photo meeting the Exit-Entry Document Photo Guidelines is submitted; dimensions are not given on the pages read and live capture is not stated."
        },
        "fees": {
          "currency": "CNY",
          "ordinary_passport_per_booklet": 120,
          "fee_records": [
            {
              "currency": "CNY",
              "amount": 120,
              "base_amount": 120,
              "emergency_surcharge": 0,
              "total_payable": 120,
              "applicant_category": "adult_first_application_age_16_plus",
              "application_channel": "domestic_exit_entry_office",
              "validity_period": "10_years",
              "discount_eligibility": "Fee is per passport booklet; annotations are free.",
              "applicable_conditions": "Chinese citizens who are mainland residents applying at a public security exit-entry administration. Passport validity 10 years for holders aged 16 and over.",
              "official_source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "CNY",
              "amount": 120,
              "base_amount": 120,
              "emergency_surcharge": 0,
              "total_payable": 120,
              "applicant_category": "minor_first_application_under_16",
              "application_channel": "domestic_exit_entry_office",
              "validity_period": "5_years",
              "discount_eligibility": "Fee is per passport booklet.",
              "applicable_conditions": "Chinese citizens who are mainland residents applying at a public security exit-entry administration. Applicants under 16 must be accompanied by a guardian; passport validity 5 years.",
              "official_source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "CNY",
              "amount": 120,
              "base_amount": 120,
              "emergency_surcharge": 0,
              "total_payable": 120,
              "applicant_category": "renewal",
              "application_channel": "domestic_exit_entry_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fee is per passport booklet.",
              "applicable_conditions": "Chinese citizens who are mainland residents applying at a public security exit-entry administration. Renewal of an ordinary passport.",
              "official_source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "CNY",
              "amount": 120,
              "base_amount": 120,
              "emergency_surcharge": 0,
              "total_payable": 120,
              "applicant_category": "reissue_lost_damaged_stolen",
              "application_channel": "domestic_exit_entry_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fee is per passport booklet.",
              "applicable_conditions": "Chinese citizens who are mainland residents applying at a public security exit-entry administration. Reissue after damage, loss or theft.",
              "official_source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845635.html",
              "effective_date": null,
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            },
            {
              "currency": "CNY",
              "amount": 120,
              "base_amount": 120,
              "emergency_surcharge": 0,
              "total_payable": 120,
              "applicant_category": "ordinary_passport_overseas",
              "application_channel": "consular_overseas",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Reduced from RMB 160 to RMB 120 per passport or travel document; documents accepted before 1 July 2019 charged at the old rate.",
              "applicable_conditions": "Chinese embassies and consulates abroad, ordinary passports and travel documents.",
              "official_source_url": "https://cs.mfa.gov.cn/lgk1/201907/t20190701_834348.shtml",
              "effective_date": "2019-07-01",
              "verification_date": "2026-11-28",
              "date_checked": "2026-11-28",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "domestic_household_registration_location": "Within 7 working days of acceptance (Beijing government portal reproducing NIA content).",
          "domestic_cross_province": "20 days as stated on the Beijing pages, although the same portal also states nationwide handling since 1 April 2019.",
          "statutory_general": "Passport Law Art. 6: issued within 15 days of receiving materials; up to 30 days in outlying or poor-transport areas.",
          "consular_overseas": "Not found"
        },
        "sources": [
          {
            "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
            "publisher": "Beijing Municipal People's Government (source: NIA 12367)",
            "page_title": "Passport first-time application materials (Chinese)",
            "checked_at": "2026-11-28",
            "claims": [
              "eligibility",
              "documents",
              "fees",
              "processing_times",
              "validity"
            ]
          },
          {
            "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/",
            "publisher": "Beijing Municipal People's Government",
            "page_title": "Outbound travel permit guide - ordinary passport overview",
            "checked_at": "2026-11-28",
            "claims": [
              "eligibility",
              "age_bands",
              "steps",
              "validity",
              "online_application"
            ]
          },
          {
            "url": "https://english.henan.gov.cn/2020/12-18/2003105.html",
            "publisher": "Henan Provincial People's Government (English text of the Passport Law)",
            "page_title": "Passport Law of the People's Republic of China",
            "checked_at": "2026-11-28",
            "claims": [
              "issuing_authorities",
              "processing_times",
              "validity"
            ]
          },
          {
            "url": "https://cs.mfa.gov.cn/lgk1/201907/t20190701_834348.shtml",
            "publisher": "Ministry of Foreign Affairs, PRC (Consular Department)",
            "page_title": "Chinese embassies and consulates lower fees for ordinary passports and travel documents",
            "checked_at": "2026-11-28",
            "claims": [
              "fees"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Renewal is available if visa pages are nearly used up, validity is under six months, household register details (name, gender, ID number, birthplace, date of birth) changed, appearance changed significantly, fingerprints can now be collected after an injury healed, or other cases recognised by the exit-entry authority.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Reissue is available for ordinary passports that are damaged, lost or stolen.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845635.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Since 20 November 2025, residents aged 16 and over in 50 pilot cities may renew or replace online if the document is still valid and fingerprints were recorded in a prior application; registered state functionaries and active-duty military are excluded.",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/",
            "last_reviewed": "2026-11-28"
          },
          {
            "rule": "Pilot cities expanded from 20 to 50 on 20 November 2025; applicants must be registered residents above 16.",
            "source_url": "https://en.nia.gov.cn/n147413/c187308/content.html",
            "last_reviewed": "2026-11-28"
          }
        ],
        "steps": [
          {
            "step": "Prepare the renewal or reissue documents and submit them at the exit-entry administration at the household registration location (appointment optional).",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html"
          },
          {
            "step": "In eligible pilot cities, apply online through the NIA government service platform for renewal or reissue.",
            "source_url": "https://en.nia.gov.cn/n147413/c187308/content.html"
          },
          {
            "step": "Passport is approved and produced within 7 working days of acceptance at the household registration location (20 days cross-province, as stated).",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845635.html"
          }
        ],
        "documents": [
          {
            "document_name": "Photo meeting the Exit-Entry Document Photo Guidelines",
            "requiredness": "required",
            "conditions": "Specifications are in the separate guidelines; not listed on this page.",
            "accepted_alternatives": [],
            "original_or_copy": "Photo",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Application Form for Chinese Citizen Exit-Entry Documents",
            "requiredness": "required",
            "conditions": "Application form for Chinese citizen exit-entry documents.",
            "accepted_alternatives": [],
            "original_or_copy": "Completed form",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Resident identity card",
            "requiredness": "required",
            "conditions": "A temporary resident identity card may be submitted while the ID is being issued, replaced or reissued.",
            "accepted_alternatives": [
              "Temporary resident identity card"
            ],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Other materials approved by the provincial exit-entry authority and the National Immigration Administration",
            "requiredness": "conditional",
            "conditions": "Only if required.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Original ordinary passport and copy",
            "requiredness": "required",
            "conditions": "Renewal only.",
            "accepted_alternatives": [],
            "original_or_copy": "Original + copy",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Guardianship proof and guardian ID copies (applicants under 16)",
            "requiredness": "conditional",
            "conditions": "Guardian must accompany the child; proof such as birth certificate or household register plus copies of guardian's ID or passport. If the guardian cannot attend, an authorised escort with a guardian authorisation letter and the escort's ID may attend.",
            "accepted_alternatives": [],
            "original_or_copy": "Proof + copies",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Employer approval (registered state functionaries)",
            "requiredness": "conditional",
            "conditions": "Approval from the employing unit or superior authority under personnel management rules.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Military ID and approval (active-duty military)",
            "requiredness": "conditional",
            "conditions": "Identity proof with copy plus approval from the competent military authority.",
            "accepted_alternatives": [],
            "original_or_copy": "Proof + copy",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Proof of overseas residence and temporary residence certificate (overseas residents on short return visits)",
            "requiredness": "conditional",
            "conditions": "Temporary residence certificate issued by the local police.",
            "accepted_alternatives": [],
            "original_or_copy": "not_stated_on_official_page",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "last_reviewed": "2026-11-28"
          },
          {
            "document_name": "Statement of loss or theft; or the damaged passport",
            "requiredness": "required",
            "conditions": "Loss/theft: written statement of circumstances. Damage: submit the damaged passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Statement / damaged passport",
            "translation_or_legalisation": "Foreign-language documents must be translated into Chinese",
            "source_url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845635.html",
            "last_reviewed": "2026-11-28"
          }
        ],
        "sources": [
          {
            "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
            "publisher": "Beijing Municipal People's Government",
            "page_title": "Passport renewal materials (Chinese)",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845635.html",
            "publisher": "Beijing Municipal People's Government",
            "page_title": "Passport reissue materials (Chinese)",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/",
            "publisher": "Beijing Municipal People's Government",
            "page_title": "Ordinary passport overview",
            "checked_at": "2026-11-28"
          },
          {
            "url": "https://en.nia.gov.cn/n147413/c187308/content.html",
            "publisher": "National Immigration Administration",
            "page_title": "Announcement on Implementing 10 New Measures to Support the Expansion of Opening-up",
            "checked_at": "2026-11-28"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/",
        "publisher": "Beijing Municipal People's Government",
        "page_title": "Ordinary passport overview",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845633.html",
        "publisher": "Beijing Municipal People's Government",
        "page_title": "Passport first-time application materials",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845634.html",
        "publisher": "Beijing Municipal People's Government",
        "page_title": "Passport renewal materials",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://www.beijing.gov.cn/fuwu/bmfw/bmzt/cjybz/hz/blzn/201905/t20190522_1845635.html",
        "publisher": "Beijing Municipal People's Government",
        "page_title": "Passport reissue materials",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://english.henan.gov.cn/2020/12-18/2003105.html",
        "publisher": "Henan Provincial People's Government",
        "page_title": "Passport Law of the People's Republic of China",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://cs.mfa.gov.cn/lgk1/201907/t20190701_834348.shtml",
        "publisher": "Ministry of Foreign Affairs, PRC",
        "page_title": "Overseas ordinary passport and travel document fee reduction",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://kab.sww.sh.gov.cn/xwzx/001001/20190712/b407775f-04b2-4b22-a388-45eebd2973cf.html",
        "publisher": "Shanghai Municipal Commerce Commission port office (republishing NIA notice of 24 June 2019)",
        "page_title": "Ordinary passport and HK/Macao permit fee reduction from 1 July 2019",
        "checked_at": "2026-11-28"
      },
      {
        "url": "https://en.nia.gov.cn/n147413/c187308/content.html",
        "publisher": "National Immigration Administration",
        "page_title": "Announcement on 10 New Measures (online renewal pilot)",
        "checked_at": "2026-11-28"
      }
    ],
    "trusted_domains": [
      "nia.gov.cn",
      "en.nia.gov.cn",
      "s.nia.gov.cn",
      "mps.gov.cn",
      "mfa.gov.cn",
      "cs.mfa.gov.cn",
      "beijing.gov.cn"
    ],
    "fee_review_notes": [
      "RMB 120 per ordinary passport booklet is stated on the Beijing government portal pages (first application, renewal, reissue; content attributed to NIA 12367) and on the Ministry of Foreign Affairs page for overseas missions. The NIA notice of 24 June 2019 (reprinted by the Shanghai port office, cut from RMB 160 to RMB 120, effective 1 July 2019) corroborates it.",
      "nia.gov.cn, mps.gov.cn and gov.cn pages could not be fetched (robots.txt unreachable or client error), so the primary NIA guide was not read; domestic documents, fees and times come from the Beijing municipal portal's NIA-sourced guide pages, which carry 2019 URLs but reference 2025 changes.",
      "effective_date is null on domestic records because the Beijing pages do not state it; the 1 July 2019 date is stated on the MFA page (used on the overseas record) and the Shanghai reprint. Passport validity is stated only for first-application records (10 years aged 16+, 5 years under 16); renewal/reissue/overseas validity_period is 'not_stated_on_official_page'.",
      "Overseas (consular) application documents, steps and times were not found on a page that could be opened, so the consular jurisdiction carries only the fee and the issuing-authority statement in the Passport Law. Photo specifications were not read.",
      "Pack kept as review_pending because the primary NIA pages were unreachable and the overseas channel is undocumented."
    ]
  },
  "TR": {
    "country_code": "TR",
    "country_name": "Turkey",
    "authority_name": "General Directorate of Population and Citizenship Affairs (NVI), Ministry of Interior (domestic) / Turkish diplomatic missions and consulates, Ministry of Foreign Affairs (overseas)",
    "official_portal_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (provincial and district population and citizenship directorates)",
        "application_channel": "domestic",
        "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
      },
      {
        "name": "Overseas (Turkish embassies, consulates-general and consulates; appointments via konsolosluk.gov.tr)",
        "application_channel": "consular",
        "source_url": "https://konsolosluk.gov.tr/Faq/Index"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Turkish citizens may apply for a general passport; applications are made in person regardless of age. No passport is issued to people under a court travel ban, with security records, or detainees/convicts (Instruction Arts. 15, 17, 27).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Validity options 1, 2, 3 or 4 to 10 years, minimum 6 months; applicants under 18 get a maximum of 5 years, those 18 and over a maximum of 10 years (Art. 10(4)(a)).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Biometric data (ten fingerprints) is taken from age 7; applicants under 12 do not sign (the legal representative signs) (Arts. 16(2)(f), 17(11)(b)). Children need a national ID card with a Turkish ID number first.",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Abroad: apply in person at the consular section; booking is at konsolosluk.gov.tr; a child cannot be added to a parent's passport.",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Book an appointment (or walk in) and take a queue number; appointments are cancelled if the applicant is more than 30 minutes late (Art. 17(2)-(3)). Abroad, book at konsolosluk.gov.tr.",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Fingerprint enrolment or verification and ID number check; any travel ban or record stops the application (Art. 17(4)).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Officer verifies documents, photo and signature, scans them and prints the application form for signing (Art. 17(5)).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Control officer reviews and approval officer approves the file before personalisation (Art. 17(6)); rejected files are cancelled with a stated reason (Art. 17(7)).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Pay harc and booklet fee (receipt needed unless the system confirms payment). Abroad, fees are paid at the mission.",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Collect the passport in person; applicants can track status via e-Devlet, web, call centre, SMS or email (Art. 34). Abroad, delivery to the mission may take up to two to three months.",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index"
          }
        ],
        "documents": [
          {
            "document_name": "Original national ID card (nufus cuzdani / T.C. kimlik karti) or temporary ID document",
            "requiredness": "required",
            "conditions": "Original; applications are made in person (Instruction Art. 16(1)(a), 16(2)(a), 17(1)). Abroad the card must carry a Turkish ID number.",
            "accepted_alternatives": [
              "Temporary identity document"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Biometric photo",
            "requiredness": "required",
            "conditions": "Taken within the last 6 months, ICAO standard; photocopies and non-biometric photos rejected (Art. 16(2)(b)). Abroad: 50x60 mm, white background (konsolosluk.gov.tr FAQ; Milan consulate page).",
            "accepted_alternatives": [],
            "original_or_copy": "Original print",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Fee receipt (harc and defter/blank booklet fee)",
            "requiredness": "required",
            "conditions": "Original receipt is needed unless the system confirms payment (Art. 16(2)(d)). Abroad, fees are paid at the mission (Milan page: cash).",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Fingerprints (taken at application)",
            "requiredness": "required",
            "conditions": "Applications without fingerprints or failed verification are not accepted (Art. 16(1)(f)); taken from age 7, ten fingers (Art. 16(2)(f)).",
            "accepted_alternatives": [],
            "original_or_copy": "Not applicable",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Student certificate",
            "requiredness": "conditional",
            "conditions": "Only for the fee-free (harcsiz) student passport (Art. 16(1)(c)). Abroad (London page): signed and stamped letter issued within the last 2 months.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Custody or guardianship decision and consent of legal representative(s)",
            "requiredness": "conditional",
            "conditions": "For minors under 18 and restricted persons (Art. 16(1)(e), 16(2)(e)): both parents sign consent at application, or notarized consent for an absent parent; custodial parent if divorced; mother if parents unmarried; notarized consent if a parent is a foreign national.",
            "accepted_alternatives": [
              "Notarized consent (muvafakatname)",
              "Power of attorney for an accompanying adult"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Previously issued passports not cancelled in the system",
            "requiredness": "conditional",
            "conditions": "Must be presented if held (Art. 16(1)(c-cedilla)); abroad listed as 'any previous passports'.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "Applicant supplies a biometric ICAO photo taken within 6 months: face height 32-36 mm (70-80% of photo), plain background, straight look, mouth closed; headscarf allowed if face visible chin to hairline (Instruction Art. 16(2)(b)). Abroad: 50x60 mm white background; do not trim to 35x45 mm (konsolosluk.gov.tr FAQ)."
        },
        "fees": {
          "currency": "TRY",
          "fee_records": [
            {
              "currency": "TRY",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_or_minor",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Domestic harc and booklet amounts are set by law (Harclar Kanunu tariff 6) and are not stated in the Instruction.",
              "applicable_conditions": "Amount not confirmed from an official page that could be opened (nvi.gov.tr pages blocked automated access).",
              "official_source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 45,
              "base_amount": 45,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "consular_italy_6_months",
              "application_channel": "consular_overseas_milan_italy",
              "validity_period": "6_months",
              "discount_eligibility": "Harc only. Students under 25 enrolled in Italy pay no harc and only booklet 27 EUR + postage 4 EUR = 31 EUR (2026).",
              "applicable_conditions": "Turkish Consulate General Milan page dated 01.07.2026, harc table 'as of 2026', cash payment. The page does not say whether the booklet and postage fees are added for non-student applicants, so total_payable is unknown. Minors: validity max 5 years, no separate fee row.",
              "official_source_url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 52,
              "base_amount": 52,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "consular_italy_1_year",
              "application_channel": "consular_overseas_milan_italy",
              "validity_period": "1_year",
              "discount_eligibility": "Harc only. Students under 25 enrolled in Italy pay no harc and only booklet 27 EUR + postage 4 EUR = 31 EUR (2026).",
              "applicable_conditions": "Turkish Consulate General Milan page dated 01.07.2026, harc table 'as of 2026', cash payment. The page does not say whether the booklet and postage fees are added for non-student applicants, so total_payable is unknown. Minors: validity max 5 years, no separate fee row.",
              "official_source_url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 65,
              "base_amount": 65,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "consular_italy_2_years",
              "application_channel": "consular_overseas_milan_italy",
              "validity_period": "2_years",
              "discount_eligibility": "Harc only. Students under 25 enrolled in Italy pay no harc and only booklet 27 EUR + postage 4 EUR = 31 EUR (2026).",
              "applicable_conditions": "Turkish Consulate General Milan page dated 01.07.2026, harc table 'as of 2026', cash payment. The page does not say whether the booklet and postage fees are added for non-student applicants, so total_payable is unknown. Minors: validity max 5 years, no separate fee row.",
              "official_source_url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 79,
              "base_amount": 79,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "consular_italy_3_years",
              "application_channel": "consular_overseas_milan_italy",
              "validity_period": "3_years",
              "discount_eligibility": "Harc only. Students under 25 enrolled in Italy pay no harc and only booklet 27 EUR + postage 4 EUR = 31 EUR (2026).",
              "applicable_conditions": "Turkish Consulate General Milan page dated 01.07.2026, harc table 'as of 2026', cash payment. The page does not say whether the booklet and postage fees are added for non-student applicants, so total_payable is unknown. Minors: validity max 5 years, no separate fee row.",
              "official_source_url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 98,
              "base_amount": 98,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "consular_italy_4_to_10_years",
              "application_channel": "consular_overseas_milan_italy",
              "validity_period": "4_to_10_years",
              "discount_eligibility": "Harc only. Students under 25 enrolled in Italy pay no harc and only booklet 27 EUR + postage 4 EUR = 31 EUR (2026).",
              "applicable_conditions": "Turkish Consulate General Milan page dated 01.07.2026, harc table 'as of 2026', cash payment. The page does not say whether the booklet and postage fees are added for non-student applicants, so total_payable is unknown. Minors: validity max 5 years, no separate fee row.",
              "official_source_url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "domestic_normal": "Not stated on the pages read.",
          "consular_overseas": "Up to two to three months with no fixed timeline (konsolosluk.gov.tr FAQ); personalisation is usually completed on the day of application."
        },
        "sources": [
          {
            "url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "publisher": "General Directorate of Population and Citizenship Affairs (NVI)",
            "page_title": "Second Generation Passport Application Instruction (11.05.2023)",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "steps",
              "documents",
              "photo",
              "age_bands"
            ]
          },
          {
            "url": "https://konsolosluk.gov.tr/Faq/Index",
            "publisher": "Ministry of Foreign Affairs, consular services portal",
            "page_title": "konsolosluk.gov.tr FAQ - passport applications abroad",
            "checked_at": "2026-11-29",
            "claims": [
              "steps",
              "documents",
              "processing_times",
              "minors"
            ]
          },
          {
            "url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
            "publisher": "Turkish Consulate General Milan",
            "page_title": "Passport fees (page dated 01.07.2026)",
            "checked_at": "2026-11-29",
            "claims": [
              "fees"
            ]
          },
          {
            "url": "https://londra-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c7b68a28-608e-43e9-92e4-cc54bb2a1b3f.pdf",
            "publisher": "Turkish Consulate General London",
            "page_title": "Passport applications (undated)",
            "checked_at": "2026-11-29",
            "claims": [
              "documents"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Renewal cancels the valid second-generation passport through the system; remaining validity of the same passport type carries over with a total cap of 10 years (Instruction Arts. 9(4)(a), 10(4)(b)).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Current e-passports cannot be extended; a new application in person is required at expiry. A person may hold a maximum of two passports at a time.",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Lost or stolen abroad: report to local police, notify the mission and apply with the police report; remaining validity may be transferred. An emergency temporary passport (valid one month, one-way, no fee per the FAQ) can be issued.",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "After a change in personal details (for example marriage), register the change, update the ID card, then apply for a new passport.",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Follow the same appointment, fingerprint, verification and approval process as a first passport (Art. 17).",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Present the previous passport; it is cancelled in the system and physically (stamp, punched cover, chip area cut) (Art. 9(4)(a)). Abroad, the old passport stays valid until the new one is collected, then its data pages are cancelled and returned.",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf"
          },
          {
            "step": "Pay harc and booklet fee and collect the passport in person.",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index"
          }
        ],
        "documents": [
          {
            "document_name": "Existing second-generation passport (to be cancelled)",
            "requiredness": "conditional",
            "conditions": "Renewal cancels the valid passport in the system via the 'yenileme' option and it is physically cancelled (Art. 9(4)(a)). Abroad the old passport is kept until the new one is collected (konsolosluk.gov.tr FAQ).",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Police report",
            "requiredness": "conditional",
            "conditions": "Lost or stolen abroad: obtain a written report from local police and apply with it (konsolosluk.gov.tr FAQ).",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://konsolosluk.gov.tr/Faq/Index",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Original national ID card",
            "requiredness": "required",
            "conditions": "As for a first passport (Art. 16(1)(a)).",
            "accepted_alternatives": [
              "Temporary identity document"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Biometric photo",
            "requiredness": "required",
            "conditions": "As for a first passport (Art. 16(2)(b)).",
            "accepted_alternatives": [],
            "original_or_copy": "Original print",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Fee receipt (harc and defter bedeli)",
            "requiredness": "required",
            "conditions": "As for a first passport (Art. 16(2)(d)).",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Consent documents for minors",
            "requiredness": "conditional",
            "conditions": "Same parental consent rules as a first passport for applicants under 18.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
            "publisher": "General Directorate of Population and Citizenship Affairs (NVI)",
            "page_title": "Second Generation Passport Application Instruction (11.05.2023)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://konsolosluk.gov.tr/Faq/Index",
            "publisher": "Ministry of Foreign Affairs, consular services portal",
            "page_title": "konsolosluk.gov.tr FAQ - passport applications abroad",
            "checked_at": "2026-11-29"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.nvi.gov.tr/kurumlar/nvi.gov.tr/mevzuat/nufusmevzuat/talimat/pasaportvesurucuislemleri/11052023-tarihli-Ikinci-Nesil-Pasaport-Uygulama-Talimati-.pdf",
        "publisher": "General Directorate of Population and Citizenship Affairs (NVI)",
        "page_title": "Second Generation Passport Application Instruction (11.05.2023)",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://konsolosluk.gov.tr/Faq/Index",
        "publisher": "Ministry of Foreign Affairs",
        "page_title": "konsolosluk.gov.tr FAQ",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://milano-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c221c40b-92b3-4961-bbde-1046e389101e.pdf",
        "publisher": "Turkish Consulate General Milan",
        "page_title": "Passport fees (01.07.2026)",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://londra-bk.mfa.gov.tr/Content/assets/consulate/images/localCache/1/c7b68a28-608e-43e9-92e4-cc54bb2a1b3f.pdf",
        "publisher": "Turkish Consulate General London",
        "page_title": "Passport applications",
        "checked_at": "2026-11-29"
      }
    ],
    "trusted_domains": [
      "nvi.gov.tr",
      "konsolosluk.gov.tr",
      "mfa.gov.tr"
    ],
    "fee_review_notes": [
      "Domestic harc and booklet fees (TRY) are NOT confirmed: the nvi.gov.tr fee pages (2026 Yili Basvuru Ucretleri etc.) were found but automated access was blocked (robots.txt unreachable), and the Instruction says the amounts are set by law without stating them. Domestic record is an unverified placeholder.",
      "The konsolosluk.gov.tr FAQ fee table is labelled 2020 figures (TRY) and was deliberately not used. News sites (Milliyet, CNN Turk) were not used as they are not official.",
      "Only the Milan consulate (EUR harc, page dated 01.07.2026) was read. It lists harc only; booklet 27 EUR and postage 4 EUR appear in the student section only, so total_payable for ordinary applicants is unknown and all overseas records are unverified. Other missions set their own currency amounts and were not read.",
      "The London consulate page is undated; it was used only for document lists. The nvi.gov.tr provincial pages (documents/steps) were blocked, so documents and steps rely on the 2023 NVI Instruction, which may have since been amended.",
      "No effective_date is stated on any read fee source, so effective_date is null."
    ],
    "notes": [
      "Domestic fees unconfirmed; pack stays review_pending."
    ]
  },
  "VN": {
    "country_code": "VN",
    "country_name": "Vietnam",
    "authority_name": "Immigration Department, Ministry of Public Security (provincial Public Security Exit-Entry Management Offices) / Vietnamese missions abroad, Ministry of Foreign Affairs",
    "official_portal_url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (provincial Public Security Exit-Entry Management Offices; online via National Public Service Portal)",
        "application_channel": "domestic",
        "source_url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131"
      },
      {
        "name": "Overseas (Vietnamese embassies and consulates-general)",
        "application_channel": "consular",
        "source_url": "https://vnconsulate-shihanoukville.mofa.gov.vn/en/tin-chi-tiet/chi-tiet/thong-bao-viec-trien-khai-cap-ho-chieu-dien-tu-59712-1429.html"
      }
    ],
    "age_bands": [
      {
        "label": "Child (under 14)",
        "min_age": 0,
        "max_age": 13,
        "age_basis_source": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
      },
      {
        "label": "Person aged 14 and over",
        "min_age": 14,
        "max_age": null,
        "age_basis_source": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Vietnamese citizens aged 14 and over may be issued a chip-embedded or non-chip passport; under 14 only a non-chip passport.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "First-time applicants file at the provincial exit-entry office where they have permanent or temporary residence; holders of a citizen ID card may file at any provincial office. Applicants must not fall under the cases where exit/entry papers are withheld under Article 21 of the Law on Exit and Entry of Vietnamese Citizens.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Applicants under 14, lacking civil capacity or with cognitive difficulties are represented by a legal representative who fills out and signs the form.",
            "source_url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Prepare 1 set of documents and optionally complete the declaration online first.",
            "source_url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131"
          },
          {
            "step": "Submit in person at the provincial Exit-Entry Management Office, or online via the National Public Service Portal or Ministry of Public Security portal (online files need electronic certification, otherwise send papers by postal service).",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
          },
          {
            "step": "Staff check the file, photograph the applicant and take fingerprints for first-time chip passports; a complete file receives an appointment slip and the fee is collected.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
          },
          {
            "step": "Collect the passport on the appointment date in person or by postal delivery (applicant pays shipping).",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
          },
          {
            "step": "Overseas: Vietnamese consulates have begun issuing chip passports; procedures were not readable on the page opened.",
            "source_url": "https://vnconsulate-shihanoukville.mofa.gov.vn/en/tin-chi-tiet/chi-tiet/thong-bao-viec-trien-khai-cap-ho-chieu-dien-tu-59712-1429.html"
          }
        ],
        "documents": [
          {
            "document_name": "Passport application form TK01 (age 14+) or TK01a (under 14)",
            "requiredness": "required",
            "conditions": "1 original; forms under Circular 69/2026/TT-BCA (the TTHC page lists Circular 31/2023/TT-BCA). Legal representative completes and signs for applicants under 14 or lacking civil capacity.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Recent photo 4 cm x 6 cm",
            "requiredness": "required",
            "conditions": "Taken within 6 months, white background, facing camera, head uncovered, both ears visible, no glasses.",
            "accepted_alternatives": [],
            "original_or_copy": "Original print",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Citizen ID card, eID or valid passport (for identification at submission)",
            "requiredness": "conditional",
            "conditions": "To be shown when submitting in person.",
            "accepted_alternatives": [
              "Citizen ID card",
              "eID (VNeID)",
              "Valid passport"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Birth certificate or birth extract",
            "requiredness": "conditional",
            "conditions": "Only for applicants under 14 without a personal identification number.",
            "accepted_alternatives": [],
            "original_or_copy": "Copy; if no copy, copy plus original shown",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of legal representative status",
            "requiredness": "conditional",
            "conditions": "For minors, persons lacking civil capacity or with cognitive/decision difficulties.",
            "accepted_alternatives": [],
            "original_or_copy": "Copy, or copy plus original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "Applicant supplies a 4x6 cm photo taken within 6 months, white background, facing camera, head uncovered, both ears visible, no glasses; staff also photograph the applicant at submission for the chip passport (procedure page)."
        },
        "fees": {
          "currency": "VND",
          "fee_records": [
            {
              "currency": "VND",
              "amount": 200000,
              "base_amount": 200000,
              "emergency_surcharge": 0,
              "total_payable": 200000,
              "applicant_category": "first_issue_chip_or_non_chip",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Same fee for chip and non-chip passports; no extra charge for early issuance (Q&A). Online-filing discount not found on any page read.",
              "applicable_conditions": "Domestic first-time (new) issuance, Circular 28/2026/TT-BTC; shipping fee for postal delivery is paid separately by applicant. See fee_review_notes on conflicting 100,000 VND mention.",
              "official_source_url": "https://xaydungchinhsach.chinhphu.vn/muc-thu-le-phi-cap-ho-chieu-giay-thong-hanh-giay-phep-xuat-canh-tem-ab-119260401102312629.htm",
              "effective_date": "2026-04-01",
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "VND",
              "amount": 200000,
              "base_amount": 200000,
              "emergency_surcharge": 0,
              "total_payable": 200000,
              "applicant_category": "renewal_reissue_new_booklet",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No extra fee for early issuance.",
              "applicable_conditions": "National Public Service Portal Q&A states 200,000 VND for first-time or re-issued passport (reissue other than loss/damage). Undated Q&A; amount matches Circular 28/2026/TT-BTC.",
              "official_source_url": "https://dichvucong.gov.vn/p/home/dvc-chi-tiet-cau-hoi.html?id=19738&row_limit=1",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "VND",
              "amount": 400000,
              "base_amount": 400000,
              "emergency_surcharge": 0,
              "total_payable": 400000,
              "applicant_category": "reissue_lost_or_damaged",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "None found.",
              "applicable_conditions": "Re-issuance because passport was damaged or lost, Circular 28/2026/TT-BTC.",
              "official_source_url": "https://xaydungchinhsach.chinhphu.vn/muc-thu-le-phi-cap-ho-chieu-giay-thong-hanh-giay-phep-xuat-canh-tem-ab-119260401102312629.htm",
              "effective_date": "2026-04-01",
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "VND",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "consular_overseas",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Overseas fees not read.",
              "applicable_conditions": "Consular fees for passports issued by Vietnamese missions abroad were not confirmed (embassy fee pages blocked; Sihanoukville notice body not readable).",
              "official_source_url": "https://vnconsulate-shihanoukville.mofa.gov.vn/en/tin-chi-tiet/chi-tiet/thong-bao-viec-trien-khai-cap-ho-chieu-dien-tu-59712-1429.html",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ],
          "fee_review_notes": [
            "Two official pages give conflicting domestic fee figures (VND 200,000 under Circular 28/2026/TT-BTC, effective 2026-04-01, vs VND 100,000 under Circular 64/2025/TT-BTC). Shown as not confirmed until a human confirms which applies."
          ]
        },
        "processing_times": {
          "domestic_normal": "No more than 8 working days from receipt of a complete file and successful payment.",
          "consular_overseas": "Not stated on the pages read."
        },
        "sources": [
          {
            "url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "publisher": "Government Portal (chinhphu.vn)",
            "page_title": "Procedure for issuing ordinary passports domestically (14/07/2026)",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "steps",
              "documents",
              "photo",
              "processing_times"
            ]
          },
          {
            "url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131",
            "publisher": "National Public Service Portal",
            "page_title": "Cap ho chieu pho thong o trong nuoc (thuc hien tai cap tinh), code 1.001456",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "processing_times",
              "channels"
            ]
          },
          {
            "url": "https://xaydungchinhsach.chinhphu.vn/muc-thu-le-phi-cap-ho-chieu-giay-thong-hanh-giay-phep-xuat-canh-tem-ab-119260401102312629.htm",
            "publisher": "Government Portal (chinhphu.vn)",
            "page_title": "Fee for issuing passports - Circular 28/2026/TT-BTC (01/04/2026)",
            "checked_at": "2026-11-29",
            "claims": [
              "fees"
            ]
          },
          {
            "url": "https://dichvucong.gov.vn/p/home/dvc-chi-tiet-cau-hoi.html?id=19738&row_limit=1",
            "publisher": "National Public Service Portal",
            "page_title": "Q&A on passport fee",
            "checked_at": "2026-11-29",
            "claims": [
              "fees"
            ]
          },
          {
            "url": "https://en.baochinhphu.vn/renewed-fees-on-entry-exit-transit-residence-in-viet-nam-111260401112530125.htm",
            "publisher": "Vietnam Government News (baochinhphu.vn)",
            "page_title": "Renewed fees on entry, exit, transit, residence (01/04/2026)",
            "checked_at": "2026-11-29",
            "claims": [
              "fees"
            ]
          },
          {
            "url": "https://vnconsulate-shihanoukville.mofa.gov.vn/en/tin-chi-tiet/chi-tiet/thong-bao-viec-trien-khai-cap-ho-chieu-dien-tu-59712-1429.html",
            "publisher": "Vietnamese Consulate General in Sihanoukville (MOFA)",
            "page_title": "Notice on e-passport issuance",
            "checked_at": "2026-11-29",
            "claims": [
              "overseas"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Re-issue applicants present the most recently issued valid passport; if a valid passport was lost, a loss report or the authority's notice of receipt is attached.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Same age rules: chip passport from 14, non-chip only under 14. The procedure covers new issuance and re-issuance through the same file; fee differs for loss/damage.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Applicants must not fall under the cases where exit/entry papers are withheld (Law Art. 21).",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Prepare the form, photo and previous passport (or loss report) and submit in person or via the National Public Service Portal.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
          },
          {
            "step": "Pay the fee after the file is accepted, then collect on the appointment date (in person or postal delivery); processing up to 8 working days.",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm"
          }
        ],
        "documents": [
          {
            "document_name": "Passport application form TK01 or TK01a",
            "requiredness": "required",
            "conditions": "Same form as for a first passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Recent photo 4 cm x 6 cm",
            "requiredness": "required",
            "conditions": "Within 6 months, white background, no glasses.",
            "accepted_alternatives": [],
            "original_or_copy": "Original print",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Most recently issued valid passport",
            "requiredness": "required",
            "conditions": "For anyone previously issued a passport.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Loss report or proof the authority received the loss report",
            "requiredness": "conditional",
            "conditions": "If a still-valid passport was lost: attach the loss report or the authority's notice of receipt.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of legal representative status",
            "requiredness": "conditional",
            "conditions": "For minors, persons lacking civil capacity or with cognitive/decision difficulties.",
            "accepted_alternatives": [],
            "original_or_copy": "Copy, or copy plus original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
            "publisher": "Government Portal (chinhphu.vn)",
            "page_title": "Procedure for issuing ordinary passports domestically",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131",
            "publisher": "National Public Service Portal",
            "page_title": "Procedure 1.001456",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://dichvucong.gov.vn/p/home/dvc-chi-tiet-cau-hoi.html?id=19738&row_limit=1",
            "publisher": "National Public Service Portal",
            "page_title": "Q&A on passport fee",
            "checked_at": "2026-11-29"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://xaydungchinhsach.chinhphu.vn/thu-tuc-cap-ho-chieu-pho-thong-o-trong-nuoc-tai-cong-an-cap-tinh-119260714162349301.htm",
        "publisher": "Government Portal (chinhphu.vn)",
        "page_title": "Procedure for issuing ordinary passports",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://vpcp.dichvucong.gov.vn/p/home/dvc-tthc-thu-tuc-hanh-chinh-chi-tiet.html?ma_thu_tuc=2131",
        "publisher": "National Public Service Portal",
        "page_title": "Procedure 1.001456",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://xaydungchinhsach.chinhphu.vn/muc-thu-le-phi-cap-ho-chieu-giay-thong-hanh-giay-phep-xuat-canh-tem-ab-119260401102312629.htm",
        "publisher": "Government Portal (chinhphu.vn)",
        "page_title": "Circular 28/2026/TT-BTC fees",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://dichvucong.gov.vn/p/home/dvc-chi-tiet-cau-hoi.html?id=19738&row_limit=1",
        "publisher": "National Public Service Portal",
        "page_title": "Fee Q&A",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://en.baochinhphu.vn/renewed-fees-on-entry-exit-transit-residence-in-viet-nam-111260401112530125.htm",
        "publisher": "Vietnam Government News",
        "page_title": "Renewed fees",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://vnconsulate-shihanoukville.mofa.gov.vn/en/tin-chi-tiet/chi-tiet/thong-bao-viec-trien-khai-cap-ho-chieu-dien-tu-59712-1429.html",
        "publisher": "Vietnamese Consulate General Sihanoukville",
        "page_title": "E-passport notice",
        "checked_at": "2026-11-29"
      }
    ],
    "trusted_domains": [
      "chinhphu.vn",
      "dichvucong.gov.vn",
      "vpcp.dichvucong.gov.vn",
      "bocongan.gov.vn",
      "mofa.gov.vn"
    ],
    "fee_review_notes": [
      "Domestic fees 200,000 VND (new/re-issue) and 400,000 VND (lost/damaged) are read from the Government Portal article on Circular 28/2026/TT-BTC (effective 01/04/2026, stated) and the National Public Service Portal Q&A (undated).",
      "Conflict to review: the Government Portal procedure page (14/07/2026) lists two schedules, including 100,000 VND (and 200,000 for loss/damage) under Circular 64/2025/TT-BTC valid until 31/12/2026, without saying which applies. The vpcp.dichvucong TTHC page lists older rates (160,000/200,000 etc.) and is outdated. A human should confirm the current rate with the issuing authority.",
      "Validity period of the booklet is not stated on any page read, hence 'not_stated_on_official_page'. No online-filing discount was found.",
      "Overseas fees are unconfirmed: the Sihanoukville notice body was not readable and embassy fee pages were blocked, so the overseas record is an unverified placeholder; this and the conflict keep the pack review_pending.",
      "bocongan.gov.vn, dichvucong.bocongan.gov.vn and the full text of the Circular could not be opened. Third-party legal sites (thuvienphapluat, luatvietnam) were not used as sources."
    ],
    "notes": [
      "Overseas fees and document lists were not obtained; pack stays review_pending."
    ]
  },
  "ET": {
    "country_code": "ET",
    "country_name": "Ethiopia",
    "authority_name": "Immigration and Citizenship Service (ICS), Ethiopia",
    "official_portal_url": "https://ics.gov.et/",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (ICS offices, including Gotera and the Main Office; online booking via immigration.gov.et and ethiopianpassportservices.gov.et)",
        "application_channel": "domestic",
        "source_url": "https://ics.gov.et/information/for-regular-and-urgent-passport-service-applicants/"
      }
    ],
    "age_bands": [],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicants must hold a renewed kebele (local administration) ID, a birth certificate/birth card, and a National ID or Fayda ID (Amharic page summary); the English notice says a renewed kebele ID, a certified birth certificate and a Fayda (digital) ID, originals.",
            "source_url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "The ICS pages read do not state age limits, citizenship rules or passport validity.",
            "source_url": "https://ics.gov.et/information/important-notice-for-passport-service-applicants/",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Register on www.immigration.gov.et while holding the required documents (also bookable via the Passport Services site, ethiopianpassportservices.gov.et).",
            "source_url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/"
          },
          {
            "step": "Complete payment within one hour of registering, by CBE Birr, mobile banking or Telebirr.",
            "source_url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/"
          },
          {
            "step": "Applicants receive an SMS from 7876 asking them to give fingerprints and a photo; bring the original documents to the ICS office before the appointment date.",
            "source_url": "https://ics.gov.et/information/important-notice-for-passport-service-applicants/"
          },
          {
            "step": "For urgent new passports (2-day or 5-day), apply via the new e-Passport portal and attend the appointment in person at the ICS office in Gotera, bringing the Fayda ID and a printout of the online application confirmation.",
            "source_url": "https://ics.gov.et/information/for-urgent-passport-applicants/"
          }
        ],
        "documents": [
          {
            "document_name": "Renewed kebele (local administration) ID",
            "requiredness": "required",
            "conditions": "Original; appointment can be refused if documents are not presented before the appointment date.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Birth certificate / birth card (certified)",
            "requiredness": "required",
            "conditions": "English notice says 'certified birth certificate'; Amharic page says 'birth card'.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/important-notice-for-passport-service-applicants/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "National ID or Fayda (digital) ID",
            "requiredness": "required",
            "conditions": "Amharic page: National ID or Fayda ID; English notice and urgent notice: Fayda ID.",
            "accepted_alternatives": [
              "National ID"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Printout of online application confirmation",
            "requiredness": "conditional",
            "conditions": "Stated for urgent applications (new, renewal, replacement, correction) attending the Gotera office.",
            "accepted_alternatives": [],
            "original_or_copy": "Printout",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/for-urgent-passport-applicants/",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "notes": "The ICS notice says applicants are asked by SMS to give fingerprints and a photo at the ICS office; no applicant-supplied photo specification was read."
        },
        "fees": {
          "currency": "ETB",
          "fee_records": [
            {
              "currency": "ETB",
              "amount": 5000,
              "base_amount": 5000,
              "emergency_surcharge": 0,
              "total_payable": 5000,
              "applicant_category": "new_passport_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'New Passport, Normal'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 25000,
              "base_amount": 25000,
              "emergency_surcharge": 0,
              "total_payable": 25000,
              "applicant_category": "new_passport_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'New Passport, Urgent (2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 20000,
              "base_amount": 20000,
              "emergency_surcharge": 0,
              "total_payable": 20000,
              "applicant_category": "new_passport_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'New Passport, Urgent (5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": null,
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "consular_overseas",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Overseas fees not read.",
              "applicable_conditions": "Embassy/consulate fees for passports abroad were not confirmed: the ICS fee page lists a single ETB table without distinguishing domestic and overseas applicants, and no embassy fee page could be opened.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "urgent": "2-day and 5-day urgent options exist (ICS fee table); normal-service processing time not stated on pages read."
        },
        "sources": [
          {
            "url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Documents that must be fulfilled to issue a new passport (published 27 Nov 2025)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://ics.gov.et/information/important-notice-for-passport-service-applicants/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Important Notice for Passport Service Applicants (published 13 Sep 2025)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://ics.gov.et/information/for-regular-and-urgent-passport-service-applicants/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "For regular and urgent passport service applicants (published 28 Aug 2025)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://ics.gov.et/information/for-urgent-passport-applicants/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Announcement for Urgent Passport Applicants (published 15 Jul 2025)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Immigration and Citizenship Service Fees (Regulation 550/2024), published 26 Feb 2025",
            "checked_at": "2026-11-29"
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Fee table covers renewals (expired, page run-out, valid and damaged, with correction) and lost passports.",
            "source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Urgent renewal applicants apply online (2-day or 5-day service) and collect in person: surnames A to G at the Immigration Main Office, H to Z at the Immigration Office near Piazza Enat Building.",
            "source_url": "https://ics.gov.et/information/streamlined-urgent-passport-renewals/",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Apply online through the ethiopianpassportservices website choosing 2-day or 5-day service, wait for the appointment date, then collect in person at the assigned office.",
            "source_url": "https://ics.gov.et/information/streamlined-urgent-passport-renewals/"
          },
          {
            "step": "Urgent renewals, replacements for lost or damaged passports and data corrections: apply via the new e-Passport portal and attend the Gotera office appointment.",
            "source_url": "https://ics.gov.et/information/for-urgent-passport-applicants/"
          }
        ],
        "documents": [
          {
            "document_name": "Fayda ID",
            "requiredness": "required",
            "conditions": "Stated for urgent new, renewal, replacement and correction applications.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/for-urgent-passport-applicants/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Printout of online application confirmation",
            "requiredness": "required",
            "conditions": "Stated for urgent applications.",
            "accepted_alternatives": [],
            "original_or_copy": "Printout",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/for-urgent-passport-applicants/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Previous/old passport",
            "requiredness": "unknown",
            "conditions": "Pages read do not list it; not confirmed.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://ics.gov.et/information/streamlined-urgent-passport-renewals/",
            "last_reviewed": "2026-11-29"
          }
        ],
        "fees": {
          "currency": "ETB",
          "fee_records": [
            {
              "currency": "ETB",
              "amount": 5000,
              "base_amount": 5000,
              "emergency_surcharge": 0,
              "total_payable": 5000,
              "applicant_category": "renewal_expired_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Expired (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 25000,
              "base_amount": 25000,
              "emergency_surcharge": 0,
              "total_payable": 25000,
              "applicant_category": "renewal_expired_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Expired (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 20000,
              "base_amount": 20000,
              "emergency_surcharge": 0,
              "total_payable": 20000,
              "applicant_category": "renewal_expired_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Expired (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 5000,
              "base_amount": 5000,
              "emergency_surcharge": 0,
              "total_payable": 5000,
              "applicant_category": "renewal_page_runout_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Page Runout (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 25000,
              "base_amount": 25000,
              "emergency_surcharge": 0,
              "total_payable": 25000,
              "applicant_category": "renewal_page_runout_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Page Runout (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 20000,
              "base_amount": 20000,
              "emergency_surcharge": 0,
              "total_payable": 20000,
              "applicant_category": "renewal_page_runout_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Page Runout (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 12500,
              "base_amount": 12500,
              "emergency_surcharge": 0,
              "total_payable": 12500,
              "applicant_category": "renewal_expired_with_correction_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Expired with Correction (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 32500,
              "base_amount": 32500,
              "emergency_surcharge": 0,
              "total_payable": 32500,
              "applicant_category": "renewal_expired_with_correction_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Expired with Correction (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 27500,
              "base_amount": 27500,
              "emergency_surcharge": 0,
              "total_payable": 27500,
              "applicant_category": "renewal_expired_with_correction_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Expired with Correction (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 13000,
              "base_amount": 13000,
              "emergency_surcharge": 0,
              "total_payable": 13000,
              "applicant_category": "renewal_valid_and_damaged_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Valid and Damaged (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 33000,
              "base_amount": 33000,
              "emergency_surcharge": 0,
              "total_payable": 33000,
              "applicant_category": "renewal_valid_and_damaged_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Valid and Damaged (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 28000,
              "base_amount": 28000,
              "emergency_surcharge": 0,
              "total_payable": 28000,
              "applicant_category": "renewal_valid_and_damaged_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Valid and Damaged (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 20500,
              "base_amount": 20500,
              "emergency_surcharge": 0,
              "total_payable": 20500,
              "applicant_category": "renewal_damaged_with_correction_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Damage with Correction (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 40500,
              "base_amount": 40500,
              "emergency_surcharge": 0,
              "total_payable": 40500,
              "applicant_category": "renewal_damaged_with_correction_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Damage with Correction (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 35500,
              "base_amount": 35500,
              "emergency_surcharge": 0,
              "total_payable": 35500,
              "applicant_category": "renewal_damaged_with_correction_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Renewal, Damage with Correction (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 13000,
              "base_amount": 13000,
              "emergency_surcharge": 0,
              "total_payable": 13000,
              "applicant_category": "lost_passport_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Lost Passport, Lost (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 33000,
              "base_amount": 33000,
              "emergency_surcharge": 0,
              "total_payable": 33000,
              "applicant_category": "lost_passport_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Lost Passport, Lost (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 28000,
              "base_amount": 28000,
              "emergency_surcharge": 0,
              "total_payable": 28000,
              "applicant_category": "lost_passport_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Lost Passport, Lost (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 20500,
              "base_amount": 20500,
              "emergency_surcharge": 0,
              "total_payable": 20500,
              "applicant_category": "lost_passport_with_correction_normal",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Lost Passport, Lost with Correction (Normal)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 40500,
              "base_amount": 40500,
              "emergency_surcharge": 0,
              "total_payable": 40500,
              "applicant_category": "lost_passport_with_correction_urgent_2_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Lost Passport, Lost with Correction (Urgent 2 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "ETB",
              "amount": 35500,
              "base_amount": 35500,
              "emergency_surcharge": 0,
              "total_payable": 35500,
              "applicant_category": "lost_passport_with_correction_urgent_5_days",
              "application_channel": "domestic_ics_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No discount stated on the page.",
              "applicable_conditions": "ICS fee table (Council of Ministers Regulation 550/2024), row 'Lost Passport, Lost with Correction (Urgent 5 Days)'. Page does not state passport validity, child rates, or an effective date.",
              "official_source_url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Immigration and Citizenship Service Fees (Regulation 550/2024)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://ics.gov.et/information/streamlined-urgent-passport-renewals/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Streamlined Urgent Passport Renewals (published 26 Feb 2025)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://ics.gov.et/information/for-urgent-passport-applicants/",
            "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
            "page_title": "Announcement for Urgent Passport Applicants",
            "checked_at": "2026-11-29"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://ics.gov.et/information/documents-that-must-be-fulfilled-to-issue-a-new-passport/",
        "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
        "page_title": "Documents that must be fulfilled to issue a new passport",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://ics.gov.et/information/important-notice-for-passport-service-applicants/",
        "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
        "page_title": "Important Notice for Passport Service Applicants",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://ics.gov.et/information/for-regular-and-urgent-passport-service-applicants/",
        "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
        "page_title": "For regular and urgent passport service applicants",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://ics.gov.et/information/for-urgent-passport-applicants/",
        "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
        "page_title": "Announcement for Urgent Passport Applicants",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://ics.gov.et/information/streamlined-urgent-passport-renewals/",
        "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
        "page_title": "Streamlined Urgent Passport Renewals",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://ics.gov.et/information/immigration-and-citizenship-service-fees-revised-by-council-of-ministers-regulation-550-2024/",
        "publisher": "Immigration and Citizenship Service (ICS), Ethiopia",
        "page_title": "ICS Fees (Regulation 550/2024)",
        "checked_at": "2026-11-29"
      }
    ],
    "trusted_domains": [
      "ics.gov.et",
      "immigration.gov.et",
      "ethiopianpassportservices.gov.et"
    ],
    "fee_review_notes": [
      "Domestic fees (ETB) are read from the ICS page on fees revised by Council of Ministers Regulation 550/2024 (published 26 Feb 2025). The page states no effective date and no passport validity period, so effective_date is null and validity_period is 'not_stated_on_official_page'.",
      "The ICS fee table has no 5-year/10-year split and no child passport fee; child/minor rates were not confirmed. The page does not say whether it applies abroad; the overseas record is unverified (no embassy fee page could be read), which is why the pack stays review_pending.",
      "News articles (Shega, Addis Fortune, Capital) were not used. ICS 'how to obtain a new passport' page failed to load, and no age bands, minimum age or minor-passport rules were read, so age_bands is empty.",
      "Amharic pages were read via machine summary; Amharic/English versions differ slightly (birth card vs certified birth certificate, National ID vs Fayda ID); a human reviewer should check the Amharic originals."
    ]
  },
  "CO": {
    "country_code": "CO",
    "country_name": "Colombia",
    "authority_name": "Ministerio de Relaciones Exteriores (Cancilleria de Colombia) / Consulados de Colombia",
    "official_portal_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (Cancilleria passport offices in Bogota and Gobernaciones)",
        "application_channel": "domestic",
        "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos"
      },
      {
        "name": "Consular (Consulados de Colombia abroad)",
        "application_channel": "consular",
        "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicant must apply in person; adults present a valid cedula de ciudadania (or accepted contrasena). Minors attend with a parent or legal representative and present an authentic copy of the birth civil registry.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Ordinary and executive passports are valid 10 years for adults; the FAQ gives no separate validity for minors.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Online application is limited to adults holding an electronic passport issued on or after 17 November 2017.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Book an appointment in the Cancilleria scheduling system (agendacitas.cancilleria.gov.co), choosing document type 'CC' of the applicant or of the minor's accompanying adult. Note: the 2026 New York consulate guide says no appointment is needed there; other consulates not checked.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes"
          },
          {
            "step": "Gather the documents for adult or minor applicants as listed on the requirements page.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos"
          },
          {
            "step": "Attend the office in person (minors with a parent or legal representative). Photograph, fingerprints and signature are captured on site; no photos need to be brought.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos"
          },
          {
            "step": "Pay the fee: in Colombia by consignment (Banco GNB Sudameris or Banco Agrario in listed cities), Visa/Mastercard at the passport office, Servibanca ATMs or PSE; in Bogota when the service officer indicates; abroad electronically (PSE or card) after formalising the application, or by money order at listed US/Canadian consulates. Payment must be made the same day the payment reference is generated.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago"
          },
          {
            "step": "Collect the passport: Bogota 24 to 48 hours; Gobernaciones about 48 hours (may vary); consulates abroad 8 business days after payment (New York guide says 15 business days). The passport must be claimed within 6 months.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes"
          }
        ],
        "documents": [
          {
            "document_name": "Valid original cedula de ciudadania (adult applicants)",
            "requiredness": "required",
            "conditions": "Adults. Original, in a valid format (physical cedula, yellow with holograms or digital physical card). If the cedula cannot be presented the original physical contrasena is needed (see alternatives).",
            "accepted_alternatives": [
              "Contrasena for first-time cedula plus copy of the birth civil registry issued by Notary, Registrador or Consul",
              "Contrasena for duplicate or renewal of cedula plus online validity certificate from the Registraduria"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Colombian statutory ID; contrasena for rectification requests is not accepted",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Birth civil registry (registro civil de nacimiento)",
            "requiredness": "conditional",
            "conditions": "Required for adults only when using a first-time contrasena instead of the cedula, and for late-registered cedula or persons born outside Colombia (authentic copy with reciprocal notes space; the office may also ask for a nationality certificate, parent's cedula or death registry). Required for all minors: authentic copy (fiel copia) issued by Notary, Registrador or Consul, with notes space.",
            "accepted_alternatives": [],
            "original_or_copy": "Authentic copy; authenticated photocopies and Registraduria registration certificates are not accepted for minors",
            "translation_or_legalisation": "Issued by Colombian Notary, Registrador or Consul",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Original tarjeta de identidad or contrasena (minors aged 7 to 17)",
            "requiredness": "conditional",
            "conditions": "Minors aged 7 to 17; abroad the tarjeta de identidad is not mandatory. If a parent was a minor when registering the child, a Registraduria Certificado de Preparacion de Cedula linking the parent's tarjeta de identidad to the current cedula is also required.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Cedula of accompanying parent or legal representative",
            "requiredness": "conditional",
            "conditions": "Minors only: the minor must attend with a parent or legal representative who identifies with a valid-format cedula (yellow with holograms, digital physical cedula, or contrasenas for duplicate, renewal or first time, excluding rectification).",
            "accepted_alternatives": [
              "Special power (poder especial) from both parents before notary or judge, with ID copies, if neither parent attends; abroad granted before the Consulate, apostilled or legalised and officially translated into Spanish",
              "Death registry of a parent, if one has died"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Power of attorney documents must be apostilled/legalised and translated if issued abroad",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Previous passport",
            "requiredness": "conditional",
            "conditions": "Present it if the applicant has one. Cancilleria FAQ: there is no 'renewal' figure in Colombia and the previous passport must be presented. Loss or theft is declared under oath to the issuing office instead.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": true,
          "details": "No photographs required; photo is taken digitally at the office at no cost. Plain hairstyles and no jewellery or accessories recommended."
        },
        "fees": {
          "currency": "COP",
          "fee_records": [
            {
              "currency": "COP",
              "amount": 116600,
              "base_amount": 116600,
              "emergency_surcharge": 0,
              "total_payable": 195600,
              "applicant_category": "ordinary_passport",
              "application_channel": "domestic_bogota",
              "validity_period": "10_years",
              "discount_eligibility": "Ordinary passport, Bogota office.",
              "applicable_conditions": "Ordinary passport at Bogota Cancilleria office. Cost table lists the stamp tax (impuesto de timbre) of COP 79,000 as a separate column; total_payable is the sum of the two listed figures and equals the 'outside Bogota' figure on the same page. Validity of 10 years for ordinary/executive adult passports is stated on the FAQ page, not the cost page. Page shows no effective date.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "COP",
              "amount": 256400,
              "base_amount": 256400,
              "emergency_surcharge": 0,
              "total_payable": 335400,
              "applicant_category": "executive_passport",
              "application_channel": "domestic_bogota",
              "validity_period": "10_years",
              "discount_eligibility": "Executive passport, Bogota office.",
              "applicable_conditions": "Executive passport at Bogota office. Cost table lists the stamp tax (impuesto de timbre) of COP 79,000 as a separate column; total_payable is the sum of the two listed figures and equals the 'outside Bogota' figure on the same page. Validity of 10 years for ordinary/executive adult passports is stated on the FAQ page, not the cost page. Page shows no effective date.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "COP",
              "amount": 201700,
              "base_amount": 201700,
              "emergency_surcharge": 0,
              "total_payable": 201700,
              "applicant_category": "emergency_passport",
              "application_channel": "domestic_bogota",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Emergency passport, Bogota office; stamp tax listed as N.A.",
              "applicable_conditions": "Emergency passport at Bogota office. Page shows no effective date and no validity.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "COP",
              "amount": 195600,
              "base_amount": 195600,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "ordinary_passport",
              "application_channel": "domestic_gobernaciones",
              "validity_period": "10_years",
              "discount_eligibility": "Ordinary passport outside Bogota: COP 195,600 plus departmental taxes.",
              "applicable_conditions": "Page says '(i)' = departmental taxes, to be checked with the corresponding Gobernacion; amount of those taxes not stated, so total payable is unknown.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "COP",
              "amount": 335400,
              "base_amount": 335400,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "executive_passport",
              "application_channel": "domestic_gobernaciones",
              "validity_period": "10_years",
              "discount_eligibility": "Executive passport outside Bogota: COP 335,400 plus departmental taxes.",
              "applicable_conditions": "Departmental taxes not stated; total payable unknown.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "COP",
              "amount": 201700,
              "base_amount": 201700,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "emergency_passport",
              "application_channel": "domestic_gobernaciones",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Emergency passport outside Bogota: COP 201,700 plus departmental taxes.",
              "applicable_conditions": "Departmental taxes not stated; total payable unknown.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "EUR",
              "amount": 63,
              "base_amount": 63,
              "emergency_surcharge": 0,
              "total_payable": 63,
              "applicant_category": "ordinary_passport",
              "application_channel": "consular_europe_and_cuba",
              "validity_period": "10_years",
              "discount_eligibility": "Ordinary passport, consulates in Europe and Cuba.",
              "applicable_conditions": "Cost table 'Costos en el exterior'. Page shows no effective date.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 86,
              "base_amount": 86,
              "emergency_surcharge": 0,
              "total_payable": 86,
              "applicant_category": "ordinary_passport",
              "application_channel": "consular_rest_of_world",
              "validity_period": "10_years",
              "discount_eligibility": "Ordinary passport, consulates outside Europe and Cuba.",
              "applicable_conditions": "Cost table 'Costos en el exterior'; the 2026 New York consulate user guide also states USD 86 for adults and minors. Page shows no effective date.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 126,
              "base_amount": 126,
              "emergency_surcharge": 0,
              "total_payable": 126,
              "applicant_category": "executive_passport",
              "application_channel": "consular_europe_and_cuba",
              "validity_period": "10_years",
              "discount_eligibility": "Executive passport, Europe and Cuba.",
              "applicable_conditions": "Cost table 'Costos en el exterior'.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 175,
              "base_amount": 175,
              "emergency_surcharge": 0,
              "total_payable": 175,
              "applicant_category": "executive_passport",
              "application_channel": "consular_rest_of_world",
              "validity_period": "10_years",
              "discount_eligibility": "Executive passport, rest of the world.",
              "applicable_conditions": "Cost table 'Costos en el exterior'.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 90,
              "base_amount": 90,
              "emergency_surcharge": 0,
              "total_payable": 90,
              "applicant_category": "emergency_passport",
              "application_channel": "consular_europe_and_cuba",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Emergency passport, Europe and Cuba.",
              "applicable_conditions": "Cost table 'Costos en el exterior'.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 129,
              "base_amount": 129,
              "emergency_surcharge": 0,
              "total_payable": 129,
              "applicant_category": "emergency_passport",
              "application_channel": "consular_rest_of_world",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Emergency passport, rest of the world.",
              "applicable_conditions": "Cost table 'Costos en el exterior'.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 29,
              "base_amount": 29,
              "emergency_surcharge": 0,
              "total_payable": 29,
              "applicant_category": "border_passport",
              "application_channel": "consular_border_consulates_only",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Fronterizo passport, only at consulates bordering Colombia.",
              "applicable_conditions": "Cost table 'Costos en el exterior'.",
              "official_source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "domestic_bogota": "24 to 48 hours",
          "domestic_gobernaciones": "48 hours, may vary",
          "consular_overseas": "8 business days after payment (Cancilleria FAQ); 15 business days per New York consulate guide"
        },
        "sources": [
          {
            "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
            "page_title": "Pasaportes - Requisitos",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "eligibility",
              "steps"
            ]
          },
          {
            "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
            "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
            "page_title": "Pasaportes - Costos y medios de pago",
            "checked_at": "2026-11-29",
            "claims": [
              "fee",
              "steps"
            ]
          },
          {
            "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
            "page_title": "Pasaportes - Preguntas frecuentes",
            "checked_at": "2026-11-29",
            "claims": [
              "validity",
              "renewal",
              "photo",
              "processing",
              "steps"
            ]
          },
          {
            "url": "https://nuevayork.consulado.gov.co/sites/default/files/nuevayorkconsuladogovco/Gu%C3%ADa%20del%20usuario%20tr%C3%A1mites%202026%20.pdf",
            "publisher": "Consulado de Colombia en Nueva York",
            "page_title": "Guia del usuario tramites 2026",
            "checked_at": "2026-11-29",
            "claims": [
              "fee",
              "processing"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Cancilleria states there is no 'renewal' figure in Colombia: every new passport is a new issuance and the previous passport must be presented. A new passport is needed when it expires, deteriorates, is lost or identification data change; holders are not obliged to replace it on turning 7 or 18 while valid.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Replacement for errors or manufacturing defects must be requested within one month of delivery.",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Follow the same appointment, in-person attendance and payment process as for a first passport, presenting the previous passport (or declaring loss or theft under oath).",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos"
          }
        ],
        "documents": [
          {
            "document_name": "Previous passport",
            "requiredness": "conditional",
            "conditions": "Present if the applicant has one; loss or theft is declared under oath to the issuing office.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Valid original cedula de ciudadania (adults) or minor's documents as for first passport",
            "requiredness": "required",
            "conditions": "Same identity documents as first passport (see first_passport documents).",
            "accepted_alternatives": [
              "Accepted contrasenas as listed on the requirements page"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
            "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
            "page_title": "Pasaportes - Requisitos",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "eligibility",
              "steps"
            ]
          },
          {
            "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
            "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
            "page_title": "Pasaportes - Preguntas frecuentes",
            "checked_at": "2026-11-29",
            "claims": [
              "validity",
              "renewal",
              "photo",
              "processing",
              "steps"
            ]
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/requisitos",
        "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
        "page_title": "Pasaportes - Requisitos",
        "checked_at": "2026-11-29",
        "claims": [
          "documents",
          "eligibility",
          "steps"
        ]
      },
      {
        "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/costos-y-medios-de-pago",
        "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
        "page_title": "Pasaportes - Costos y medios de pago",
        "checked_at": "2026-11-29",
        "claims": [
          "fee",
          "steps"
        ]
      },
      {
        "url": "https://cancilleria.gov.co/atencion-y-servicio-al-ciudadano/tramites-y-servicios/pasaportes/preguntas-frecuentes",
        "publisher": "Ministerio de Relaciones Exteriores (Cancilleria), Colombia",
        "page_title": "Pasaportes - Preguntas frecuentes",
        "checked_at": "2026-11-29",
        "claims": [
          "validity",
          "renewal",
          "photo",
          "processing",
          "steps"
        ]
      },
      {
        "url": "https://nuevayork.consulado.gov.co/sites/default/files/nuevayorkconsuladogovco/Gu%C3%ADa%20del%20usuario%20tr%C3%A1mites%202026%20.pdf",
        "publisher": "Consulado de Colombia en Nueva York",
        "page_title": "Guia del usuario tramites 2026",
        "checked_at": "2026-11-29",
        "claims": [
          "fee",
          "processing"
        ]
      }
    ],
    "trusted_domains": [
      "cancilleria.gov.co",
      "consulado.gov.co",
      "gov.co"
    ],
    "fee_review_notes": [
      "Fees are read from the Cancilleria 'Costos y medios de pago' page (opened 2026-11-29). The page shows no effective date or update date, so effective_date is null. It refers to a 'Costos de Pasaportes en Gobernaciones 2025' table that was not opened.",
      "Bogota total_payable (116,600 + 79,000 stamp tax = 195,600 ordinary; 256,400 + 79,000 = 335,400 executive) is the sum of two listed figures and matches the 'outside Bogota' column. Emergency has no stamp tax (N.A.).",
      "Outside Bogota records are 'unverified': the page says departmental taxes apply on top but does not give them, so the total payable is unknown. This is why the pack is review_pending.",
      "Validity of 10 years (ordinary/executive, adults) is from the FAQ page, not the cost page. Emergency and fronterizo validity not stated. The pages cite Resolucion 10927 of 4 August 2026; its text was not opened, so later fee changes cannot be excluded.",
      "The Cancilleria site was reachable through the fetch tool for requisitos, costos and FAQ pages; the base /tramites_servicios/pasaportes page and the Gobernaciones fee table were not read. Only the New York consulate guide was read among consulates; delivery time and appointment rule differ there (15 business days, no appointment).",
      "Passport-exempt (SISBEN) and 'pasaporte exento' categories were read but not modelled as fee records."
    ]
  },
  "PL": {
    "country_code": "PL",
    "country_name": "Poland",
    "authority_name": "Ministry of Interior and Administration (MSWiA) via voivodeship office passport offices (domestic) / Polish consulates (abroad)",
    "official_portal_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (passport offices of the voivodeship offices, any office in Poland)",
        "application_channel": "domestic",
        "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
      },
      {
        "name": "Abroad (Polish consulates)",
        "application_channel": "consular",
        "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
      }
    ],
    "age_bands": [
      {
        "label": "Child (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Application must be submitted in person (no online option for adults); fingerprints are taken at submission. A legal guardian or curator applies for a person without full legal capacity.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "For a child, the mother, father, legal guardian or curator applies; the other parent's consent is required (signed at the office, via the 'Wyraz zgode na paszport' service, or notarised). If parents disagree a family court ruling is needed.",
            "source_url": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Validity: 5 years for children under 12; 10 years for people aged 12 and over.",
            "source_url": "https://www.gov.pl/web/gov/paszport-informacje-o-dokumencie",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Prepare documents (photo, proof of payment, current passport or valid ID card, proof of any discount).",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          },
          {
            "step": "Pay the fee (no single account; check the passport office website) and keep proof of payment.",
            "source_url": "https://www.gov.pl/web/gov/paszport-informacje-o-dokumencie"
          },
          {
            "step": "Submit the application in person at a passport office in Poland or at a Polish consulate abroad; fingerprints are taken.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          },
          {
            "step": "Collect the passport in person (about 1 month in Poland; estimated date given at submission) with valid ID and any previous passport, which is cancelled.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          },
          {
            "step": "Urgent need: a temporary passport (valid up to 365 days) is issued faster.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          },
          {
            "step": "Child: other parent gives consent; child need not attend in Poland but must attend submission at a consulate abroad.",
            "source_url": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka"
          }
        ],
        "documents": [
          {
            "document_name": "Current colour photograph (35 x 45 mm), taken no earlier than 6 months before submission",
            "requiredness": "required",
            "conditions": "White evenly lit background, natural expression, closed mouth; see photo page for glasses/head covering rules.",
            "accepted_alternatives": [],
            "original_or_copy": "Original printed photo (in-person)",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/gov/zdjecie-do-dowodu-lub-paszportu",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of fee payment",
            "requiredness": "required",
            "conditions": "Fee is non-refundable after submission.",
            "accepted_alternatives": [],
            "original_or_copy": "Proof of payment",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Current passport or, if none, valid national ID card",
            "requiredness": "required",
            "conditions": "Passport if held; otherwise valid ID card.",
            "accepted_alternatives": [
              "Valid national ID card (if no passport)"
            ],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of discount or exemption (e.g. valid student ID, Large Family Card)",
            "requiredness": "conditional",
            "conditions": "Only if claiming a reduced fee.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Polish marriage certificate extract",
            "requiredness": "conditional",
            "conditions": "Only if surname changed after a marriage abroad.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Foreign certificates must be transcribed into the Polish civil registry",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Other parent's consent (or parental-authority document / court ruling)",
            "requiredness": "conditional",
            "conditions": "Child applications only; signed at the office, via online consent service, or notarised.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Polish civil status record or proof of Polish citizenship",
            "requiredness": "conditional",
            "conditions": "Only if the official doubts identity/citizenship or data conflict.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Foreign birth/marriage certificates must be transcribed into the Polish registry",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "One current colour photo, 35 x 45 mm, taken no more than 6 months before submission, white evenly lit background, natural expression with closed mouth; prescription glasses allowed if eyes clearly visible and no glare; religious head covering allowed if face oval and ear line visible (certificate needed). Online child application: electronic image at least 768 x 1004 px, up to 2.5 MB."
        },
        "fees": {
          "currency": "PLN",
          "fee_records": [
            {
              "currency": "PLN",
              "amount": 140,
              "base_amount": 140,
              "emergency_surcharge": 0,
              "total_payable": 140,
              "applicant_category": "adult_18plus_standard",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "None (standard fee). Only one discount applies per application.",
              "applicable_conditions": "Fee for adult passport applied for in Poland; non-refundable after submission. Page 'Last updated 12.02.2025'; no effective date stated.",
              "official_source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "PLN",
              "amount": 70,
              "base_amount": 70,
              "emergency_surcharge": 0,
              "total_payable": 70,
              "applicant_category": "adult_18plus_50pct_discount",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "50% discount groups, e.g. students aged 18-26, pensioners, disability pensioners, people with disabilities, certain veterans, Large Family Card holders (parents).",
              "applicable_conditions": "Proof of entitlement (e.g. valid student ID, Large Family Card) must be submitted; full list on source page. Only one discount applies.",
              "official_source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "PLN",
              "amount": 35,
              "base_amount": 35,
              "emergency_surcharge": 0,
              "total_payable": 35,
              "applicant_category": "large_family_card_student_up_to_25_75pct_discount",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "75% discount for Large Family Card members who are students/pupils up to age 25.",
              "applicable_conditions": "Valid Large Family Card required. Only one discount applies.",
              "official_source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "PLN",
              "amount": 0,
              "base_amount": 0,
              "emergency_surcharge": 0,
              "total_payable": 0,
              "applicant_category": "adult_70plus_free",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "Free if aged 70 or older on submission date (other free cases: defective passport, data discrepancies, certain care-home medical travel, soldiers posted abroad, court ruling).",
              "applicable_conditions": "See source page for full list of free cases.",
              "official_source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "PLN",
              "amount": 30,
              "base_amount": 30,
              "emergency_surcharge": 0,
              "total_payable": 30,
              "applicant_category": "child_under_18_standard",
              "application_channel": "domestic",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Large Family Card: 15 PLN per the page (variant amounts ambiguous).",
              "applicable_conditions": "The child passport page lists '30 zl' (5-year) and a '70 zl / 10-year' variant without clearly stating which age group each covers; not confirmed per age band. Informational page says under-12 = 5 years, 12+ = 10 years.",
              "official_source_url": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "PLN",
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": 0,
              "total_payable": null,
              "applicant_category": "adult_and_child_consular_abroad",
              "application_channel": "consular",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Not stated.",
              "applicable_conditions": "Abroad the fee is set by each consulate (consular fee regulation); the gov.pl page gives no amount.",
              "official_source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "domestic_normal": "About 1 month from submission; estimated date given at submission.",
          "domestic_urgent": "No express service stated; a temporary passport (valid up to 365 days) is a faster alternative.",
          "consular_overseas": "Child passport abroad about 6-8 weeks; adult abroad: consulate gives estimated date at submission."
        },
        "sources": [
          {
            "url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
            "page_title": "Uzyskaj paszport - usluga dla osoby doroslej (last updated 12.02.2025)",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "steps",
              "documents",
              "fees",
              "processing_times"
            ]
          },
          {
            "url": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka",
            "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
            "page_title": "Uzyskaj paszport dla dziecka (last updated 31.12.2025)",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "documents",
              "fees"
            ]
          },
          {
            "url": "https://www.gov.pl/web/gov/paszport-informacje-o-dokumencie",
            "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
            "page_title": "Paszport - informacje o dokumencie",
            "checked_at": "2026-11-29",
            "claims": [
              "validity",
              "fees"
            ]
          },
          {
            "url": "https://www.gov.pl/gov/zdjecie-do-dowodu-lub-paszportu",
            "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
            "page_title": "Zdjecie do dowodu lub paszportu (updated 4 Oct 2024)",
            "checked_at": "2026-11-29",
            "claims": [
              "photo"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "No separate renewal procedure is described: a new passport is applied for through the same adult/child service, presenting the current passport.",
            "source_url": "https://www.gov.pl/web/gov/paszport-informacje-o-dokumencie",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Previous passport is cancelled when the new one is collected; visas in the old passport stay valid.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Apply for a new passport via the adult or child passport service (same steps as a first passport) presenting the current passport.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          },
          {
            "step": "At collection bring the previous passport, which will be cancelled.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          },
          {
            "step": "Free reissue if the passport has a technical defect or data discrepancies; otherwise standard fee applies.",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej"
          }
        ],
        "documents": [
          {
            "document_name": "Current passport",
            "requiredness": "required",
            "conditions": "Presented at application and collection; cancelled when the new passport is issued.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Current colour photograph (35 x 45 mm)",
            "requiredness": "required",
            "conditions": "Taken no more than 6 months before submission.",
            "accepted_alternatives": [],
            "original_or_copy": "Original printed photo",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/gov/zdjecie-do-dowodu-lub-paszportu",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of fee payment",
            "requiredness": "required",
            "conditions": "Non-refundable after submission.",
            "accepted_alternatives": [],
            "original_or_copy": "Proof of payment",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
            "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
            "page_title": "Uzyskaj paszport - usluga dla osoby doroslej",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://www.gov.pl/web/gov/paszport-informacje-o-dokumencie",
            "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
            "page_title": "Paszport - informacje o dokumencie",
            "checked_at": "2026-11-29"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.gov.pl/web/gov/uzyskaj-paszport-usluga-dla-osoby-doroslej",
        "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
        "page_title": "Passport for an adult (gov.pl)",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.gov.pl/gov/uzyskaj-paszport-dla-dziecka",
        "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
        "page_title": "Passport for a child (gov.pl)",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.gov.pl/web/gov/paszport-informacje-o-dokumencie",
        "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
        "page_title": "Passport - document information (gov.pl)",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.gov.pl/gov/zdjecie-do-dowodu-lub-paszportu",
        "publisher": "Ministry of Interior and Administration (MSWiA), Poland",
        "page_title": "ID/passport photo (gov.pl)",
        "checked_at": "2026-11-29"
      }
    ],
    "trusted_domains": [
      "gov.pl"
    ],
    "fee_review_notes": [
      "Adult fees (140 PLN standard, 70 PLN 50% discount, 35 PLN 75% discount, free for 70+) are read from the gov.pl adult passport page (last updated 12.02.2025). No effective date is stated, so effective_date is null.",
      "Child fee: the gov.pl child page lists 30 PLN (5-year) and a 70 PLN / 10-year variant without stating which age group each covers (Large Family Card: 15 / 35 PLN). Recorded as unverified; confirm per age band.",
      "Overseas fees are set by each consulate and are not stated on gov.pl; recorded as unverified placeholder. Pack is review_pending for these reasons.",
      "Not read: Polish regulation on passport fees (Dz. U. 2022 item 1499), consulate-specific pages, temporary passport fee."
    ]
  },
  "NL": {
    "country_code": "NL",
    "country_name": "Netherlands",
    "authority_name": "Municipal civil affairs offices (domestic) / designated Dutch embassies and consulates-general and border municipalities (abroad); policy: Government of the Netherlands",
    "official_portal_url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (municipality of registration)",
        "application_channel": "domestic",
        "source_url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen"
      },
      {
        "name": "Abroad (designated embassies/consulates-general and border municipalities)",
        "application_channel": "consular",
        "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Applicant must have Dutch nationality (non-Dutch residents may apply for a foreigner's or refugee passport under conditions).",
            "source_url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Must apply in person; children must attend too. Municipalities can send staff to people unable to come due to disability.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Children under 12 need consent of (both) parents for passport and ID card; under 18 consent of (both) parents for a passport, depending on who holds parental authority.",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Validity: 5 years under 18; 10 years aged 18 or older. Documents cannot be extended.",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Ask your municipality whether you need an appointment.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen"
          },
          {
            "step": "Gather a colour passport photo and all travel documents you currently hold.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen"
          },
          {
            "step": "Apply in person at the municipality (children attend too); abroad at a designated embassy/consulate or border municipality.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen"
          },
          {
            "step": "Collect the document (normally about 5 working days, up to 4 weeks, extendable by 4 more if checks needed); collect within 3 months or it is destroyed.",
            "source_url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen"
          },
          {
            "step": "Minors: consent from parent(s) with authority, in person with ID or by signed form with ID copy; ask your municipality for the form.",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig"
          }
        ],
        "documents": [
          {
            "document_name": "Colour passport photo meeting official requirements",
            "requiredness": "required",
            "conditions": "35 x 45 mm, taken within last 6 months, plain light grey/light blue/white background; see requirements page.",
            "accepted_alternatives": [],
            "original_or_copy": "Printed glossy photo, 400 dpi or higher",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/eisen-pasfoto-paspoort-id-kaart",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "All travel documents currently held",
            "requiredness": "conditional",
            "conditions": "Only if you hold any (passport and/or ID card); bring all of them.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Parental consent form with copy of consenting parent's ID, or parent present with own ID",
            "requiredness": "conditional",
            "conditions": "Children: under 12 for passport/ID card, under 18 for passport; if a non-parent guardian holds authority, their consent instead.",
            "accepted_alternatives": [],
            "original_or_copy": "Signed form plus ID copy, or in person",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Personal checklist from nederlandwereldwijd.nl",
            "requiredness": "conditional",
            "conditions": "Only for applicants abroad or in the Caribbean Netherlands; lists the specific papers needed.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "Applicant supplies a printed colour photo 35 x 45 mm, face width 16-20 mm, chin-to-crown 26-30 mm (19-30 mm up to age 10), taken within 6 months, glossy 400 dpi, plain light grey/light blue/white background, neutral expression, mouth closed, head uncovered except for religious/philosophical or medical reasons. Children under 6 exempt from posture/expression rules."
        },
        "fees": {
          "currency": "EUR",
          "fee_records": [
            {
              "currency": "EUR",
              "amount": 88.65,
              "base_amount": 88.65,
              "emergency_surcharge": 0,
              "total_payable": 88.65,
              "applicant_category": "adult_18plus",
              "application_channel": "domestic",
              "validity_period": "10_years",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Maximum rate for 2026; the municipality sets the exact fee and may charge less. Expedited processing or delivery may cost extra and varies by municipality. Passport only (ID card not modelled).",
              "official_source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 67.05,
              "base_amount": 67.05,
              "emergency_surcharge": 0,
              "total_payable": 67.05,
              "applicant_category": "minor_under_18",
              "application_channel": "domestic",
              "validity_period": "5_years",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Maximum rate for 2026; the municipality sets the exact fee and may charge less. Expedited processing or delivery may cost extra and varies by municipality. Passport only (ID card not modelled).",
              "official_source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 169.15,
              "base_amount": 169.15,
              "emergency_surcharge": 0,
              "total_payable": 169.15,
              "applicant_category": "adult_18plus",
              "application_channel": "consular",
              "validity_period": "10_years",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Basic tariff at Dutch embassies/consulates-general abroad, 2026; a surcharge may apply on top (amount not stated). Not refunded.",
              "official_source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/tarieven-paspoort-en-id-kaart-buitenland",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 147.4,
              "base_amount": 147.4,
              "emergency_surcharge": 0,
              "total_payable": 147.4,
              "applicant_category": "minor_under_18",
              "application_channel": "consular",
              "validity_period": "5_years",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Basic tariff at Dutch embassies/consulates-general abroad, 2026; a surcharge may apply on top (amount not stated). Not refunded.",
              "official_source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/tarieven-paspoort-en-id-kaart-buitenland",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 133.65,
              "base_amount": 133.65,
              "emergency_surcharge": 0,
              "total_payable": 133.65,
              "applicant_category": "adult_18plus_nonresident_border_municipality",
              "application_channel": "border_municipality",
              "validity_period": "10_years",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Maximum tariff at designated border municipalities for Dutch nationals abroad/without fixed residence, 2026.",
              "official_source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/tarieven-paspoort-en-id-kaart-buitenland",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "EUR",
              "amount": 112.1,
              "base_amount": 112.1,
              "emergency_surcharge": 0,
              "total_payable": 112.1,
              "applicant_category": "minor_under_18_nonresident_border_municipality",
              "application_channel": "border_municipality",
              "validity_period": "5_years",
              "discount_eligibility": "None stated.",
              "applicable_conditions": "Maximum tariff at designated border municipalities, 2026.",
              "official_source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/tarieven-paspoort-en-id-kaart-buitenland",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            }
          ]
        },
        "processing_times": {
          "domestic_normal": "About 5 working days; up to 4 weeks, extendable by another 4 weeks if identity or nationality checks are needed.",
          "domestic_urgent": "Some municipalities offer an expedited procedure for an extra fee; speed and price not stated.",
          "consular_overseas": "May take longer than in the Netherlands; no figure stated."
        },
        "sources": [
          {
            "url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Paspoort aanvragen of verlengen (last modified 3 Sept 2026)",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "steps",
              "documents",
              "processing_times"
            ]
          },
          {
            "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Wat zijn de kosten van paspoorten en identiteitskaarten",
            "checked_at": "2026-11-29",
            "claims": [
              "fees",
              "validity"
            ]
          },
          {
            "url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/tarieven-paspoort-en-id-kaart-buitenland",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Tarieven paspoort en ID-kaart buitenland",
            "checked_at": "2026-11-29",
            "claims": [
              "fees"
            ]
          },
          {
            "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/eisen-pasfoto-paspoort-id-kaart",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Eisen pasfoto paspoort en ID-kaart (last modified 6 Nov 2026)",
            "checked_at": "2026-11-29",
            "claims": [
              "photo"
            ]
          },
          {
            "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Heeft mijn kind een eigen paspoort of identiteitskaart nodig",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "documents"
            ]
          },
          {
            "url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Waar en hoe kan ik een paspoort of identiteitskaart aanvragen",
            "checked_at": "2026-11-29",
            "claims": [
              "steps",
              "documents"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Documents cannot be renewed or extended: a new document must be applied for and paid in full.",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Lost or stolen: report to the municipality (or post abroad), obtain a declaration of loss, then apply for a replacement.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Apply for a new passport in person following the same steps as for a first passport, bringing all travel documents you hold.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen"
          },
          {
            "step": "If the document is lost or stolen, report it and make a declaration of loss (verklaring van vermissing) first.",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen"
          }
        ],
        "documents": [
          {
            "document_name": "All travel documents currently held (passport and/or ID card)",
            "requiredness": "required",
            "conditions": "Bring all you hold; page does not state what happens to the old document.",
            "accepted_alternatives": [],
            "original_or_copy": "Original",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Colour passport photo meeting official requirements",
            "requiredness": "required",
            "conditions": "Taken within the last 6 months.",
            "accepted_alternatives": [],
            "original_or_copy": "Printed glossy photo",
            "translation_or_legalisation": "Not applicable",
            "source_url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/eisen-pasfoto-paspoort-id-kaart",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Declaration of loss (verklaring van vermissing)",
            "requiredness": "conditional",
            "conditions": "Only if the previous document was lost or stolen.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated",
            "translation_or_legalisation": "Not stated",
            "source_url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Waar en hoe kan ik een paspoort of identiteitskaart aanvragen",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
            "publisher": "Rijksoverheid (Government of the Netherlands)",
            "page_title": "Wat zijn de kosten van paspoorten en identiteitskaarten",
            "checked_at": "2026-11-29"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.rijksoverheid.nl/wetten-en-regelingen/productbeschrijvingen/paspoort-aanvragen-of-verlengen",
        "publisher": "Rijksoverheid (Government of the Netherlands)",
        "page_title": "Apply for or renew a passport",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/wat-zijn-de-kosten-van-paspoorten-en-identiteitskaarten",
        "publisher": "Rijksoverheid (Government of the Netherlands)",
        "page_title": "Costs of passports and ID cards",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/tarieven-paspoort-en-id-kaart-buitenland",
        "publisher": "Rijksoverheid (Government of the Netherlands)",
        "page_title": "Fees abroad",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/eisen-pasfoto-paspoort-id-kaart",
        "publisher": "Rijksoverheid (Government of the Netherlands)",
        "page_title": "Photo requirements",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.rijksoverheid.nl/onderwerpen/paspoort-en-identiteitskaart/vraag-en-antwoord/heeft-mijn-kind-een-eigen-paspoort-of-identiteitskaart-nodig",
        "publisher": "Rijksoverheid (Government of the Netherlands)",
        "page_title": "Children's passports",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.rijksoverheid.nl/vraag-en-antwoord/paspoort-en-identiteitskaart/waar-en-hoe-kan-ik-een-paspoort-of-identiteitskaart-aanvragen",
        "publisher": "Rijksoverheid (Government of the Netherlands)",
        "page_title": "Where and how to apply",
        "checked_at": "2026-11-29"
      }
    ],
    "trusted_domains": [
      "rijksoverheid.nl",
      "nederlandwereldwijd.nl"
    ],
    "fee_review_notes": [
      "Domestic fees (88.65 / 67.05 EUR) are 2026 maximum rates read on rijksoverheid.nl; municipalities set the actual amount and may charge less, so the figure is a ceiling. No effective date is stated beyond the year 2026, so effective_date is null.",
      "Abroad fees (embassy 169.15 / 147.40 EUR basic tariff; border municipality maximum 133.65 / 112.10 EUR) are from the 2026 rijksoverheid page; a surcharge may apply at embassies and its amount is not stated. Caribbean fees (USD) not modelled.",
      "ID card fees and expedited/delivery surcharges are not modelled. nederlandwereldwijd.nl and individual municipality pages were not opened.",
      "Pack kept review_pending because ceilings and surcharges are not exact payable amounts and no explicit adult document checklist (e.g. ID or birth certificate) is given on the official pages read."
    ]
  },
  "UG": {
    "country_code": "UG",
    "country_name": "Uganda",
    "authority_name": "Directorate of Citizenship and Immigration Control (DCIC), Ministry of Internal Affairs (domestic) / Uganda Embassies and High Commissions (overseas)",
    "official_portal_url": "https://www.immigration.go.ug/passports/ordinary-passport",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (DCIC Passport Portal, bank payment and passport centres)",
        "application_channel": "domestic",
        "source_url": "https://www.immigration.go.ug/passports/ordinary-passport"
      },
      {
        "name": "Overseas (Uganda Embassies and High Commissions)",
        "application_channel": "consular",
        "source_url": "https://brussels.mofa.go.ug/visa/passport-renewal"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://brussels.mofa.go.ug/visa/passport-renewal"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://brussels.mofa.go.ug/visa/passport-renewal"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passport is a travel document issued to Ugandan citizens for travel abroad. Apply online through the DCIC Passport Portal.",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Overseas applicants submit the online application and send or deliver the documents to the Embassy; one embassy page lists separate document sets for ordinary applicants and minors under 18.",
            "source_url": "https://brussels.mofa.go.ug/visa/passport-renewal",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Go to the passport portal, accept the disclaimer terms and answer the security questions.",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport"
          },
          {
            "step": "Complete the online application form.",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport"
          },
          {
            "step": "Print the Passport Application Payment Advice Form and pay for the chosen passport type via the chosen bank.",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport"
          },
          {
            "step": "Book an appointment through the link on the portal home page and print the Appointment Form.",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport"
          },
          {
            "step": "Go to the selected passport centre with the appointment form and required documents for enrolment (biometrics are captured in person).",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport"
          },
          {
            "step": "Overseas: complete the portal steps, then send or deliver the documents to the Embassy; at Pretoria (2022 page) applicants appear in person for biometrics and wait for an SMS before collection.",
            "source_url": "https://brussels.mofa.go.ug/visa/passport-renewal"
          }
        ],
        "documents": [
          {
            "document_name": "National ID or National Identification Number (adult applicants)",
            "requiredness": "required",
            "conditions": "Listed for adult ordinary passport applicants.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Recommendation letter and recommender's National ID",
            "requiredness": "required",
            "conditions": "Listed for adult ordinary passport applicants; renewal page says the recommender must be a Ugandan who knows the applicant's citizenship and provides a copy of their National ID.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Documents supporting your profession",
            "requiredness": "conditional",
            "conditions": "'if applicable' (e.g. academic transcript or certificate where a profession is declared).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Appointment Form (printed from the portal)",
            "requiredness": "required",
            "conditions": "Taken to the passport centre for enrolment.",
            "accepted_alternatives": [],
            "original_or_copy": "Printed form",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Birth certificate (minor applicants)",
            "requiredness": "required",
            "conditions": "Minors only.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Parents' National IDs and parents' passports (minor applicants)",
            "requiredness": "required",
            "conditions": "Minors only; listed as 'Parents NID' and 'Parents Passports'.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Letter of consent from parents (minor applicants)",
            "requiredness": "required",
            "conditions": "Minors only.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Adoption order from High Court of Uganda",
            "requiredness": "conditional",
            "conditions": "Only if the child is adopted.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": null,
          "details": "No photo requirements stated on the official pages read; enrolment (biometrics) is done in person at the passport centre or embassy."
        },
        "fees": {
          "currency": "UGX",
          "fee_records": [
            {
              "currency": "UGX",
              "amount": 250000,
              "base_amount": 250000,
              "emergency_surcharge": 0,
              "total_payable": 250000,
              "applicant_category": "adult_ordinary_passport",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Standard ordinary passport fee.",
              "applicable_conditions": "Official page states 'Ordinary Passports cost 250,000 UGX'. Bank charges are additional per the renewal page. Page does not distinguish first-time from renewal and gives no separate minor fee.",
              "official_source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "UGX",
              "amount": 400000,
              "base_amount": 250000,
              "emergency_surcharge": 150000,
              "total_payable": 400000,
              "applicant_category": "adult_ordinary_passport",
              "application_channel": "domestic_express",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Express processing.",
              "applicable_conditions": "Express Processing Fee is an extra 150,000 UGX paid separately in a bank; bank charges not included (renewal page).",
              "official_source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "UGX",
              "amount": 250000,
              "base_amount": 250000,
              "emergency_surcharge": 0,
              "total_payable": 250000,
              "applicant_category": "adult_renewal_replacement",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Renewal/replacement and change of particulars.",
              "applicable_conditions": "Renewal page: 'The fee is UGX 250,000, Bank Charges exclusive'; express adds UGX 150,000.",
              "official_source_url": "https://immigration.go.ug/passports/renewal-replacement",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": null,
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "minor_under_18",
              "application_channel": "domestic_normal",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "No separate minor fee found.",
              "applicable_conditions": "No minor-specific fee is stated on the pages read.",
              "official_source_url": "https://www.immigration.go.ug/passports/ordinary-passport",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "domestic": "Not stated on official pages read.",
          "consular_overseas": "Not stated on official pages read."
        },
        "sources": [
          {
            "url": "https://www.immigration.go.ug/passports/ordinary-passport",
            "publisher": "Immigration Service Department / DCIC, Uganda",
            "page_title": "Ordinary Passport",
            "checked_at": "2026-11-29",
            "claims": [
              "fees",
              "documents",
              "eligibility",
              "steps"
            ]
          },
          {
            "url": "https://geneva.mofa.go.ug/basic-page/passports",
            "publisher": "Uganda Mission in Geneva",
            "page_title": "Passports",
            "checked_at": "2026-11-29",
            "claims": [
              "fees",
              "documents",
              "steps"
            ]
          },
          {
            "url": "https://brussels.mofa.go.ug/visa/passport-renewal",
            "publisher": "Uganda Embassy in Brussels",
            "page_title": "Passport Renewal",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "steps",
              "fees",
              "age"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Renewal/replacement and change of names or particulars are handled through the same passport portal process.",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Change of names: present a written explanation addressed to the Passport Control Officer and a copy of the National ID showing the name.",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Go to passports.go.ug, accept the disclaimer and answer the security questions; complete the application form.",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement"
          },
          {
            "step": "Print the Payment Advice Form and pay for the chosen passport type, method and bank.",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement"
          },
          {
            "step": "Book an appointment via the portal and print the Appointment Form.",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement"
          },
          {
            "step": "Report to the selected passport centre with the appointment form and required documents for enrolment.",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement"
          }
        ],
        "documents": [
          {
            "document_name": "Appointment Form",
            "requiredness": "required",
            "conditions": "Printed from the portal.",
            "accepted_alternatives": [],
            "original_or_copy": "Printed form",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "National Identity Card",
            "requiredness": "required",
            "conditions": "Renewal.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Old passport",
            "requiredness": "required",
            "conditions": "Renewal.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Recommendation letter from a Ugandan who knows your citizenship, with a copy of the recommender's National ID",
            "requiredness": "required",
            "conditions": "Renewal.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Academic transcript or certificate (photocopy)",
            "requiredness": "conditional",
            "conditions": "If you have a profession or are changing it.",
            "accepted_alternatives": [],
            "original_or_copy": "Photocopy",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://immigration.go.ug/passports/renewal-replacement",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Legal proof of change (e.g. name change from marriage)",
            "requiredness": "conditional",
            "conditions": "Only for change of names or particulars.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://geneva.mofa.go.ug/basic-page/passports",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Passport copy of pages 45 and 47",
            "requiredness": "conditional",
            "conditions": "Listed on the Brussels embassy renewal page for overseas ordinary applicants; local residence identification of the host country also listed there.",
            "accepted_alternatives": [],
            "original_or_copy": "Copy",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://brussels.mofa.go.ug/visa/passport-renewal",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://immigration.go.ug/passports/renewal-replacement",
            "publisher": "Immigration Service Department / DCIC, Uganda",
            "page_title": "Renewal/Replacement of Passport",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "steps",
              "fees",
              "eligibility"
            ]
          },
          {
            "url": "https://brussels.mofa.go.ug/visa/passport-renewal",
            "publisher": "Uganda Embassy in Brussels",
            "page_title": "Passport Renewal",
            "checked_at": "2026-11-29",
            "claims": [
              "documents"
            ]
          },
          {
            "url": "https://geneva.mofa.go.ug/basic-page/passports",
            "publisher": "Uganda Mission in Geneva",
            "page_title": "Passports",
            "checked_at": "2026-11-29",
            "claims": [
              "documents"
            ]
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.immigration.go.ug/passports/ordinary-passport",
        "publisher": "Immigration Service Department / DCIC, Uganda",
        "page_title": "Ordinary Passport",
        "checked_at": "2026-11-29",
        "claims": [
          "fees",
          "documents",
          "steps"
        ]
      },
      {
        "url": "https://immigration.go.ug/passports/renewal-replacement",
        "publisher": "Immigration Service Department / DCIC, Uganda",
        "page_title": "Renewal/Replacement of Passport",
        "checked_at": "2026-11-29",
        "claims": [
          "fees",
          "documents",
          "steps"
        ]
      },
      {
        "url": "https://brussels.mofa.go.ug/visa/passport-renewal",
        "publisher": "Uganda Embassy in Brussels",
        "page_title": "Passport Renewal",
        "checked_at": "2026-11-29",
        "claims": [
          "documents",
          "age"
        ]
      },
      {
        "url": "https://geneva.mofa.go.ug/basic-page/passports",
        "publisher": "Uganda Mission in Geneva",
        "page_title": "Passports",
        "checked_at": "2026-11-29",
        "claims": [
          "documents",
          "fees"
        ]
      },
      {
        "url": "https://www.immigration.go.ug/node/216",
        "publisher": "Immigration Service Department / DCIC, Uganda",
        "page_title": "Pretoria passport centre notice (30 June 2022)",
        "checked_at": "2026-11-29",
        "claims": [
          "fees",
          "steps"
        ]
      }
    ],
    "trusted_domains": [
      "immigration.go.ug",
      "mofa.go.ug",
      "passports.go.ug"
    ],
    "notes": [
      "Uganda's pages do not distinguish first-time from renewal applicants for adults; the ordinary-passport document list is used for first_passport.",
      "The 'Pretoria' page (node/216, dated 30 June 2022) lists ordinary UGX 250,000, courier UGX 10,000 and a UGX 100,000 fine for lost or damaged passports; it is dated and consular-specific, so these are not modelled as fee records."
    ],
    "fee_review_notes": [
      "Ordinary (UGX 250,000), express surcharge (UGX 150,000) and renewal fees are read from immigration.go.ug pages with no effective date and no stated passport validity, so effective_date is null and validity_period is 'not_stated_on_official_page'.",
      "No minor-specific fee, passport validity period, processing time or photo rule is stated on the pages read; the minor fee record is unverified. Bank charges are extra and unquantified. Overseas missions may charge differently (Brussels page: courier 'UGX 10,000x', unclear). The lost/damaged fine (UGX 100,000) comes only from a 2022 page and is unconfirmed.",
      "The immigration.go.ug and passports.go.ug portal pages were not directly readable beyond the pages cited; pack stays review_pending."
    ]
  },
  "TZ": {
    "country_code": "TZ",
    "country_name": "Tanzania",
    "authority_name": "Tanzania Immigration Services Department, Ministry of Home Affairs (domestic) / Tanzania Embassies and High Commissions (overseas intake)",
    "official_portal_url": "https://eservices.immigration.go.tz/online/web/pass/apply",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (Immigration Headquarters and regional or district Immigration Offices)",
        "application_channel": "domestic",
        "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application"
      },
      {
        "name": "Overseas (Tanzania Embassies and High Commissions; passports issued by Immigration Department, Dar es Salaam)",
        "application_channel": "consular",
        "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 16)",
        "min_age": 0,
        "max_age": 15,
        "age_basis_source": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application"
      },
      {
        "label": "Adult (16 and over)",
        "min_age": 16,
        "max_age": null,
        "age_basis_source": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Passports are not issued at Tanzanian missions but by the Immigration Department, Dar es Salaam; applications are lodged at Immigration Headquarters (Zanzibar) or at any regional or district Immigration Office where the applicant lives.",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Overseas applicants must appear in person at the Tanzania Embassy for fingerprints (Washington page).",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Applicants under 16 need written consent from a parent or legal guardian.",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Complete the online passport application at eservices.immigration.go.tz (link on the Washington embassy page).",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports"
          },
          {
            "step": "Pay the fee online while completing the application (Washington page: USD 90).",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports"
          },
          {
            "step": "Appear in person at the Embassy for fingerprints; the passport is issued by Immigration in Dar es Salaam and then couriered or collected.",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports"
          },
          {
            "step": "Delhi (2019 page, applicants in India and neighbouring countries): email form and attachments to the High Commission, pay via control number at epay.gepg.go.tz, attend an appointment for photo and fingerprints.",
            "source_url": "https://www.in.tzembassy.go.tz/resources/view/announcement-application-for-new-tanzanian-e-passports"
          }
        ],
        "documents": [
          {
            "document_name": "Birth certificate, affidavit of birth, or certificate of naturalization (applicant)",
            "requiredness": "required",
            "conditions": "Per Kampala/Beijing embassy pages. Washington page asks for birth certificate original and copy.",
            "accepted_alternatives": [
              "Affidavit of birth",
              "Certificate of naturalization"
            ],
            "original_or_copy": "Original and copy (Washington page)",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Birth certificate, affidavit or citizenship document of parent(s)",
            "requiredness": "required",
            "conditions": "Kampala/Beijing: same document type for applicant's parent or parents. Washington: birth certificate or affidavit from one parent.",
            "accepted_alternatives": [
              "Affidavit"
            ],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Passport-size photograph(s)",
            "requiredness": "required",
            "conditions": "Recent, clear, unmounted, as the issuing authority directs (Kampala/Beijing); Washington page: one photo uploaded online.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Written consent from parent or legal guardian",
            "requiredness": "conditional",
            "conditions": "Applicants under 16.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Government-issued ID (original and copy)",
            "requiredness": "conditional",
            "conditions": "Washington embassy page lists a state-issued ID (e.g. driver's license, green card, school ID); applies to US applicants.",
            "accepted_alternatives": [],
            "original_or_copy": "Original and copy",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Old passport (original and copy)",
            "requiredness": "conditional",
            "conditions": "Washington embassy page lists it; applicable if applicant holds one.",
            "accepted_alternatives": [],
            "original_or_copy": "Original and copy",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Marriage certificate",
            "requiredness": "conditional",
            "conditions": "Required for married women (Washington page).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Court proof of name change",
            "requiredness": "conditional",
            "conditions": "If the name was changed (Washington page).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": null,
          "details": "Washington page: one passport-size photo uploaded online; Kampala/Beijing: recent, clear, unmounted photographs. Fingerprints captured in person at the embassy. Domestic photo specifications not read."
        },
        "fees": {
          "currency": "USD",
          "fee_records": [
            {
              "currency": "USD",
              "amount": 90,
              "base_amount": 90,
              "emergency_surcharge": 0,
              "total_payable": 90,
              "applicant_category": "new_passport_all_applicants",
              "application_channel": "consular_us_embassy",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Standard fee.",
              "applicable_conditions": "Washington embassy page: 'Fee: $90, paid online while completing the application'. Applies to applications via the Tanzania Embassy in the US.",
              "official_source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
              "effective_date": null,
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": null,
              "amount": null,
              "base_amount": null,
              "emergency_surcharge": null,
              "total_payable": null,
              "applicant_category": "standard_adult_passport",
              "application_channel": "domestic_immigration_office",
              "validity_period": "not_stated_on_official_page",
              "discount_eligibility": "Domestic TZS fee not confirmed.",
              "applicable_conditions": "immigration.go.tz fee pages are JavaScript-rendered and returned no content; amount not confirmed.",
              "official_source_url": "https://immigration.go.tz/index.php/application-fee-for-electronic-passports-and-travel-document",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ]
        },
        "processing_times": {
          "domestic": "Not stated on official pages read.",
          "consular_overseas": "Not stated on official pages read."
        },
        "sources": [
          {
            "url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "publisher": "Embassy of Tanzania, Washington D.C.",
            "page_title": "Passes and Passports",
            "checked_at": "2026-11-29",
            "claims": [
              "fees",
              "documents",
              "steps"
            ]
          },
          {
            "url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "publisher": "Tanzania High Commission, Kampala",
            "page_title": "Tanzania online passport application",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "eligibility",
              "steps",
              "age"
            ]
          },
          {
            "url": "https://www.in.tzembassy.go.tz/resources/view/announcement-application-for-new-tanzanian-e-passports",
            "publisher": "Tanzania High Commission, New Delhi",
            "page_title": "Announcement: application for new Tanzanian e-passports (3 June 2019)",
            "checked_at": "2026-11-29",
            "claims": [
              "fees",
              "steps"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Replacement of a lost, stolen or damaged passport requires a sworn declaration describing the loss, theft or damage and the authority it was reported to; for theft, a police report is submitted to the mission.",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Renewal of a valid passport is not described on any page read; Emergency Travel Documents are issued at missions for urgent journeys.",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Contact the Tanzania Embassy or High Commission (for loss, theft or damage abroad).",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application"
          },
          {
            "step": "Submit sworn declaration (and police report for theft) with the replacement application.",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application"
          }
        ],
        "documents": [
          {
            "document_name": "Sworn declaration of loss, theft or damage",
            "requiredness": "conditional",
            "conditions": "Replacement applications; must state the authority it was reported to.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Police report",
            "requiredness": "conditional",
            "conditions": "Stolen passport, submitted to the mission.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Old passport (original and copy)",
            "requiredness": "unknown",
            "conditions": "Listed on the Washington new-passport page; renewal-specific requirements not published on pages read.",
            "accepted_alternatives": [],
            "original_or_copy": "Original and copy",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "last_reviewed": "2026-11-29"
          }
        ],
        "sources": [
          {
            "url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
            "publisher": "Tanzania High Commission, Kampala",
            "page_title": "Tanzania online passport application",
            "checked_at": "2026-11-29",
            "claims": [
              "documents",
              "eligibility",
              "steps"
            ]
          },
          {
            "url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
            "publisher": "Embassy of Tanzania, Washington D.C.",
            "page_title": "Passes and Passports",
            "checked_at": "2026-11-29",
            "claims": [
              "documents"
            ]
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.us.tzembassy.go.tz/services/passes-and-passports",
        "publisher": "Embassy of Tanzania, Washington D.C.",
        "page_title": "Passes and Passports",
        "checked_at": "2026-11-29",
        "claims": [
          "fees",
          "documents",
          "steps"
        ]
      },
      {
        "url": "https://www.ug.tzembassy.go.tz/index.php/services/tanzania-online-passport-application",
        "publisher": "Tanzania High Commission, Kampala",
        "page_title": "Tanzania online passport application",
        "checked_at": "2026-11-29",
        "claims": [
          "documents",
          "eligibility",
          "steps",
          "age"
        ]
      },
      {
        "url": "https://www.cn.tzembassy.go.tz/services/tanzania-online-passport-application",
        "publisher": "Embassy of Tanzania, Beijing",
        "page_title": "Tanzania online passport application",
        "checked_at": "2026-11-29",
        "claims": [
          "documents",
          "eligibility"
        ]
      },
      {
        "url": "https://www.in.tzembassy.go.tz/resources/view/announcement-application-for-new-tanzanian-e-passports",
        "publisher": "Tanzania High Commission, New Delhi",
        "page_title": "Announcement: new Tanzanian e-passports (3 June 2019)",
        "checked_at": "2026-11-29",
        "claims": [
          "fees",
          "steps"
        ]
      }
    ],
    "trusted_domains": [
      "immigration.go.tz",
      "tzembassy.go.tz",
      "eservices.immigration.go.tz"
    ],
    "notes": [
      "immigration.go.tz is a JavaScript app and returned no readable content; all facts come from Tanzania embassy and high commission pages. Document lists therefore reflect embassy intake and may differ from domestic requirements.",
      "Passport validity is not stated on any page read (only advice to hold 6 months' validity beyond return)."
    ],
    "fee_review_notes": [
      "Only the USD 90 fee (Washington embassy page, paid online) is read; no effective date or validity stated, so effective_date is null and validity_period is 'not_stated_on_official_page'.",
      "The New Delhi page (3 June 2019) states USD 90 in two parts (USD 15 + USD 75) and an Emergency Travel Document fee of USD 35 (USD 15 + USD 20); the page is old, so not modelled as verified records.",
      "Domestic TZS fee for the e-passport is not confirmed (official fee pages did not render), hence the unverified placeholder; pack stays review_pending."
    ]
  },
  "JM": {
    "country_code": "JM",
    "country_name": "Jamaica",
    "authority_name": "Passport, Immigration and Citizenship Agency (PICA), Jamaica",
    "official_portal_url": "https://www.pica.gov.jm/passport/apply",
    "rule_pack_status": "review_pending",
    "last_reviewed": "2026-11-29",
    "reviewed_by": "Automated research draft - pending human review",
    "jurisdictions": [
      {
        "name": "Domestic (PICA Kingston head office, regional offices, Portmore, outposts)",
        "application_channel": "domestic",
        "source_url": "https://www.pica.gov.jm/passport/apply"
      },
      {
        "name": "Overseas (Jamaican consular representatives at overseas missions; online adult renewal portal)",
        "application_channel": "consular",
        "source_url": "https://www.pica.gov.jm/passport/apply"
      }
    ],
    "age_bands": [
      {
        "label": "Minor (under 18)",
        "min_age": 0,
        "max_age": 17,
        "age_basis_source": "https://www.pica.gov.jm/passport/apply"
      },
      {
        "label": "Adult (18 and over)",
        "min_age": 18,
        "max_age": null,
        "age_basis_source": "https://www.pica.gov.jm/passport/apply"
      }
    ],
    "services": {
      "first_passport": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "A minor is anyone below age 18. Unmarried minors under 18 need written consent from a parent or legal guardian, except members of the Security Forces.",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Online application is limited to adult renewals; first-time adult applicants cannot use it. Minor applications are submitted in person.",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Passport is valid for ten years for an adult and five years for children 17 and under.",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "PICA reserves the right to request additional documents during the application process.",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Obtain and complete the application form (for a minor, parent or guardian completes sections C and E; section G is certified in the applying parent's or guardian's name).",
            "source_url": "https://www.pica.gov.jm/passport/apply"
          },
          {
            "step": "Gather the required documents and two identical photographs; one photograph must be certified by the same official who certifies the application form (e.g. Justice of the Peace, school principal, bank manager, dentist, attorney-at-law; close relatives may not certify citizenship documents).",
            "source_url": "https://www.pica.gov.jm/faqs/passport/"
          },
          {
            "step": "Submit the application in person at the PICA Kingston head office (25 Constant Spring Road), a regional office, Portmore office or outpost, or, overseas, through the consular representative, and pay the processing fee.",
            "source_url": "https://www.pica.gov.jm/passport/apply"
          }
        ],
        "documents": [
          {
            "document_name": "Birth, adoption or Jamaican citizenship certificate",
            "requiredness": "required",
            "conditions": "Applicant's own certificate (for a minor, the minor's certificate).",
            "accepted_alternatives": [
              "Adoption certificate",
              "Jamaican citizenship certificate"
            ],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Two identical passport photographs",
            "requiredness": "required",
            "conditions": "One photograph must be certified by the same official who certified the application form.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Valid government-issued photo ID (adult applicant)",
            "requiredness": "required",
            "conditions": "Adult first-time applicants. For a minor, the parent's or guardian's valid government-issued photo ID is required instead.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Parent's or guardian's valid government-issued photo ID and written consent (minor applicants)",
            "requiredness": "conditional",
            "conditions": "Applies to unmarried minors under 18 (Security Forces members excepted).",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of name change",
            "requiredness": "conditional",
            "conditions": "Only if the name has changed; acceptable evidence includes marriage papers, deed poll, divorce decree or court order.",
            "accepted_alternatives": [
              "Marriage certificate",
              "Deed poll",
              "Divorce decree",
              "Court order"
            ],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          }
        ],
        "photo_rules": {
          "captured_live": false,
          "details": "Two identical photographs submitted with the application; one must be certified by the same official who certified the application form.",
          "notes": "Photograph size/background specifications were not read on the pages opened."
        },
        "fees": {
          "currency": "JMD",
          "fee_records": [
            {
              "currency": "JMD",
              "amount": 6500,
              "base_amount": 6500,
              "emergency_surcharge": 0,
              "total_payable": 6500,
              "applicant_category": "adult_new_regular",
              "application_channel": "domestic_normal",
              "validity_period": "10_years",
              "discount_eligibility": "Adult regular fee (Adult Regular table).",
              "applicable_conditions": "Local application, JMD. Rush options at Kingston headquarters per apply page.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 9500,
              "base_amount": 9500,
              "emergency_surcharge": 0,
              "total_payable": 9500,
              "applicant_category": "adult_new_rush_3_working_days",
              "application_channel": "domestic_urgent_3day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult rush 3 working days fee (Adult Regular table).",
              "applicable_conditions": "Local application, JMD. Rush options at Kingston headquarters per apply page.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 11500,
              "base_amount": 11500,
              "emergency_surcharge": 0,
              "total_payable": 11500,
              "applicant_category": "adult_new_rush_next_day",
              "application_channel": "domestic_urgent_next_day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult rush next day fee (Adult Regular table).",
              "applicable_conditions": "Local application, JMD. Rush options at Kingston headquarters per apply page.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 16500,
              "base_amount": 16500,
              "emergency_surcharge": 0,
              "total_payable": 16500,
              "applicant_category": "adult_new_rush_same_day",
              "application_channel": "domestic_urgent_same_day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult rush same day fee (Adult Regular table).",
              "applicable_conditions": "Local application, JMD. Rush options at Kingston headquarters per apply page.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 11500,
              "base_amount": 11500,
              "emergency_surcharge": 0,
              "total_payable": 11500,
              "applicant_category": "adult_expedited_5_days",
              "application_channel": "domestic_expedited_5day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult expedited regular.",
              "applicable_conditions": "Regional offices/outposts (May Pen, Fairview, Mandeville, Portland, St. Ann's Bay), local JMD only.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 9500,
              "base_amount": 9500,
              "emergency_surcharge": 0,
              "total_payable": 9500,
              "applicant_category": "adult_expedited_7_days",
              "application_channel": "domestic_expedited_7day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult expedited regular.",
              "applicable_conditions": "Regional offices/outposts (May Pen, Fairview, Mandeville, Portland, St. Ann's Bay), local JMD only.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 80,
              "base_amount": 80,
              "emergency_surcharge": 0,
              "total_payable": 80,
              "applicant_category": "adult_new_regular",
              "application_channel": "consular_overseas",
              "validity_period": "10_years",
              "discount_eligibility": "Adult regular, overseas, US$ column.",
              "applicable_conditions": "Overseas application via consulate; consulate may charge additional processing and remittance fee; no rush option overseas.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 50,
              "base_amount": 50,
              "emergency_surcharge": 0,
              "total_payable": 50,
              "applicant_category": "adult_new_regular",
              "application_channel": "consular_overseas",
              "validity_period": "10_years",
              "discount_eligibility": "Adult regular, overseas, '£$' column.",
              "applicable_conditions": "Overseas application; column labelled '£$' on the page, currency ambiguous.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "JMD",
              "amount": 4000,
              "base_amount": 4000,
              "emergency_surcharge": 0,
              "total_payable": 4000,
              "applicant_category": "minor_new_regular",
              "application_channel": "domestic_normal",
              "validity_period": "5_years",
              "discount_eligibility": "Minor regular fee (Minor Regular table).",
              "applicable_conditions": "Local application, JMD. Minor = under 18.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 6000,
              "base_amount": 6000,
              "emergency_surcharge": 0,
              "total_payable": 6000,
              "applicant_category": "minor_new_rush_3_working_days",
              "application_channel": "domestic_urgent_3day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor rush 3 working days fee (Minor Regular table).",
              "applicable_conditions": "Local application, JMD. Minor = under 18.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 7000,
              "base_amount": 7000,
              "emergency_surcharge": 0,
              "total_payable": 7000,
              "applicant_category": "minor_new_rush_next_day",
              "application_channel": "domestic_urgent_next_day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor rush next day fee (Minor Regular table).",
              "applicable_conditions": "Local application, JMD. Minor = under 18.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 9000,
              "base_amount": 9000,
              "emergency_surcharge": 0,
              "total_payable": 9000,
              "applicant_category": "minor_new_rush_same_day",
              "application_channel": "domestic_urgent_same_day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor rush same day fee (Minor Regular table).",
              "applicable_conditions": "Local application, JMD. Minor = under 18.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 7000,
              "base_amount": 7000,
              "emergency_surcharge": 0,
              "total_payable": 7000,
              "applicant_category": "minor_expedited_5_days",
              "application_channel": "domestic_expedited_5day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor expedited regular.",
              "applicable_conditions": "Regional offices/outposts, local JMD only.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 6000,
              "base_amount": 6000,
              "emergency_surcharge": 0,
              "total_payable": 6000,
              "applicant_category": "minor_expedited_7_days",
              "application_channel": "domestic_expedited_7day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor expedited regular.",
              "applicable_conditions": "Regional offices/outposts, local JMD only.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 50,
              "base_amount": 50,
              "emergency_surcharge": 0,
              "total_payable": 50,
              "applicant_category": "minor_new_regular",
              "application_channel": "consular_overseas",
              "validity_period": "5_years",
              "discount_eligibility": "Minor regular, overseas, US$ column.",
              "applicable_conditions": "Overseas application via consulate; consulate may charge additional processing and remittance fee.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 30,
              "base_amount": 30,
              "emergency_surcharge": 0,
              "total_payable": 30,
              "applicant_category": "minor_new_regular",
              "application_channel": "consular_overseas",
              "validity_period": "5_years",
              "discount_eligibility": "Minor regular, overseas, '£$' column.",
              "applicable_conditions": "Overseas; column labelled '£$', currency ambiguous.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            }
          ],
          "fee_review_notes": [
            "The official PICA fee page states an effective date of 2015-06-01 and does not say whether the fees are still current; check the PICA portal before paying."
          ]
        },
        "processing_times": {
          "domestic_normal": "Kingston 7 working days; regional offices 14 working days; Portmore 11 working days (apply page); Montego Bay 14 working days (FAQ).",
          "domestic_urgent": "Kingston headquarters: same day (before 10 am), next working day, 3 working days; regional offices/outposts: 5-day and 7-day.",
          "consular_overseas": "20 working days after receipt in Kingston; no expedited service overseas."
        },
        "sources": [
          {
            "url": "https://www.pica.gov.jm/passport/apply",
            "publisher": "Passport, Immigration and Citizenship Agency",
            "page_title": "Applying for a Passport",
            "checked_at": "2026-11-29",
            "claims": [
              "eligibility",
              "documents",
              "steps",
              "processing_times"
            ]
          },
          {
            "url": "https://www.pica.gov.jm/faqs/passport/",
            "publisher": "Passport, Immigration and Citizenship Agency",
            "page_title": "Frequently asked questions (passport)",
            "checked_at": "2026-11-29",
            "claims": [
              "validity",
              "photos",
              "certifiers",
              "name_change"
            ]
          },
          {
            "url": "https://www.pica.gov.jm/passport/fees",
            "publisher": "Passport, Immigration and Citizenship Agency",
            "page_title": "Passport Fees",
            "checked_at": "2026-11-29",
            "claims": [
              "fees"
            ]
          }
        ]
      },
      "renewal_reissue": {
        "availability_status": "available",
        "eligibility": [
          {
            "rule": "Online renewal is limited to adults renewing only (expired adult machine-readable passport, or one with one year of validity remaining). Not available to first-time adults, adults whose last passport was issued as a minor, name-change applicants, or those replacing a lost, stolen or damaged passport.",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Lost or stolen passport: report immediately to the nearest police station or the Passport Office.",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "rule": "Minor renewal needs the same items as a first-time minor application plus the current passport.",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          }
        ],
        "steps": [
          {
            "step": "Use the simplified adult renewal form if your name has not changed (cannot be used if passport pages are exhausted); apply online (eligible adults) or in person.",
            "source_url": "https://www.pica.gov.jm/passport/apply"
          },
          {
            "step": "Submit current passport, two identical photographs (certification required only if name changed for adults) and pay the processing fee.",
            "source_url": "https://www.pica.gov.jm/passport/apply"
          }
        ],
        "documents": [
          {
            "document_name": "Current (or expired) passport",
            "requiredness": "required",
            "conditions": "Required for adult and minor renewal.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Two identical passport-sized photographs",
            "requiredness": "required",
            "conditions": "Adult renewal: certification only if name changed. Minor renewal: one certified.",
            "accepted_alternatives": [],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/passport/apply",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Proof of name change",
            "requiredness": "conditional",
            "conditions": "If name has changed (e.g. divorce decree or marriage certificate with birth certificate).",
            "accepted_alternatives": [
              "Divorce decree",
              "Marriage certificate"
            ],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Original birth certificate or other proof of Jamaican citizenship",
            "requiredness": "unknown",
            "conditions": "FAQ lists it for renewal; the apply page's adult renewal list does not. Needs human review.",
            "accepted_alternatives": [],
            "original_or_copy": "Original (per FAQ)",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          },
          {
            "document_name": "Police report (lost/stolen replacement)",
            "requiredness": "conditional",
            "conditions": "Lost/stolen application: police report, birth certificate, supplementary ID, two photographs (one certified).",
            "accepted_alternatives": [
              "Birth certificate",
              "Supplementary ID"
            ],
            "original_or_copy": "Not stated on official page",
            "translation_or_legalisation": "Not stated on official page",
            "source_url": "https://www.pica.gov.jm/faqs/passport/",
            "last_reviewed": "2026-11-29"
          }
        ],
        "fees": {
          "currency": "JMD",
          "fee_records": [
            {
              "currency": "JMD",
              "amount": 11500,
              "base_amount": 11500,
              "emergency_surcharge": 0,
              "total_payable": 11500,
              "applicant_category": "adult_replacement_regular",
              "application_channel": "domestic_normal",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement regular.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 14500,
              "base_amount": 14500,
              "emergency_surcharge": 0,
              "total_payable": 14500,
              "applicant_category": "adult_replacement_rush_3_working_days",
              "application_channel": "domestic_urgent_3day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement rush 3 working days.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 16500,
              "base_amount": 16500,
              "emergency_surcharge": 0,
              "total_payable": 16500,
              "applicant_category": "adult_replacement_rush_next_day",
              "application_channel": "domestic_urgent_next_day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement rush next day.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 21500,
              "base_amount": 21500,
              "emergency_surcharge": 0,
              "total_payable": 21500,
              "applicant_category": "adult_replacement_rush_same_day",
              "application_channel": "domestic_urgent_same_day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement rush same day.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 16500,
              "base_amount": 16500,
              "emergency_surcharge": 0,
              "total_payable": 16500,
              "applicant_category": "adult_replacement_expedited_5_days",
              "application_channel": "domestic_expedited_5day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement expedited 5 days.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 14500,
              "base_amount": 14500,
              "emergency_surcharge": 0,
              "total_payable": 14500,
              "applicant_category": "adult_replacement_expedited_7_days",
              "application_channel": "domestic_expedited_7day",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement expedited 7 days.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 7000,
              "base_amount": 7000,
              "emergency_surcharge": 0,
              "total_payable": 7000,
              "applicant_category": "minor_replacement_regular",
              "application_channel": "domestic_normal",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement regular.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 9000,
              "base_amount": 9000,
              "emergency_surcharge": 0,
              "total_payable": 9000,
              "applicant_category": "minor_replacement_rush_3_working_days",
              "application_channel": "domestic_urgent_3day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement rush 3 working days.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 10000,
              "base_amount": 10000,
              "emergency_surcharge": 0,
              "total_payable": 10000,
              "applicant_category": "minor_replacement_rush_next_day",
              "application_channel": "domestic_urgent_next_day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement rush next day.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 12000,
              "base_amount": 12000,
              "emergency_surcharge": 0,
              "total_payable": 12000,
              "applicant_category": "minor_replacement_rush_same_day",
              "application_channel": "domestic_urgent_same_day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement rush same day.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 10000,
              "base_amount": 10000,
              "emergency_surcharge": 0,
              "total_payable": 10000,
              "applicant_category": "minor_replacement_expedited_5_days",
              "application_channel": "domestic_expedited_5day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement expedited 5 days.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "JMD",
              "amount": 9000,
              "base_amount": 9000,
              "emergency_surcharge": 0,
              "total_payable": 9000,
              "applicant_category": "minor_replacement_expedited_7_days",
              "application_channel": "domestic_expedited_7day",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement expedited 7 days.",
              "applicable_conditions": "'Replacement' table on fee page; page does not say which cases (lost/stolen/damaged) use it. Local JMD.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 160,
              "base_amount": 160,
              "emergency_surcharge": 0,
              "total_payable": 160,
              "applicant_category": "adult_replacement_regular",
              "application_channel": "consular_overseas",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement overseas US$.",
              "applicable_conditions": "Overseas replacement; consulate may add processing/remittance fee.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "USD",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "minor_replacement_regular",
              "application_channel": "consular_overseas",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement overseas US$.",
              "applicable_conditions": "Overseas replacement; consulate may add processing/remittance fee.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            },
            {
              "currency": "GBP",
              "amount": 100,
              "base_amount": 100,
              "emergency_surcharge": 0,
              "total_payable": 100,
              "applicant_category": "adult_replacement_regular",
              "application_channel": "consular_overseas",
              "validity_period": "10_years",
              "discount_eligibility": "Adult replacement overseas.",
              "applicable_conditions": "'£$' column ambiguous.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "GBP",
              "amount": 50,
              "base_amount": 50,
              "emergency_surcharge": 0,
              "total_payable": 50,
              "applicant_category": "minor_replacement_regular",
              "application_channel": "consular_overseas",
              "validity_period": "5_years",
              "discount_eligibility": "Minor replacement overseas.",
              "applicable_conditions": "'£$' column ambiguous.",
              "official_source_url": "https://www.pica.gov.jm/passport/fees",
              "effective_date": null,
              "verification_date": null,
              "date_checked": "2026-11-29",
              "verification_status": "unverified"
            },
            {
              "currency": "JMD",
              "amount": 6500,
              "base_amount": 6500,
              "emergency_surcharge": 0,
              "total_payable": 6500,
              "applicant_category": "adult_renewal_online_or_regular",
              "application_channel": "domestic_normal",
              "validity_period": "10_years",
              "discount_eligibility": "Adult renewal, regular.",
              "applicable_conditions": "Apply page states adult renewal processing fee of $6,500 (same as adult regular on fee page).",
              "official_source_url": "https://www.pica.gov.jm/passport/apply",
              "effective_date": "2015-06-01",
              "verification_date": "2026-11-29",
              "date_checked": "2026-11-29",
              "verification_status": "verified"
            }
          ]
        },
        "sources": [
          {
            "url": "https://www.pica.gov.jm/passport/apply",
            "publisher": "Passport, Immigration and Citizenship Agency",
            "page_title": "Applying for a Passport",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://www.pica.gov.jm/faqs/passport/",
            "publisher": "Passport, Immigration and Citizenship Agency",
            "page_title": "Frequently asked questions (passport)",
            "checked_at": "2026-11-29"
          },
          {
            "url": "https://www.pica.gov.jm/passport/fees",
            "publisher": "Passport, Immigration and Citizenship Agency",
            "page_title": "Passport Fees",
            "checked_at": "2026-11-29"
          }
        ]
      }
    },
    "sources": [
      {
        "url": "https://www.pica.gov.jm/passport/apply",
        "publisher": "Passport, Immigration and Citizenship Agency",
        "page_title": "Applying for a Passport",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.pica.gov.jm/faqs/passport/",
        "publisher": "Passport, Immigration and Citizenship Agency",
        "page_title": "Frequently asked questions (passport)",
        "checked_at": "2026-11-29"
      },
      {
        "url": "https://www.pica.gov.jm/passport/fees",
        "publisher": "Passport, Immigration and Citizenship Agency",
        "page_title": "Passport Fees",
        "checked_at": "2026-11-29"
      }
    ],
    "trusted_domains": [
      "pica.gov.jm"
    ],
    "fee_review_notes": [
      "The official fee page states fees are 'effective Monday, June 1, 2015' and does not say whether they are still current; the apply page's adult renewal fee of $6,500 matches the adult regular fee. Human review should confirm currency.",
      "Fee page does not state validity; 10 years adult / 5 years minor taken from the PICA FAQ.",
      "GBP records are 'unverified': the overseas column is labelled '£$' on the page and the currency is ambiguous.",
      "Fee page has no separate lost/stolen/damaged fee; 'Replacement' tables are the closest match but the page does not say which cases they cover.",
      "Consulates may charge an additional processing and remittance fee overseas; local fees are payable in Jamaican dollars.",
      "Fee page also shows regional expedited fees (5/7 day) at May Pen, Fairview, Mandeville, Portland, St. Ann's Bay."
    ]
  }
};
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { RULE_PACKS: window.RULE_PACKS };
}
