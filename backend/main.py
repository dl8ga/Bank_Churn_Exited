from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import joblib
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Churn Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins = ['http://localhost:1234','http://localhost:5173'],
    allow_credentials = True,
    allow_methods = ['*'],
    allow_headers = ['*'],
)

try:
    model_data = joblib.load('model_exited.pkl')
    model = model_data['model']
    columns = model_data['columns']
except Exception as e:
    raise RuntimeError(f'Ошибка загрузки модели: {e}')

class ProfileInput(BaseModel):
    profile: List[float]

@app.get("/")
def read_root():
    return {"message":"Churn Prediction API is running"}

@app.get("/columns")
def get_columns():
    # print(columns)
    return {"columns":columns}

@app.post("/predict")
def predict_churn(data: ProfileInput):
    if len(data.profile) != len(columns):
        raise HTTPException(
            status_code=400,
            detail=f"Ожидается {len(columns)} признаков, получено {len(data.profile)}"
        ) 
    
    import pandas as pd
    df = pd.DataFrame([data.profile], columns=columns)
    prediction = model.predict_proba(df)[0]

    return {
        "stay_probability": float(prediction[0]),     
        "churn_probability": float(prediction[1]),    
        "prediction": int(prediction[1] > 0.5),       
        "risk_level": get_risk_level(prediction[1]) 
    }

def get_risk_level(probability: float) -> str:
    if probability < 0.3:
        return "low"
    elif probability < 0.7:
        return "medium"
    else:
        return "high"
    
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host='0.0.0.0', port=8000)
    


