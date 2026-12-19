"""Entry point: page configuration and navigation only."""
import streamlit as st

st.set_page_config(
    page_title="Multimodal Tutor Buddy — Instructional",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded",
)

pages = [
    st.Page("pages/1_Home.py", title="Home", icon="🏠", default=True),
    st.Page("pages/2_Learning_Pathways.py", title="Learning Pathways", icon="🧭"),
    st.Page("pages/3_Guided_Lessons.py", title="Guided Lessons", icon="📘"),
    st.Page("pages/4_Examples_and_Models.py", title="Examples and Models", icon="🖼️"),
    st.Page("pages/5_Practice_Activities.py", title="Practice Activities", icon="✍️"),
    st.Page("pages/6_My_Progress.py", title="My Progress", icon="📈"),
]
st.navigation(pages, position="sidebar").run()
