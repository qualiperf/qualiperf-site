from pathlib import Path
import streamlit as st
# To make things easier later, we're also importing numpy and pandas for
# working with sample data.
import numpy as np
import pandas as pd
import json

with open("organ/sliders.json", "r") as f_sliders:
    d = json.load(f_sliders)
    print(d)


def image_key(positions) -> str:
    """Get key from positions"""
    return "-".join([str(p) for p in positions])

images = {}
for image, indices in d["images"].items():
    positions = []
    for k, index in enumerate(indices):
        pos = d["sliders"][k]["options"][index]
        positions.append(pos)
    key = image_key(positions)
    images[key] = image

st.title('Virtual Liver Organ App')
st.write("To explore the liver lobulus select `Dose`, `Perfusion` and `Steatosis`")

options = []
for k, info in enumerate(d["sliders"]):
    option = st.sidebar.radio(
        label=info["label"],
        options=info["options"],
        index=info["index"])
    options.append(option)

selected_image = images[image_key(options)]





st.image(f"organ/{selected_image}", width=500, format="png")

# print(type(option))
# 'Your selection', options
