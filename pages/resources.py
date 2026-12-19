"""Teaching resources screen."""
import json
from pathlib import Path

import streamlit as st

resource_path = Path(__file__).resolve().parents[1] / "data" / "sample_resources.json"
resources = json.loads(resource_path.read_text(encoding="utf-8"))
st.title("Resources")
for resource in resources:
    with st.container(border=True):
        st.subheader(resource["title"])
        st.write(resource["description"])
