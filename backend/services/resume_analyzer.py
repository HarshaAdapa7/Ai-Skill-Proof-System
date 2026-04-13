from PyPDF2 import PdfReader
import docx


def extract_text_from_pdf(file_path):

    reader = PdfReader(file_path)

    text = ""

    for page in reader.pages:
        text += page.extract_text()

    return text


def extract_text_from_docx(file_path):

    doc = docx.Document(file_path)

    text = ""

    for para in doc.paragraphs:
        text += para.text + " "

    return text


def analyze_resume(file_path):

    text = ""

    if file_path.endswith(".pdf"):
        text = extract_text_from_pdf(file_path)

    elif file_path.endswith(".docx"):
        text = extract_text_from_docx(file_path)

    else:
        return []

    skills = []

    skill_keywords = [
        "python",
        "java",
        "react",
        "fastapi",
        "sql",
        "machine learning",
        "deep learning",
        "docker",
        "aws",
        "flask"
    ]

    text = text.lower()

    for skill in skill_keywords:

        if skill in text:
            skills.append(skill)

    return skills
def match_job_description(resume_skills, job_description):

    job_description = job_description.lower()

    score = 0
    matched = []

    for skill in resume_skills:

        if skill in job_description:
            score += 1
            matched.append(skill)

    return {
        "match_score": score,
        "matched_skills": matched
    }