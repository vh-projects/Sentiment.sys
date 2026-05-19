# preprocess.py

import pandas as pd
from datasets import load_dataset
import os

def load_and_prepare_data(save_path="data/reviews.csv", sample_size=5000):
    print("Downloading IMDB dataset...")
    dataset = load_dataset("imdb")

    # Convert to pandas
    train_df = pd.DataFrame(dataset["train"])
    test_df = pd.DataFrame(dataset["test"])

    # Combine both
    df = pd.concat([train_df, test_df], ignore_index=True)

    # Sample to keep it lightweight for now
    df = df.sample(n=sample_size, random_state=42).reset_index(drop=True)

    # Rename columns to be explicit
    df = df.rename(columns={"text": "review", "label": "sentiment"})
    # 0 = negative, 1 = positive

    # Basic cleaning
    df["review"] = df["review"].str.lower()
    df["review"] = df["review"].str.replace(r"<.*?>", "", regex=True)  # remove HTML tags
    df["review"] = df["review"].str.replace(r"[^a-z0-9\s]", "", regex=True)  # remove special chars
    df["review"] = df["review"].str.strip()

    # Save
    os.makedirs("data", exist_ok=True)
    df.to_csv(save_path, index=False)
    print(f"Saved {len(df)} reviews to {save_path}")
    print(f"Sentiment distribution:\n{df['sentiment'].value_counts()}")

    return df

if __name__ == "__main__":
    load_and_prepare_data()