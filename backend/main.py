from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
from contextlib import asynccontextmanager
import joblib
import sklearn
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pathlib import Path









BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "Model/Model_pipe_lr.pkl"
FRONTEND_PATH = BASE_DIR / 'frontend'

# data = ['age',
#  'workclass',
#  'fnlwgt',
#  'education',
#  'marital_status',
#  'occupation',
#  'sex',
#  'capital_gain',
#  'capital_loss',
#  'hours_per_week']
def predict_output(data : pd.DataFrame):
    output = dico['model'].predict(data)
    return output[0]

class data(BaseModel):
    age:                int
    workclass :         str
    fnlwgt:             float
    education :         str
    marital_status :    str
    occupation :        str
    sex :               str
    capital_gain:       int
    capital_loss:       int
    hours_per_week:     int

dico = {}

@asynccontextmanager
async def lifespan(app : FastAPI):
    print("Model is Load")
    dico['model'] = joblib.load(MODEL_PATH)

    yield


    print("Model is Destroyed")
    dico.clear()

app = FastAPI(lifespan=lifespan)


@app.get('/')
def root():
    return FileResponse(FRONTEND_PATH/"index.html")

@app.post('/predict')
def predict(data : data):
    input_data = pd.DataFrame([data.dict()])
    return {'prediction' : int(predict_output(input_data))}

# app.mount(
#     "/static",
#     StaticFiles(directory=FRONTEND_DIR),
#     name="static"
# )
app.mount('/static',StaticFiles(directory=FRONTEND_PATH),name = 'static')