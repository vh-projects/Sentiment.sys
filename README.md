# <img width="30" height="30" alt="image" src="https://github.com/user-attachments/assets/7cd9cb3a-fa9f-45a3-bfcf-26cf4c68af4d" /> Sentiment.sys

Your production-grade sentiment analysis engine — fine-tuned DistilBERT model that understands context, learns from feedback, and tracks performance across every iteration.



![Python](https://img.shields.io/badge/Python-3.9+-3776ab?style=flat-square)  ![DistilBERT](https://img.shields.io/badge/DistilBERT-HuggingFace-FFD21E?style=flat-square) ![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-009688?style=flat-square)  ![MLflow](https://img.shields.io/badge/MLflow-Tracking-0194E2?style=flat-square)  ![PyTorch](https://img.shields.io/badge/PyTorch-latest-EE4C2C?style=flat-square)

## What It Does

Sentiment.sys transforms raw text into precise sentiment predictions. Upload reviews, tweets, or customer feedback — the model classifies each input as positive or negative with 92.2% accuracy. Unlike generic pre-trained models, this DistilBERT has been fine-tuned on 5,000 stratified IMDB reviews and trained with continuous monitoring, ensuring every prediction is calibrated to real-world data.

Under the hood, MLflow tracks every training run's hyperparameters and evaluation metrics, enabling reproducible experiments and automatic promotion of the best-performing models. With built-in checkpointing and early stopping, the training pipeline prevents overfitting while capturing peak performance.

## Architecture

### The Training Pipeline

Every training session flows through a structured pipeline that balances learning with generalization:

```
Raw Dataset (IMDB Reviews)
    │
    ▼
┌──────────────────┐
│  Data Loading    │  (5,000 stratified reviews)
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Tokenization    │  (DistilBERT tokenizer)
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Model Training  │  (with early stopping)
└────────┬─────────┘
         │
         ├──► MLflow Tracking
         │    ├─ Hyperparameters
         │    ├─ Loss curves
         │    └─ Metrics (Accuracy, F1, Precision, Recall)
         │
         ▼
┌──────────────────┐
│  Best Checkpoint │  (92.2% accuracy, F1: 0.922)
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  Model Registry  │  (MLflow promotion)
└──────────────────┘
```

### Model Components

| Component | Details |
|-----------|---------|
| **Base Model** | distilbert-base-uncased |
| **Fine-tuning Dataset** | 5,000 stratified IMDB reviews |
| **Accuracy** | 92.2% |
| **F1 Score** | 0.922 |
| **Training Strategy** | Early stopping + best-model checkpointing |
| **Optimization** | AdamW with learning rate scheduling |
| **Experiment Tracking** | MLflow with run comparison & model promotion |

### Training State Flow

The training pipeline maintains a stateful process that prevents redundant computation:

| Stage | Description |
|-------|-------------|
| **Data Preparation** | Load, shuffle, stratify, and split IMDB reviews |
| **Tokenization** | Convert text to token IDs with padding and attention masks |
| **Model Init** | Load DistilBERT and attach classification head |
| **Training Loop** | Batched gradient updates with validation checks every epoch |
| **Early Stopping** | Monitor validation loss; stop if no improvement for N epochs |
| **Checkpoint Save** | Persist best model when validation F1 peaks |
| **MLflow Log** | Record hyperparams, metrics, artifacts, and model version |
| **Inference Ready** | Best checkpoint promoted to production |

## Features

**Stratified Dataset** — Training split maintains original class distribution across train/validation/test sets, preventing bias.

**Hyperparameter Tracking** — Every run logs learning rate, batch size, epochs, and dropout values to MLflow for reproducible results.

**Early Stopping** — Monitors validation loss and halts training early if performance plateaus, saving compute and preventing overfitting.

**Best Model Checkpointing** — Automatically saves the model configuration and weights at peak validation F1 score, not just the final epoch.

**MLflow Integration** — Complete experiment management with run comparison, artifact storage, and model registry for version control.

**Evaluation Metrics** — Reports accuracy, F1 score, precision, recall, and confusion matrix for both development and final testing.

**Production-Ready Inference** — Load the best checkpoint and classify new text in under 100ms per sample.

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Language** | Python 3.9+ |
| **ML Framework** | PyTorch |
| **Model Architecture** | DistilBERT (HuggingFace Transformers) |
| **Experiment Tracking** | MLflow |
| **API** | FastAPI (optional inference server) |
| **Data Processing** | Pandas, NumPy, Scikit-learn |
| **Tokenization** | HuggingFace Tokenizers |
| **Deployment** | HuggingFace Hub, Docker |

## Project Structure

```
sentiment.sys/
├── backend/
│   ├── api/
│   │   └── routes.py           # FastAPI inference endpoints
│   ├── data/
│   │   ├── imdb_reviews.csv    # Training dataset
│   │   └── preprocessing.py    # Data loading & stratification
│   ├── models/
│   │   ├── distilbert_checkpoints/  # Saved model snapshots
│   │   ├── best_metrics.json        # Peak validation metrics
│   │   ├── config.json              # Model hyperparameters
│   │   ├── model.safetensors        # Model
│   │   ├── retrain_log.json         # Training history
│   │   ├── tokenizer_config.json    # Tokenizer settings
│   │   └── tokenizer.json           # Vocabulary & token mappings
│   ├── src/
│   │   ├── model.py           # DistilBERT classifier definition
│   │   ├── trainer.py         # Training loop with early stopping
│   │   ├── evaluator.py       # Metrics computation
│   │   └── inference.py       # Prediction pipeline
│   ├── .gitignore
│   ├── mlflow.db              # MLflow tracking database
│   └── requirements.txt        # Python dependencies
├── frontend/
│   ├── src/
│   │   └── App.jsx           # Sentiment analysis UI
│   ├── public/
│   ├── node_modules/
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
└── README.md
```

## Getting Started

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

#### Train the Model

```bash
python src/trainer.py
```

This will:
1. Load and stratify the IMDB dataset
2. Fine-tune DistilBERT with early stopping
3. Save the best checkpoint to `models/distilbert_checkpoints/`
4. Log all metrics and hyperparameters to MLflow
5. Generate `best_metrics.json` with validation results

#### View MLflow Dashboard

```bash
mlflow ui
```

Then navigate to `http://localhost:5000` to compare runs, inspect hyperparameters, and promote models.

#### Run Inference Server

```bash
uvicorn api.routes:app --reload
```

Send a POST request to classify new text:

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "This movie was absolutely fantastic!"}'
```

Response:
```json
{
  "text": "This movie was absolutely fantastic!",
  "sentiment": "positive",
  "confidence": 0.9847
}
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The UI will open at `http://localhost:5173`. Paste or type reviews to see real-time sentiment predictions.

## Environment Variables

Create a `.env` file in `backend/` if using cloud MLflow or external services:

```env
# MLflow
MLFLOW_TRACKING_URI=http://localhost:5000
MLFLOW_EXPERIMENT_NAME=sentiment-analysis

# HuggingFace (for model uploads)
HF_API_TOKEN=your_huggingface_token

# Model Config
MODEL_NAME=distilbert-base-uncased
BATCH_SIZE=32
LEARNING_RATE=2e-5
EPOCHS=10
EARLY_STOPPING_PATIENCE=3
```

## Performance

| Metric | Value |
|--------|-------|
| Accuracy | 92.2% |
| F1 Score (weighted) | 0.922 |
| Precision | 0.918 |
| Recall | 0.927 |
| Inference Latency | ~85ms per sample |
| Model Size | 268 MB (DistilBERT) |

## Why This Approach

Most sentiment analysis deployments use pre-trained models off-the-shelf, sacrificing accuracy for convenience. Sentiment.sys invests in fine-tuning on domain-specific data (IMDB reviews) to achieve production-grade accuracy (92.2%). 

The MLflow integration ensures every training decision is logged and reproducible — no more wondering which hyperparameters produced the best model. Early stopping and checkpointing prevent wasted compute and overfitting. And the stratified dataset guarantees balanced learning across both sentiment classes.

## Next Steps

- **Ensemble Models** — Combine DistilBERT with RoBERTa or ALBERT for even higher accuracy
- **Aspect-Based Sentiment** — Identify which features users love or hate
- **Multi-Language Support** — Extend to non-English reviews with multilingual BERT
- **Active Learning** — Prioritize labeling uncertain predictions to improve the model
- **A/B Testing** — Deploy multiple model versions and measure production performance
