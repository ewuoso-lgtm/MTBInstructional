"""Tutor Buddy overview screen."""
import streamlit as st
from components.cards import info_card

st.title("Tutor Buddy")
st.write("A formative-support space for planning and revising multimodal work.")
info_card(
    "Instructional note",
    "Use AI feedback to prompt learner thinking and revision. Learners remain responsible for decisions and final work.",
)
st.caption("Connect an approved model provider in core/ after the instructional workflow is defined.")
