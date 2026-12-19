"""Entry point: page configuration, shared theme, and navigation."""
from pathlib import Path

import streamlit as st

st.set_page_config(
    page_title="Multimodal Tutor Buddy — Instructional",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded",
)

stylesheet = Path(__file__).parent / "assets" / "css" / "styles.css"
if stylesheet.exists():
    st.markdown(f"<style>{stylesheet.read_text(encoding='utf-8')}</style>", unsafe_allow_html=True)

pages = [
    st.Page("pages/1_Home.py", title="Home", icon="🏠", default=True),
    st.Page("pages/2_Learning_Pathways.py", title="Learning Pathways", icon="🧭"),
    st.Page("pages/3_Guided_Lessons.py", title="Guided Lessons", icon="📘"),
    st.Page("pages/4_Examples_and_Models.py", title="Examples and Models", icon="🖼️"),
    st.Page("pages/5_Practice_Activities.py", title="Practice Activities", icon="✍️"),
    st.Page("pages/6_My_Progress.py", title="My Progress", icon="📈"),
]
st.navigation(pages, position="sidebar").run()
