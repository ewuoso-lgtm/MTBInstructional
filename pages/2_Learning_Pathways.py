"""Genre-based learning pathways."""
import streamlit as st
from core.content_loader import load_genres

st.title("Learning Pathways")
st.write("Choose a genre to explore its modes, conventions, and design opportunities.")
for genre in load_genres():
    with st.container(border=True):
        st.subheader(genre["name"])
        st.write(genre["description"])
        st.caption("Suggested modes: " + ", ".join(genre.get("modes", [])))
