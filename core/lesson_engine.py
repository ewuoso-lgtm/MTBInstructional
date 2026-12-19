"""Lesson sequencing and scaffolding helpers; no UI dependencies."""


def lesson_steps(lesson):
    """Return the ordered steps for a lesson."""
    return list(lesson.get("steps", []))


def step_hint(lesson, step_index):
    """Return a hint for a step, with a gentle fallback."""
    steps = lesson_steps(lesson)
    if step_index < 0 or step_index >= len(steps):
        return "Choose a lesson step to see a hint."
    return steps[step_index].get("hint", "Break the task into smaller choices and connect each choice to your purpose and audience.")


def next_step_index(lesson, current_index):
    """Return the next step index, or None when the lesson is complete."""
    next_index = current_index + 1
    return next_index if next_index < len(lesson_steps(lesson)) else None
