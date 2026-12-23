#!/usr/bin/env bash
set -euo pipefail

BUCKET="gs://jenceo-admin.firebasestorage.app"
CORS_FILE="storage-cors.json"

if ! command -v gsutil >/dev/null 2>&1; then
  echo "gsutil is not available. Run this script in Google Cloud Console Cloud Shell, where gsutil is preinstalled."
  exit 1
fi

if [[ ! -f "$CORS_FILE" ]]; then
  echo "Missing $CORS_FILE. Keep it in the same folder as this script."
  exit 1
fi

gsutil cors set "$CORS_FILE" "$BUCKET"
echo "Applied CORS configuration. Current bucket CORS:"
gsutil cors get "$BUCKET"
