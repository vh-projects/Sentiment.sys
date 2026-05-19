import schedule
import time
import json
import os
from datetime import datetime
# from backend.src.drift import check_drift
# from backend.src.retrain import run_retrain

from drift import check_drift
from retrain import run_retrain



# Config
DRIFT_CHECK_INTERVAL_HOURS = 6   # check for drift every 6 hours
RETRAIN_LOG_PATH = "models/retrain_log.json"

def log_scheduler_event(event_type, message):
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print(f"[{timestamp}] [{event_type}] {message}")

def drift_check_job():
    log_scheduler_event("SCHEDULER", "Running scheduled drift check...")

    try:
        drift_detected = check_drift()

        if drift_detected:
            log_scheduler_event("DRIFT", "Drift detected. Triggering automatic retraining...")
            new_accuracy, promoted = run_retrain(
                trigger="auto_drift_detected",
                label="Drift Recovery",
                description="Auto. retrain by drift detection threshold breach")

            if promoted:
                log_scheduler_event("RETRAIN", f"New model promoted. Accuracy: {new_accuracy:.4f}")
            else:
                log_scheduler_event("RETRAIN", f"New model not better. Keeping existing model.")
        else:
            log_scheduler_event("DRIFT", "No drift detected. Model is stable.")

    except Exception as e:
        log_scheduler_event("ERROR", f"Scheduler job failed: {str(e)}")

def run_scheduler():
    print(f"\n{'='*50}")
    print(f"SCHEDULER STARTED")
    print(f"Drift check every {DRIFT_CHECK_INTERVAL_HOURS} hours")
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"{'='*50}\n")

    # Schedule drift check
    # schedule.every(DRIFT_CHECK_INTERVAL_HOURS).hours.do(drift_check_job)

    schedule.every(3).minutes.do(drift_check_job)


    # Also run one immediately on startup so you don't wait 6 hours to test
    log_scheduler_event("SCHEDULER", "Running initial drift check on startup...")
    drift_check_job()

    # Keep running
    while True:
        try:
            schedule.run_pending()
            time.sleep(60)
        except KeyboardInterrupt:
            print(f"\n[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] [SCHEDULER] Scheduler stopped by user.")
            break
        
if __name__ == "__main__":
    run_scheduler()