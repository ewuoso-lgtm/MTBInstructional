"""Entry point: page configuration and navigation only."""
import streamlit as st

st.set_page_config(
    page_title="Multimodal Tutor Buddy — Instructional",
    page_icon="🎓",
    layout="wide",
    initial_sidebar_state="expanded",
)

pages = [
    st.Page("pages/home.py", title="Home", icon="🏠", default=True),
    st.Page("pages/instructional_guide.py", title="Instructional Guide", icon="📘"),
    st.Page("pages/tutor_buddy.py", title="Tutor Buddy", icon="💬"),
    st.Page("pages/resources.py", title="Resources", icon="🧰"),
]
st.navigation(pages, position="sidebar").run()
