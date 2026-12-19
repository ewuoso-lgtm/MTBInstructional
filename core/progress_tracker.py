"""Pure helpers for tracking completed lesson steps."""


def mark_step_complete(progress, lesson_id, step_id):
    """Return a copied progress mapping with a step marked complete."""
    updated = {key: list(value) for key, value in progress.items()}
    completed = updated.setdefault(lesson_id, [])
    if step_id not in completed:
        completed.append(step_id)
    return updated


def progress_summary(progress, lesson_id, total_steps):
    completed = len(progress.get(lesson_id, []))
    total = max(0, int(total_steps))
    return {
        "completed": min(completed, total),
        "total": total,
        "fraction": (min(completed, total) / total) if total else 0.0,
    }
