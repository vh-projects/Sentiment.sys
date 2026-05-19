import pandas as pd
import os
import json
from datetime import datetime

from train import train
from drift import check_drift

# Config
ROOT_DIR= os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

DATA_PATH= os.path.join(ROOT_DIR, "data/reviews.csv")
NEW_DATA_PATH= os.path.join(ROOT_DIR, "data/new_reviews.csv")
COMBINED_DATA_PATH= os.path.join(ROOT_DIR, "data/combined_reviews.csv")
DRIFT_LOG_PATH= os.path.join(ROOT_DIR, "models/drift_log.json")
RETRAIN_LOG_PATH= os.path.join(ROOT_DIR, "models/retrain_log.json")
BEST_METRICS_PATH= os.path.join(ROOT_DIR, "models/best_metrics.json ") 



def simulate_new_data(data_path=DATA_PATH, batch_size=500):
    """
    Simulates new incoming data arriving into the system.
    In a real system this would be pulling from a database or API.
    We sample a fresh batch with a different seed each time.
    """
    print("Simulating new incoming data batch...")
    df = pd.read_csv(data_path)

    seed = int(datetime.now().strftime("%M%S")) + 1
    new_batch = df.sample(n=batch_size, random_state=seed).reset_index(drop=True)

    os.makedirs("data", exist_ok=True)
    new_batch.to_csv(NEW_DATA_PATH, index=False)
    print(f"New data batch: {len(new_batch)} reviews saved to {NEW_DATA_PATH}")

    return new_batch

def combine_data():
    """
    Combines original training data with new incoming batch.
    This is how the model learns from new data without forgetting old data.
    """
    print("Combining original data with new data batch...")

    original_df = pd.read_csv(DATA_PATH)
    new_df = pd.read_csv(NEW_DATA_PATH)

    combined_df = pd.concat([original_df, new_df], ignore_index=True)

    # Shuffle
    combined_df = combined_df.sample(frac=1, random_state=42).reset_index(drop=True)
    combined_df.to_csv(COMBINED_DATA_PATH, index=False)

    print(f"Combined dataset: {len(combined_df)} reviews saved to {COMBINED_DATA_PATH}")
    return combined_df




def log_retrain_event(trigger, old_accuracy, new_accuracy, promoted, label=None, description=None):
    """
    Keeps a log of every retrain event — when it happened,
    why it was triggered, and whether the new model was promoted.
    """
    entry = {
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        "trigger": trigger,
        "old_accuracy": round(old_accuracy, 4),
        "new_accuracy": round(new_accuracy, 4),
        "promoted": promoted,
        "improvement": round(new_accuracy - old_accuracy, 4),
        "label": label or f"Retrain #{len(retrain_log) + 1 if os.path.exists(RETRAIN_LOG_PATH) else 1}",
        "description": description or "Manual retrain triggered via script"
    }

    if os.path.exists(RETRAIN_LOG_PATH):
        with open(RETRAIN_LOG_PATH, "r") as f:
            retrain_log = json.load(f)
    else:
        retrain_log = []

    retrain_log.append(entry)

    with open(RETRAIN_LOG_PATH, "w") as f:
        json.dump(retrain_log, f, indent=2)

    print(f"\nRetrain event logged to {RETRAIN_LOG_PATH}")




def run_retrain(trigger="manual", label=None, description=None):
    print(f"\n{'='*50}")
    print(f"RETRAINING PIPELINE STARTED")
    print(f"Trigger: {trigger}")
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*50}\n")

    # Load old accuracy
    if not os.path.exists(BEST_METRICS_PATH):
        old_accuracy = 0.0
    else:
        with open(BEST_METRICS_PATH, "r") as f:
            old_metrics = json.load(f)
        old_accuracy = old_metrics["accuracy"]

    simulate_new_data()
    combine_data()

    print("\nRetraining DistilBERT on combined dataset...")
    new_accuracy, new_f1 = train(data_path=COMBINED_DATA_PATH)

    with open(BEST_METRICS_PATH, "r") as f:
        current_metrics = json.load(f)
    promoted = current_metrics["accuracy"] == new_accuracy

    # Auto labels
    if label is None:
        retrain_count = len(json.load(open(RETRAIN_LOG_PATH, "r"))) + 1 if os.path.exists(RETRAIN_LOG_PATH) else 1
        label = f"DistilBERT v{retrain_count}"
    
    if description is None:
        description = f"{'Manual' if trigger == 'manual' else 'Auto'} retrain with 500 additional samples"

    log_retrain_event(trigger, old_accuracy, new_accuracy, promoted, label, description)

    print(f"\n{'='*50}")
    print(f"RETRAINING COMPLETE")
    print(f"Old Accuracy : {old_accuracy:.4f}")
    print(f"New Accuracy : {new_accuracy:.4f}")
    print(f"Improvement  : {new_accuracy - old_accuracy:.4f}")
    print(f"Promoted     : {'YES ✅' if promoted else 'NO ❌'}")
    print(f"{'='*50}\n")

    return new_accuracy, promoted





if __name__ == "__main__":
    # Auto-generates labels and descriptions
    run_retrain(trigger="manual")
    
    # Or provide custom ones:
    # run_retrain(
    #     trigger="manual",
    #     label="Amazon dataset integration",
    #     description="Added 1000 Amazon product reviews to improve e-commerce sentiment"
    # )