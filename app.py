from flask import Flask, request, jsonify
import joblib
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load model and feature columns
model, feature_columns = joblib.load('model.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    # Prepare input as a DataFrame
    input_df = pd.DataFrame([{ 'company': data.get('company', ''), 'job': data.get('job', ''), 'degree': data.get('degree', '') }])
    # One-hot encode to match training columns
    input_encoded = pd.get_dummies(input_df)
    # Add missing columns
    for col in feature_columns:
        if col not in input_encoded:
            input_encoded[col] = 0
    input_encoded = input_encoded[feature_columns]
    prediction = model.predict(input_encoded)[0]
    return jsonify({'result': str(prediction)})

if __name__ == '__main__':
    app.run(debug=True)
