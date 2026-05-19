# sentimeng.sys
import pandas as pd
import torch
import mlflow
import mlflow.pytorch
from transformers import (
    DistilBertTokenizer,
    DistilBertForSequenceClassification,
    Trainer,
    TrainingArguments,
    EarlyStoppingCallback
)
from datasets import Dataset
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, f1_score, classification_report
import os
import json
from datetime import datetime
import numpy as np

# Always resolve paths relative to project root
ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Config
DATA_PATH = os.path.join(ROOT_DIR, "data/reviews.csv")

MODEL_DIR = os.path.join(ROOT_DIR, "models")


BEST_METRICS_PATH = os.path.join(ROOT_DIR, "models/best_metrics.json")

MLFLOW_EXPERIMENT = "sentiment-analysis"

mlflow.set_tracking_uri(f"sqlite:///{os.path.join(ROOT_DIR, 'mlflow.db')}")

# Check GPU
device = "cuda" if torch.cuda.is_available() else "cpu"
print(f"Using device: {device}")

def compute_metrics(eval_pred):
    """Compute accuracy and F1 during training"""
    logits, labels = eval_pred
    predictions = np.argmax(logits, axis=-1)
    acc = accuracy_score(labels, predictions)
    f1 = f1_score(labels, predictions, average="weighted")
    return {"accuracy": acc, "f1": f1}

def train(data_path=DATA_PATH, epochs=4, batch_size=16):
    print("="*60)
    print("DISTILBERT FINE-TUNING")
    print("="*60)
    
    # Load data
    print("\nLoading data...")
    df = pd.read_csv(data_path)
    
    # Split
    train_df, test_df = train_test_split(
        df, test_size=0.2, random_state=42, stratify=df["sentiment"]
    )
    
    print(f"Train: {len(train_df)} | Test: {len(test_df)}")
    
    # Convert to HuggingFace Dataset
    train_dataset = Dataset.from_pandas(train_df[["review", "sentiment"]])
    test_dataset = Dataset.from_pandas(test_df[["review", "sentiment"]])
    
    # Load tokenizer
    print("\nLoading DistilBERT tokenizer...")
    tokenizer = DistilBertTokenizer.from_pretrained("distilbert-base-uncased")
    
    # Tokenize
    def tokenize_function(examples):
        return tokenizer(
            examples["review"],
            padding="max_length",
            truncation=True,
            max_length=256  # shorter for speed, increase to 256 for better accuracy
        )
    
    print("Tokenizing dataset...")
    train_dataset = train_dataset.map(tokenize_function, batched=True)
    test_dataset = test_dataset.map(tokenize_function, batched=True)
    
    # Rename label column
    train_dataset = train_dataset.rename_column("sentiment", "labels")
    test_dataset = test_dataset.rename_column("sentiment", "labels")
    
    # Set format
    train_dataset.set_format("torch", columns=["input_ids", "attention_mask", "labels"])
    test_dataset.set_format("torch", columns=["input_ids", "attention_mask", "labels"])
    
    # Load model
    print("\nLoading DistilBERT model...")
    model = DistilBertForSequenceClassification.from_pretrained(
        "distilbert-base-uncased",
        num_labels=2
    )
    model.to(device)
    
    # Training arguments
    training_args = TrainingArguments(
        output_dir=os.path.join(ROOT_DIR, "models/distilbert_checkpoints"),
        eval_strategy="epoch",
        save_strategy="epoch",
        learning_rate=2e-5,
        per_device_train_batch_size=batch_size,
        per_device_eval_batch_size=batch_size,
        num_train_epochs=epochs,
        weight_decay=0.01,
        load_best_model_at_end=True,
        metric_for_best_model="accuracy",
        push_to_hub=False,
        logging_steps=50,
        fp16=True if device == "cuda" else False,  # Mixed precision for GPU
    )
    
    # Trainer
    trainer = Trainer(
        model=model,
        args=training_args,
        train_dataset=train_dataset,
        eval_dataset=test_dataset,
        # tokenizer=tokenizer,
        compute_metrics=compute_metrics,
        callbacks=[EarlyStoppingCallback(early_stopping_patience=1)]
    )
    
    # MLflow tracking
    mlflow.set_experiment(MLFLOW_EXPERIMENT)
    
    with mlflow.start_run(run_name=f"distilbert_{datetime.now().strftime('%Y%m%d_%H%M%S')}"):
        # Log params
        mlflow.log_param("model_type", "DistilBERT")
        mlflow.log_param("base_model", "distilbert-base-uncased")
        mlflow.log_param("max_length", 128)
        mlflow.log_param("epochs", epochs)
        mlflow.log_param("batch_size", batch_size)
        mlflow.log_param("learning_rate", 2e-5)
        mlflow.log_param("train_size", len(train_df))
        mlflow.log_param("test_size", len(test_df))
        mlflow.log_param("device", device)
        mlflow.log_param("timestamp", datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
        
        # Train
        print("\nStarting training...")
        print("This will take 2-3 minutes on GPU, 10-15 minutes on CPU\n")
        
        trainer.train()
        
        # Evaluate
        print("\nEvaluating on test set...")
        eval_results = trainer.evaluate()
        
        accuracy = eval_results["eval_accuracy"]
        f1 = eval_results["eval_f1"]
        
        print(f"\nResults:")
        print(f"Accuracy : {accuracy:.4f}")
        print(f"F1 Score : {f1:.4f}")
        
        # Get predictions for classification report
        predictions = trainer.predict(test_dataset)
        preds = np.argmax(predictions.predictions, axis=-1)
        
        print(f"\nClassification Report:")
        print(classification_report(test_df["sentiment"], preds, target_names=["Negative", "Positive"]))
        
        # Log metrics
        mlflow.log_metric("accuracy", accuracy)
        mlflow.log_metric("f1_score", f1)
        
        # Save model
        print("\nSaving model...")
        os.makedirs(MODEL_DIR, exist_ok=True)
        trainer.save_model(MODEL_DIR)
        tokenizer.save_pretrained(MODEL_DIR)
        
        run_id = mlflow.active_run().info.run_id
        print(f"\nMLflow Run ID: {run_id}")
    
    # Compare with best model and save if better
    new_metrics = {"accuracy": accuracy, "f1_score": f1, "run_id": run_id, "model_type": "distilbert"}
    
    if os.path.exists(BEST_METRICS_PATH):
        with open(BEST_METRICS_PATH, "r") as f:
            best_metrics = json.load(f)
        
        if accuracy > best_metrics["accuracy"]:
            print(f"\n✓ New model is better! ({accuracy:.4f} > {best_metrics['accuracy']:.4f})")
            print("Promoting new model as best model...")
            with open(BEST_METRICS_PATH, "w") as f:
                json.dump(new_metrics, f, indent=2)
        else:
            print(f"\n— Existing model is still better. ({best_metrics['accuracy']:.4f} >= {accuracy:.4f})")
            print("Keeping existing best model.")
    else:
        print("\n✓ First training run. Saving as best model.")
        with open(BEST_METRICS_PATH, "w") as f:
            json.dump(new_metrics, f, indent=2)
    
    print("\nTraining complete!")
    return accuracy, f1

if __name__ == "__main__":
    train()