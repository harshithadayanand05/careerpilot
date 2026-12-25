from app.db.database import SessionLocal
from app.models.company import Company

COMPANIES = [
    {
        "name": "TCS",
        "eligibility_requirements": "Typically 60% and above in 10th, 12th, and degree, "
            "no standing backlogs at the time of the interview. Exact criteria change "
            "each hiring cycle, so confirm on TCS NQT's official site before applying.",
        "recruitment_process": "TCS NQT (National Qualifier Test): aptitude + verbal + "
            "coding round, followed by technical interview and HR interview. Some drives "
            "add a Business/Techno-functional round.",
    },
    {
        "name": "Infosys",
        "eligibility_requirements": "Typically 65% and above (varies by role: SE vs "
            "Digital Specialist Engineer tracks differ). No standing backlogs at offer "
            "stage is usually required. Confirm with the current Infosys InfyTQ/HackWithInfy "
            "or campus drive notification.",
        "recruitment_process": "Online test (quant, logical, verbal, pseudocode) followed "
            "by technical interview and HR interview. Some drives use HackWithInfy for "
            "coding-focused hiring.",
    },
    {
        "name": "Accenture",
        "eligibility_requirements": "Typically 60% and above across 10th, 12th, and degree. "
            "Backlogs are usually allowed at the time of the test but must be cleared "
            "before joining. Always confirm against the specific drive's JD.",
        "recruitment_process": "Cognitive and technical assessment, followed by coding "
            "round (for technology roles), then technical interview and HR interview.",
    },
    {
        "name": "Capgemini",
        "eligibility_requirements": "Typically 60% and above in 10th, 12th, and degree, "
            "with aggregate backlogs within a specified limit at the time of the test. "
            "Confirm the current limit on the official drive notification.",
        "recruitment_process": "Game-based pseudo coding assessment, followed by technical "
            "and HR interviews, sometimes combined into one panel.",
    },
    {
        "name": "Wipro",
        "eligibility_requirements": "Typically 60% and above across 10th, 12th, and degree "
            "for WILP/Elite roles, with specific criteria depending on the hiring track. "
            "Confirm against the current Wipro Elite National Talent Hunt (WENTH) notification.",
        "recruitment_process": "Online assessment (aptitude, verbal, coding), followed by "
            "a business discussion and HR round.",
    },
]

db = SessionLocal()

for data in COMPANIES:
    existing = db.query(Company).filter(Company.name == data["name"]).first()
    if existing:
        print(f"Skipping {data['name']}, already exists.")
        continue
    company = Company(**data)
    db.add(company)
    print(f"Added {data['name']}")

db.commit()
db.close()