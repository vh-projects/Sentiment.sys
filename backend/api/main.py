# # main.py

# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# import json
# import os
# import sys
# from datetime import datetime
# import torch
# from transformers import DistilBertTokenizer, DistilBertForSequenceClassification
# import re
# import shap
# import numpy as np

# sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# # Config
# MODEL_DIR = "models"
# BEST_METRICS_PATH = "models/best_metrics.json"
# DRIFT_LOG_PATH = "models/drift_log.json"
# RETRAIN_LOG_PATH = "models/retrain_log.json"

# app = FastAPI(
#     title="Sentiment ML System",
#     description="Production ML system with DistilBERT",
#     version="2.0.0"
# )

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Load model
# print("Loading DistilBERT model...")
# tokenizer = DistilBertTokenizer.from_pretrained(MODEL_DIR)
# model = DistilBertForSequenceClassification.from_pretrained(MODEL_DIR)
# model.eval()

# device = "cuda" if torch.cuda.is_available() else "cpu"
# model.to(device)
# print(f"✓ DistilBERT loaded on {device}")

# class ReviewRequest(BaseModel):
#     review: str

# class PredictionResponse(BaseModel):
#     sentiment: str
#     confidence: float
#     label: int
#     timestamp: str

# class ExplanationResponse(BaseModel):
#     sentiment: str
#     confidence: float
#     label: int
#     explanation: list
#     timestamp: str

# def preprocess_text(text):
#     text = text.lower()
#     text = re.sub(r"<.*?>", "", text)
#     text = re.sub(r"[^a-z0-9\s]", "", text)
#     return text.strip()

# @app.get("/")
# def root():
#     return {"status": "running", "message": "Sentiment ML System - DistilBERT"}

# @app.post("/predict", response_model=PredictionResponse)
# def predict(request: ReviewRequest):
#     if not request.review.strip():
#         raise HTTPException(status_code=400, detail="Review text cannot be empty")
    
#     try:
#         review = preprocess_text(request.review)
        
#         inputs = tokenizer(
#             review,
#             return_tensors="pt",
#             truncation=True,
#             max_length=256,
#             padding="max_length"
#         )
        
#         inputs = {k: v.to(device) for k, v in inputs.items()}
        
#         with torch.no_grad():
#             outputs = model(**inputs)
#             logits = outputs.logits
#             probabilities = torch.softmax(logits, dim=-1)
#             label = int(torch.argmax(probabilities, dim=-1).item())
#             confidence = float(probabilities[0][label].item())
        
#         sentiment = "Positive" if label == 1 else "Negative"
        
#         return PredictionResponse(
#             sentiment=sentiment,
#             confidence=round(confidence, 4),
#             label=label,
#             timestamp=datetime.now().strftime("%Y-%m-%d %H:%M:%S")
#         )
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# @app.get("/metrics")
# def get_metrics():
#     response = {}
    
#     if os.path.exists(BEST_METRICS_PATH):
#         with open(BEST_METRICS_PATH, "r") as f:
#             response["best_model"] = json.load(f)
#     else:
#         response["best_model"] = None
    
#     if os.path.exists(DRIFT_LOG_PATH):
#         with open(DRIFT_LOG_PATH, "r") as f:
#             response["drift_log"] = json.load(f)
#     else:
#         response["drift_log"] = []
    
#     if os.path.exists(RETRAIN_LOG_PATH):
#         with open(RETRAIN_LOG_PATH, "r") as f:
#             response["retrain_log"] = json.load(f)
#     else:
#         response["retrain_log"] = []
    
#     return response

# @app.get("/health")
# def health():
#     return {
#         "status": "healthy",
#         "model": "DistilBERT",
#         "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
#     }


# @app.post("/explain", response_model=ExplanationResponse)
# def explain(request: ReviewRequest):
#     if not request.review.strip():
#         raise HTTPException(status_code=400, detail="Review text cannot be empty")
    
#     try:
#         review = preprocess_text(request.review)
        
#         # Get prediction first
#         inputs = tokenizer(
#             review,
#             return_tensors="pt",
#             truncation=True,
#             max_length=256,
#             padding="max_length",
#             return_offsets_mapping=True
#         )
        
#         offset_mapping = inputs.pop("offset_mapping")[0]
#         inputs = {k: v.to(device) for k, v in inputs.items()}
        
#         with torch.no_grad():
#             outputs = model(**inputs)
#             logits = outputs.logits
#             probabilities = torch.softmax(logits, dim=-1)
#             label = int(torch.argmax(probabilities, dim=-1).item())
#             confidence = float(probabilities[0][label].item())
        
#         sentiment = "Positive" if label == 1 else "Negative"
        
#         # SHAP explanation
#         def model_predict(texts):
#             """Wrapper for SHAP"""
#             all_probs = []
#             for text in texts:
#                 text_clean = preprocess_text(text)
#                 inputs = tokenizer(
#                     text_clean,
#                     return_tensors="pt",
#                     truncation=True,
#                     max_length=256,
#                     padding="max_length"
#                 )
#                 inputs = {k: v.to(device) for k, v in inputs.items()}
                
#                 with torch.no_grad():
#                     outputs = model(**inputs)
#                     probs = torch.softmax(outputs.logits, dim=-1).cpu().numpy()[0]
#                     all_probs.append(probs)
            
#             return np.array(all_probs)
        
#         # Create explainer
#         explainer = shap.Explainer(model_predict, tokenizer)
        
#         # Get SHAP values
#         shap_values = explainer([review])
        
#         # Extract word impacts for the predicted class
#         tokens = tokenizer.tokenize(review)
#         token_impacts = shap_values.values[0, :, label]
        
#         # Map tokens back to words
#         word_impacts = []
#         current_word = ""
#         current_impact = 0.0
        
#         for i, (token, impact) in enumerate(zip(tokens, token_impacts)):
#             if token.startswith("##"):
#                 # Continuation of previous word
#                 current_word += token[2:]
#                 current_impact += impact
#             else:
#                 # New word
#                 if current_word:
#                     word_impacts.append({
#                         "word": current_word,
#                         "impact": round(float(current_impact), 4)
#                     })
#                 current_word = token
#                 current_impact = impact
        
#         # Add last word
#         if current_word:
#             word_impacts.append({
#                 "word": current_word,
#                 "impact": round(float(current_impact), 4)
#             })
        
#         # Filter out special tokens and very low impacts
#         word_impacts = [
#             w for w in word_impacts 
#             if w["word"] not in ["[CLS]", "[SEP]", "[PAD]"] and abs(w["impact"]) > 0.01
#         ]
        
#         return ExplanationResponse(
#             sentiment=sentiment,
#             confidence=round(confidence, 4),
#             label=label,
#             explanation=word_impacts,
#             timestamp=datetime.now().strftime("%Y-%m-%d %H:%M:%S")
#         )
    
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))













# from fastapi import FastAPI, HTTPException
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel
# import json, os, sys, re
# from datetime import datetime
# import torch
# import numpy as np
# from transformers import AutoTokenizer, AutoModelForSequenceClassification

# sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
# os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# # ── Config ────────────────────────────────────────────────────────────────────
# MODEL_DIR         = "models"
# BEST_METRICS_PATH = "models/best_metrics.json"

# LABEL_NAMES = [
#     "Strongly Negative", "Negative", "Neutral",
#     "Positive", "Strongly Positive"
# ]

# app = FastAPI(
#     title="Sentiment ML System",
#     description="Production ML system with DeBERTa-v3-small — 5 class sentiment",
#     version="3.0.0"
# )

# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["http://localhost:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # ── Load Model ────────────────────────────────────────────────────────────────
# print("Loading DeBERTa-v3-small...")
# tokenizer = AutoTokenizer.from_pretrained(MODEL_DIR)
# model     = AutoModelForSequenceClassification.from_pretrained(
#     MODEL_DIR,
#     num_labels=5,
#     torch_dtype=torch.float32,
# )
# model.eval()
# device = "cuda" if torch.cuda.is_available() else "cpu"
# model.to(device)
# print(f"✓ DeBERTa-v3-small loaded on {device}")


# # ── Schemas ───────────────────────────────────────────────────────────────────
# class ReviewRequest(BaseModel):
#     review: str

# class PredictionResponse(BaseModel):
#     sentiment:      str
#     confidence:     float
#     label:          int
#     all_scores:     dict     # all 5 class probabilities
#     flagged:        bool     # True if confidence < 0.6
#     timestamp:      str

# class ExplanationResponse(BaseModel):
#     sentiment:   str
#     confidence:  float
#     label:       int
#     all_scores:  dict
#     explanation: list
#     timestamp:   str


# # ── Helpers ───────────────────────────────────────────────────────────────────
# def preprocess_text(text: str) -> str:
#     text = re.sub(r"<.*?>", "", text)
#     text = re.sub(r"http\S+|www\.\S+", "", text)
#     text = re.sub(r"\s+", " ", text)
#     return text.strip()

# def run_inference(text: str):
#     """Core inference — returns label, confidence, all_scores."""
#     inputs = tokenizer(
#         text,
#         return_tensors="pt",
#         truncation=True,
#         max_length=128,
#         padding="max_length",
#     )
#     inputs = {k: v.to(device) for k, v in inputs.items()}

#     with torch.no_grad():
#         outputs      = model(**inputs)
#         probs        = torch.softmax(outputs.logits.float(), dim=-1)[0]
#         label        = int(torch.argmax(probs).item())
#         confidence   = float(probs[label].item())
#         all_scores   = {
#             LABEL_NAMES[i]: round(float(probs[i].item()), 4)
#             for i in range(5)
#         }

#     return label, confidence, all_scores


# # ── Endpoints ─────────────────────────────────────────────────────────────────
# @app.get("/")
# def root():
#     return {"status": "running", "model": "DeBERTa-v3-small", "version": "3.0.0"}

# @app.get("/health")
# def health():
#     return {
#         "status":    "healthy",
#         "model":     "DeBERTa-v3-small",
#         "device":    device,
#         "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
#     }

# @app.post("/predict", response_model=PredictionResponse)
# def predict(request: ReviewRequest):
#     if not request.review.strip():
#         raise HTTPException(status_code=400, detail="Review text cannot be empty")
#     try:
#         text              = preprocess_text(request.review)
#         label, conf, scores = run_inference(text)
#         return PredictionResponse(
#             sentiment  = LABEL_NAMES[label],
#             confidence = round(conf, 4),
#             label      = label,
#             all_scores = scores,
#             flagged    = conf < 0.6,
#             timestamp  = datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
#         )
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))

# @app.get("/metrics")
# def get_metrics():
#     if not os.path.exists(BEST_METRICS_PATH):
#         raise HTTPException(status_code=404, detail="best_metrics.json not found")
#     with open(BEST_METRICS_PATH, "r") as f:
#         metrics = json.load(f)
#     return {"best_model": metrics}

# @app.post("/explain", response_model=ExplanationResponse)
# def explain(request: ReviewRequest):
#     if not request.review.strip():
#         raise HTTPException(status_code=400, detail="Review text cannot be empty")
#     try:
#         text              = preprocess_text(request.review)
#         label, conf, scores = run_inference(text)

#         # Token-level attribution via gradient saliency
#         # Much faster than SHAP, no extra dependencies
#         inputs = tokenizer(
#             text,
#             return_tensors="pt",
#             truncation=True,
#             max_length=128,
#             padding="max_length",
#         )
#         inputs    = {k: v.to(device) for k, v in inputs.items()}
#         input_ids = inputs["input_ids"][0]

#         # Get embeddings with grad
#         model.zero_grad()
#         embeddings = model.deberta.embeddings.word_embeddings(input_ids.unsqueeze(0))
#         embeddings.retain_grad()

#         outputs = model(
#             inputs_embeds  = embeddings,
#             attention_mask = inputs["attention_mask"],
#         )
#         score = torch.softmax(outputs.logits.float(), dim=-1)[0][label]
#         score.backward()

#         # L2 norm of gradient as importance
#         grads      = embeddings.grad[0].norm(dim=-1).detach().cpu().numpy()
#         tokens     = tokenizer.convert_ids_to_tokens(input_ids.cpu().numpy())

#         word_impacts = []
#         current_word, current_score = "", 0.0

#         for token, grad_val in zip(tokens, grads):
#             if token in ["[CLS]","[SEP]","[PAD]","<s>","</s>","<pad>"]:
#                 continue
#             clean = token.replace("▁", "").replace("##", "")
#             if token.startswith("▁") or not word_impacts:
#                 if current_word:
#                     word_impacts.append({
#                         "word":   current_word,
#                         "impact": round(float(current_score), 4),
#                     })
#                 current_word  = clean
#                 current_score = float(grad_val)
#             else:
#                 current_word  += clean
#                 current_score += float(grad_val)

#         if current_word:
#             word_impacts.append({
#                 "word":   current_word,
#                 "impact": round(float(current_score), 4),
#             })

#         # Normalize impacts 0-1 and keep top 15
#         if word_impacts:
#             max_val = max(w["impact"] for w in word_impacts) or 1
#             for w in word_impacts:
#                 w["impact"] = round(w["impact"] / max_val, 4)
#             word_impacts = sorted(word_impacts, key=lambda x: x["impact"], reverse=True)[:15]

#         return ExplanationResponse(
#             sentiment   = LABEL_NAMES[label],
#             confidence  = round(conf, 4),
#             label       = label,
#             all_scores  = scores,
#             explanation = word_impacts,
#             timestamp   = datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
#         )
#     except Exception as e:
#         raise HTTPException(status_code=500, detail=str(e))









from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json, os, sys, re
from datetime import datetime
import torch
import numpy as np
from transformers import AutoTokenizer, AutoModelForSequenceClassification

sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

MODEL_DIR         = "models"
BEST_METRICS_PATH = "models/best_metrics.json"

LABEL_NAMES = [
    "Strongly Negative", "Negative", "Neutral",
    "Positive", "Strongly Positive"
]

# per-class colors sent to frontend
LABEL_COLORS = ["#66101f", "#855a5c", "#8a8e91", "#7ab893", "#4a7c59"]

app = FastAPI(title="Sentiment ML System", version="3.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("Loading DeBERTa-v3-small...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_DIR)
model     = AutoModelForSequenceClassification.from_pretrained(
    MODEL_DIR,
    num_labels=5,
    torch_dtype=torch.float32,
).float()
model.eval()
device = "cuda" if torch.cuda.is_available() else "cpu"
model.to(device)
print(f"✓ DeBERTa-v3-small loaded on {device}")


class ReviewRequest(BaseModel):
    review: str

class PredictionResponse(BaseModel):
    sentiment:  str
    confidence: float
    label:      int
    all_scores: dict
    flagged:    bool
    color:      str
    timestamp:  str

class ExplanationResponse(BaseModel):
    sentiment:   str
    confidence:  float
    label:       int
    all_scores:  dict
    color:       str
    explanation: list
    timestamp:   str


def preprocess_text(text: str) -> str:
    text = re.sub(r"<.*?>", "", text)
    text = re.sub(r"http\S+|www\.\S+", "", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()

def run_inference(text: str):
    inputs = tokenizer(
        text, return_tensors="pt",
        truncation=True, 
        # max_length=128, 
        # padding="max_length",
        padding=True
    )
    inputs = {k: v.to(device) for k, v in inputs.items()}
    with torch.no_grad():
        outputs    = model(**inputs)
        probs      = torch.softmax(outputs.logits.float(), dim=-1)[0]
        label      = int(torch.argmax(probs).item())
        confidence = float(probs[label].item())
        all_scores = {LABEL_NAMES[i]: round(float(probs[i].item()), 4) for i in range(5)}
    return label, confidence, all_scores


@app.get("/")
def root():
    return {"status": "running", "model": "DeBERTa-v3-small", "version": "3.0.0"}

@app.get("/health")
def health():
    return {
        "status":    "healthy",
        "model":     "DeBERTa-v3-small",
        "device":    device,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
    }

@app.post("/predict", response_model=PredictionResponse)
def predict(request: ReviewRequest):
    if not request.review.strip():
        raise HTTPException(status_code=400, detail="Review text cannot be empty")
    try:
        # text                   = preprocess_text(request.review)
        text                   = request.review
        label, conf, scores    = run_inference(text)
        return PredictionResponse(
            sentiment  = LABEL_NAMES[label],
            confidence = round(conf, 4),
            label      = label,
            all_scores = scores,
            flagged    = conf < 0.6,
            color      = LABEL_COLORS[label],
            timestamp  = datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/metrics")
def get_metrics():
    if not os.path.exists(BEST_METRICS_PATH):
        raise HTTPException(status_code=404, detail="best_metrics.json not found")
    with open(BEST_METRICS_PATH) as f:
        return {"best_model": json.load(f)}

@app.post("/explain", response_model=ExplanationResponse)
def explain(request: ReviewRequest):
    if not request.review.strip():
        raise HTTPException(status_code=400, detail="Review text cannot be empty")
    try:
        # text                = preprocess_text(request.review)
        text                = request.review
        label, conf, scores = run_inference(text)

        inputs    = tokenizer(
            text, return_tensors="pt",
            truncation=True,
            # max_length=128,
            # padding="max_length",
            padding=True
        )
        inputs    = {k: v.to(device) for k, v in inputs.items()}
        input_ids = inputs["input_ids"][0]

        model.zero_grad()
        embeddings = model.deberta.embeddings.word_embeddings(input_ids.unsqueeze(0))
        embeddings.retain_grad()

        out   = model(inputs_embeds=embeddings, attention_mask=inputs["attention_mask"])
        score = torch.softmax(out.logits.float(), dim=-1)[0][label]
        score.backward()

        grads  = embeddings.grad[0].norm(dim=-1).detach().cpu().numpy()
        tokens = tokenizer.convert_ids_to_tokens(input_ids.cpu().numpy())

        word_impacts, current_word, current_score = [], "", 0.0
        for token, grad_val in zip(tokens, grads):
            if token in ["[CLS]","[SEP]","[PAD]","<s>","</s>","<pad>"]:
                continue
            clean = token.replace("▁","").replace("##","")
            if token.startswith("▁") or not word_impacts:
                if current_word:
                    word_impacts.append({"word": current_word, "impact": round(float(current_score), 4)})
                current_word, current_score = clean, float(grad_val)
            else:
                current_word  += clean
                current_score += float(grad_val)
        if current_word:
            word_impacts.append({"word": current_word, "impact": round(float(current_score), 4)})

        if word_impacts:
            max_val = max(w["impact"] for w in word_impacts) or 1
            for w in word_impacts:
                w["impact"] = round(w["impact"] / max_val, 4)
            word_impacts = sorted(word_impacts, key=lambda x: x["impact"], reverse=True)[:15]

        return ExplanationResponse(
            sentiment   = LABEL_NAMES[label],
            confidence  = round(conf, 4),
            label       = label,
            all_scores  = scores,
            color       = LABEL_COLORS[label],
            explanation = word_impacts,
            timestamp   = datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))