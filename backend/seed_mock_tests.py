from app.db.database import SessionLocal
from app.models.mock_test import MockTest, MockTestQuestion

db = SessionLocal()

existing = db.query(MockTest).filter(MockTest.title == "Placement Aptitude — Set 1").first()
if existing:
    print("Test already exists, skipping.")
else:
    test = MockTest(title="Placement Aptitude — Set 1", subject="Aptitude")
    db.add(test)
    db.commit()
    db.refresh(test)

    questions = [
        {
            "question_text": "A train 120 m long is running at 60 km/h. How long does it take to cross a pole?",
            "option_a": "6.2 seconds",
            "option_b": "7.2 seconds",
            "option_c": "8.2 seconds",
            "option_d": "9.2 seconds",
            "correct_option": "b",
        },
        {
            "question_text": "If the cost price of 20 articles equals the selling price of 16 articles, what is the profit percent?",
            "option_a": "20%",
            "option_b": "25%",
            "option_c": "30%",
            "option_d": "35%",
            "correct_option": "b",
        },
        {
            "question_text": "Find the next number in the series: 2, 6, 12, 20, 30, ?",
            "option_a": "40",
            "option_b": "42",
            "option_c": "44",
            "option_d": "48",
            "correct_option": "b",
        },
        {
            "question_text": "A can complete a work in 10 days, B in 15 days. Working together, how many days will it take?",
            "option_a": "5 days",
            "option_b": "6 days",
            "option_c": "7 days",
            "option_d": "8 days",
            "correct_option": "b",
        },
        {
            "question_text": "Choose the word that is opposite in meaning to 'Abundant'.",
            "option_a": "Plentiful",
            "option_b": "Scarce",
            "option_c": "Ample",
            "option_d": "Generous",
            "correct_option": "b",
        },
    ]

    for q in questions:
        db.add(MockTestQuestion(test_id=test.id, **q))

    db.commit()
    print(f"Seeded test '{test.title}' with {len(questions)} questions.")

db.close()