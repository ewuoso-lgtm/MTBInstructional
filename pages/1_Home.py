"""Home screen for the instructional learning hub."""
import streamlit as st

from core.content_loader import load_tutor_url


DESTINATIONS = (
    ("Learning Pathways", "Explore genres and choose a starting point.", "pages/2_Learning_Pathways.py"),
    ("Guided Lessons", "Work through multimodal composing step by step.", "pages/3_Guided_Lessons.py"),
    ("Examples and Models", "Study how example texts combine modes.", "pages/4_Examples_and_Models.py"),
    ("Practice Activities", "Apply what you’ve learned to your own composing.", "pages/5_Practice_Activities.py"),
    ("My Progress", "Review your progress in this Streamlit session.", "pages/6_My_Progress.py"),
)


def show_destination(title, description, page):
    with st.container(border=True):
        st.markdown(f"### {title}")
        st.write(description)
        st.page_link(page, label=f"Open {title}", use_container_width=True)


def show_tutor():
    with st.container(border=True):
        st.markdown("### Interactive Tutor")
        st.write("Try interactive lessons and quizzes in the companion app.")
        url = load_tutor_url()
        if url:
            st.link_button("Open Interactive Tutor (new tab)", url, use_container_width=True)
            st.write("The tutor has its own sign-in and saved progress.")
        else:
            st.write("The tutor link isn’t available here yet. You can still use all five hub tools.")


st.title("Multimodal Tutor Buddy")
st.write("Explore, plan, and practice multimodal composing. Choose a tool to get started.")
st.header("Choose where to start")

for index in range(0, len(DESTINATIONS), 2):
    left, right = st.columns(2)
    with left:
        show_destination(*DESTINATIONS[index])
    with right:
        if index + 1 < len(DESTINATIONS):
            show_destination(*DESTINATIONS[index + 1])
        else:
            show_tutor()
