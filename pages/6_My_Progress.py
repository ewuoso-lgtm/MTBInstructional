"""Session-level learner progress."""
import streamlit as st
from core.content_loader import load_lessons
from core.progress_tracker import progress_summary

st.title("My Progress")
progress = st.session_state.get("learning_progress", {})
lessons = load_lessons()
if not lessons:
    st.info("Progress will appear after lessons are added.")
else:
    for lesson in lessons:
        summary = progress_summary(progress, lesson["id"], len(lesson.get("steps", [])))
        st.write(f"**{lesson['title']}** — {summary['completed']} of {summary['total']} steps completed")
        st.progress(summary["fraction"])
st.caption("Progress is currently kept in this browser session.")
