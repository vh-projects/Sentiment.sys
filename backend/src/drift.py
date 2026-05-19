# drift.py

import pandas as pd
import json
import os
from sklearn.metrics import accuracy_score
from datetime import datetime
import torch
from transformers import DistilBertTokenizer, DistilBertForSequenceClassification
import re

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Config
DATA_PATH = os.path.join(ROOT_DIR, "data/reviews.csv")
MODEL_DIR = os.path.join(ROOT_DIR, "models")
BEST_METRICS_PATH = os.path.join(ROOT_DIR, "models/best_metrics.json")
DRIFT_LOG_PATH = os.path.join(ROOT_DIR, "models/drift_log.json")
DRIFT_THRESHOLD = 0.75

def get_new_data_batch(data_path=DATA_PATH, batch_size=500):
    df = pd.read_csv(data_path)
    seed = int(datetime.now().strftime("%M%S"))
    batch = df.sample(n=batch_size, random_state=seed).reset_index(drop=True)
    return batch["review"], batch["sentiment"]

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r"<.*?>", "", text)
    text = re.sub(r"[^a-z0-9\s]", "", text)
    return text.strip()

def check_drift(data_path=DATA_PATH):
    if not os.path.exists(MODEL_DIR):
        print("No model found. Train a model first.")
        return False

    print("Loading DistilBERT model...")
    tokenizer = DistilBertTokenizer.from_pretrained(MODEL_DIR)
    model = DistilBertForSequenceClassification.from_pretrained(MODEL_DIR)
    model.eval()
    
    device = "cuda" if torch.cuda.is_available() else "cpu"
    model.to(device)

    with open(BEST_METRICS_PATH, "r") as f:
        best_metrics = json.load(f)
    original_accuracy = best_metrics["accuracy"]

    print("Fetching new data batch...")
    X_new, y_new = get_new_data_batch(data_path)
    X_new_clean = [preprocess_text(text) for text in X_new]

    predictions = []
    for text in X_new_clean:
        inputs = tokenizer(
            text,
            return_tensors="pt",
            truncation=True,
            max_length=256,
            padding="max_length"
        )
        inputs = {k: v.to(device) for k, v in inputs.items()}
        
        with torch.no_grad():
            outputs = model(**inputs)
            logits = outputs.logits
            pred = torch.argmax(logits, dim=-1).item()
            predictions.append(pred)

    current_accuracy = accuracy_score(y_new, predictions)
    drift_magnitude = original_accuracy - current_accuracy
    drift_detected = current_accuracy < DRIFT_THRESHOLD

    drift_entry = {
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "original_accuracy": round(original_accuracy, 4),
        "current_accuracy": round(current_accuracy, 4),
        "drift_magnitude": round(drift_magnitude, 4),
        "drift_detected": drift_detected,
        "threshold": DRIFT_THRESHOLD
    }

    os.makedirs(os.path.dirname(DRIFT_LOG_PATH), exist_ok=True)
    if os.path.exists(DRIFT_LOG_PATH):
        with open(DRIFT_LOG_PATH, "r") as f:
            drift_log = json.load(f)
    else:
        drift_log = []

    drift_log.append(drift_entry)
    with open(DRIFT_LOG_PATH, "w") as f:
        json.dump(drift_log, f, indent=2)

    print(f"\n--- Drift Check Report ---")
    print(f"Original Model Accuracy : {original_accuracy:.4f}")
    print(f"Current Batch Accuracy  : {current_accuracy:.4f}")
    print(f"Drift Magnitude         : {drift_magnitude:.4f}")
    print(f"Threshold               : {DRIFT_THRESHOLD}")
    print(f"Drift Detected          : {'YES ⚠️' if drift_detected else 'NO ✅'}")
    print(f"--------------------------")

    return drift_detected

if __name__ == "__main__":
    drift_detected = check_drift()
    if drift_detected:
        print("\nDrift detected. Retraining should be triggered.")
    else:
        print("\nModel is stable. No retraining needed.")