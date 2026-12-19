"""Step-by-step guided lessons."""
import streamlit as st
from core.content_loader import load_lessons
from core.lesson_engine import lesson_steps, step_hint

st.title("Guided Lessons")
lessons = load_lessons()
if not lessons:
    st.info("No lessons have been added yet.")
else:
    titles = {lesson["title"]: lesson for lesson in lessons}
    selected_title = st.selectbox("Choose a lesson", list(titles))
    lesson = titles[selected_title]
    st.write(lesson.get("description", ""))
    st.markdown("**Learning objectives**")
    for objective in lesson.get("objectives", []):
        st.markdown(f"- {objective}")
    steps = lesson_steps(lesson)
    if steps:
        index = st.number_input("Step", min_value=1, max_value=len(steps), value=1) - 1
        step = steps[index]
        st.subheader(step["title"])
        st.write(step["instructions"])
        with st.expander("Need a hint?"):
            st.write(step_hint(lesson, index))
        if step.get("activity"):
            st.markdown("**Try it**")
            st.write(step["activity"])
