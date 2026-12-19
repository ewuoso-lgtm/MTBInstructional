"""Reusable informational cards."""
import streamlit as st


def info_card(title: str, body: str) -> None:
    with st.container(border=True):
        st.subheader(title)
        st.write(body)
