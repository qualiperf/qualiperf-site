from pathlib import Path
import streamlit as st
# To make things easier later, we're also importing numpy and pandas for
# working with sample data.
import numpy as np
import pandas as pd
import json


from sbmlsim.simulator import SimulatorSerial as Simulator
from sbmlsim.simulation import Timecourse, TimecourseSim
from sbmlsim.plot.plotting_matplotlib import plt
from sbmlsim.tests.constants import MODEL_REPRESSILATOR
import builtins

def hash_model(model):
    return model

# @st.cache(hash_funcs={builtins.SwigPyObject: hash_model})
def load_simulator(model):
    return Simulator(model)


simulator = load_simulator(MODEL_REPRESSILATOR)


option_X = st.sidebar.slider(
    label="X",
    min_value=0,
    max_value=40,
    value=10,
    step=1
)
option_Y = st.sidebar.slider(
    label="Y",
    min_value=0,
    max_value=40,
    value=10,
    step=1
)



# @st.cache
def run_timecourse_examples(changes={"X": 10, "Y": 200}):
    """ Run timecourses. """

    tc_sim = TimecourseSim(
        Timecourse(start=0, end=100, steps=500, changes=changes)
    )
    return simulator.run_timecourse(tc_sim)

changes = {"X": option_X, "Y": option_Y}
xr = run_timecourse_examples(changes)

# create figure
fig, ax1 = plt.subplots(nrows=1, ncols=1, figsize=(10, 10))
fig.subplots_adjust(wspace=0.3, hspace=0.3)

ax1.plot(xr.time, xr.X, label="X")
ax1.plot(xr.time, xr.Y, label="Y")
ax1.plot(xr.time, xr.Z, label="Z")

for ax in (ax1,):
    ax.legend()
    ax.set_xlabel("time")
    ax.set_ylabel("concentration")


st.title('Virtual Liver Whole-body App')
st.write("To explore the liver lobulus use the sliders to the left")


st.pyplot(fig=fig)



# print(type(option))
# 'Your selection', options
