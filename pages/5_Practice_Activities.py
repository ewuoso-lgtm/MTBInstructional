"""Practice activities derived from lesson content."""
import streamlit as st
from core.content_loader import load_lessons

st.title("Practice Activities")
for lesson in load_lessons():
    for step in lesson.get("steps", []):
        activity = step.get("activity")
        if activity:
            with st.container(border=True):
                st.subheader(step["title"])
                st.caption(lesson["title"])
                st.write(activity)
