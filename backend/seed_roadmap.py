from app.db.database import SessionLocal
from app.models.roadmap import RoadmapTopic

ROADMAP = [
    {"day_number": 1, "subject": "DSA", "title": "Arrays Basics",
     "task_description": "Solve 3 easy array problems: searching, reversing, and finding max/min.",
     "resources_english": "GeeksforGeeks Array Basics — https://www.geeksforgeeks.org/array-data-structure/\nLeetCode Easy Array problems — https://leetcode.com/tag/array/",
     "resources_kannada": None},
    {"day_number": 2, "subject": "DSA", "title": "Strings Basics",
     "task_description": "Solve 3 easy string problems: palindrome check, reverse a string, anagram check.",
     "resources_english": "GeeksforGeeks Strings — https://www.geeksforgeeks.org/string-data-structure/\nLeetCode Easy String problems — https://leetcode.com/tag/string/",
     "resources_kannada": None},
    {"day_number": 3, "subject": "Aptitude", "title": "Percentages & Profit-Loss",
     "task_description": "Practice 15 questions on percentages and profit/loss, time yourself at 1 minute per question.",
     "resources_english": "IndiaBix Aptitude — https://www.indiabix.com/aptitude/questions-and-answers/\nGeeksforGeeks Aptitude — https://www.geeksforgeeks.org/aptitude-questions-and-answers/",
     "resources_kannada": None},
    {"day_number": 4, "subject": "DSA", "title": "Two Pointers & Sliding Window",
     "task_description": "Solve 2 problems using the two-pointer technique and 1 sliding window problem.",
     "resources_english": "GeeksforGeeks Two Pointer — https://www.geeksforgeeks.org/two-pointers-technique/\nLeetCode Sliding Window tag — https://leetcode.com/tag/sliding-window/",
     "resources_kannada": None},
    {"day_number": 5, "subject": "DBMS", "title": "ER Model & Normalization Basics",
     "task_description": "Read about ER diagrams and 1NF/2NF/3NF normalization, then explain it out loud to yourself.",
     "resources_english": "GeeksforGeeks DBMS Normalization — https://www.geeksforgeeks.org/normal-forms-in-dbms/\nNPTEL DBMS course — https://nptel.ac.in/courses/106105175",
     "resources_kannada": "Search YouTube: 'DBMS normalization Kannada' for concept explainer videos."},
    {"day_number": 6, "subject": "Aptitude", "title": "Time, Speed & Distance",
     "task_description": "Practice 15 questions on time, speed, and distance, including boats and trains problems.",
     "resources_english": "IndiaBix TSD — https://www.indiabix.com/aptitude/time-and-distance/\nGeeksforGeeks TSD — https://www.geeksforgeeks.org/time-speed-and-distance-aptitude-questions/",
     "resources_kannada": None},
    {"day_number": 7, "subject": "DSA", "title": "Linked Lists",
     "task_description": "Solve 3 linked list problems: reverse a list, detect a cycle, find the middle node.",
     "resources_english": "GeeksforGeeks Linked List — https://www.geeksforgeeks.org/data-structures/linked-list/\nLeetCode Linked List tag — https://leetcode.com/tag/linked-list/",
     "resources_kannada": None},
    {"day_number": 8, "subject": "OS", "title": "Process Scheduling",
     "task_description": "Read about FCFS, SJF, Round Robin scheduling algorithms and solve 2 numerical problems.",
     "resources_english": "GeeksforGeeks CPU Scheduling — https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/\nNPTEL OS course — https://nptel.ac.in/courses/106106144",
     "resources_kannada": "Search YouTube: 'OS process scheduling Kannada' for concept explainers."},
    {"day_number": 9, "subject": "DSA", "title": "Stacks & Queues",
     "task_description": "Solve 2 stack problems (valid parentheses, next greater element) and 1 queue problem.",
     "resources_english": "GeeksforGeeks Stack — https://www.geeksforgeeks.org/stack-data-structure/\nLeetCode Stack tag — https://leetcode.com/tag/stack/",
     "resources_kannada": None},
    {"day_number": 10, "subject": "Aptitude", "title": "Logical Reasoning: Series & Puzzles",
     "task_description": "Practice 15 questions on number series, blood relations, and simple puzzles.",
     "resources_english": "IndiaBix Logical Reasoning — https://www.indiabix.com/logical-reasoning/questions-and-answers/\nGeeksforGeeks Reasoning — https://www.geeksforgeeks.org/reasoning-notes/",
     "resources_kannada": None},
    {"day_number": 11, "subject": "DSA", "title": "Binary Search",
     "task_description": "Solve 3 binary search problems, including search in rotated sorted array.",
     "resources_english": "GeeksforGeeks Binary Search — https://www.geeksforgeeks.org/binary-search/\nLeetCode Binary Search tag — https://leetcode.com/tag/binary-search/",
     "resources_kannada": None},
    {"day_number": 12, "subject": "Computer Networks", "title": "OSI & TCP/IP Models",
     "task_description": "Read about the 7 OSI layers and the TCP/IP model, and write them from memory once.",
     "resources_english": "GeeksforGeeks OSI Model — https://www.geeksforgeeks.org/layers-of-osi-model/\nNPTEL Computer Networks — https://nptel.ac.in/courses/106105183",
     "resources_kannada": "Search YouTube: 'OSI model Kannada' for basic concept explainers."},
    {"day_number": 13, "subject": "DSA", "title": "Trees Basics",
     "task_description": "Solve 2 binary tree problems: inorder/preorder traversal, and height of a tree.",
     "resources_english": "GeeksforGeeks Tree — https://www.geeksforgeeks.org/binary-tree-data-structure/\nLeetCode Tree tag — https://leetcode.com/tag/tree/",
     "resources_kannada": None},
    {"day_number": 14, "subject": "Aptitude", "title": "Verbal Ability & Grammar",
     "task_description": "Practice 15 questions on synonyms, antonyms, and sentence correction.",
     "resources_english": "IndiaBix Verbal — https://www.indiabix.com/verbal-ability/questions-and-answers/\nGeeksforGeeks English Grammar — https://www.geeksforgeeks.org/english-grammar/",
     "resources_kannada": None},
]

db = SessionLocal()
for data in ROADMAP:
    existing = db.query(RoadmapTopic).filter(RoadmapTopic.day_number == data["day_number"]).first()
    if existing:
        print(f"Day {data['day_number']} already exists, skipping.")
        continue
    db.add(RoadmapTopic(**data))
db.commit()
print(f"Seeded {len(ROADMAP)} roadmap days.")
db.close()