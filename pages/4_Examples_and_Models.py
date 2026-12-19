"""Examples and model projects."""
import streamlit as st
from core.content_loader import load_exemplars

st.title("Examples and Models")
for exemplar in load_exemplars():
    with st.container(border=True):
        st.subheader(exemplar["title"])
        st.caption(exemplar.get("genre", ""))
        st.write(exemplar["description"])
        st.markdown("**What to notice**")
        for prompt in exemplar.get("look_fors", []):
            st.markdown(f"- {prompt}")
