"""Reusable, opt-in upload widget."""
import streamlit as st


def render_upload_widget(label: str = "Add a project file"):
    return st.file_uploader(label, type=["pdf", "docx", "txt", "png", "jpg", "mp3", "mp4"])
