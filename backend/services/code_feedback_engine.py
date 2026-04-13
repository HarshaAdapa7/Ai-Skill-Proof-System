def analyze_code(code: str):

    feedback = []

    # Basic checks

    if "for" in code and "for" in code.split("for",1)[1]:
        feedback.append("Nested loops detected. Time complexity may be high.")

    if "print(" in code:
        feedback.append("Remove debug print statements in final solution.")

    if "list(" in code and "set(" not in code:
        feedback.append("Consider using a set for faster lookup.")

    if len(code) < 20:
        feedback.append("Code seems too short. Verify correctness.")

    if not feedback:
        feedback.append("Code structure looks good.")

    return {
        "feedback": feedback
    }