# Trustify — Fake Review Detector

> Trustify is a small research/demo project that detects likely fake restaurant reviews using a fine-tuned DistilBERT classifier and a light browser extension for quick inspection.

## Features

- DistilBERT binary classifier (fake vs genuine)
- Flask prediction API (see `app.ipynb`)
- Simple Chrome/Edge extension (`FakeReviewDetectorExtension`) for quick review analysis
- Notebooks for training, evaluation and prediction/export (`improved.ipynb`, `improved2.ipynb`, `Testing.ipynb`)

## Repo layout

- `app.ipynb` — Flask API server notebook (prediction, explainability helpers, counterfactual generator).
- `improved.ipynb`, `improved2.ipynb` — model training and evaluation notebooks (DistilBERT fine-tuning, tokenization, metrics, saving model/tokenizer).
- `Testing.ipynb` — examples for loading classical ML models, running batch predictions, and visualizations.
- `fake_review_distilbert_model2/`, `fake_review_distilbert_tokenizer2/` — exported fine-tuned model and tokenizer (used by the Flask app).
- `FakeReviewDetectorExtension/` — browser extension (popup.html, popup.js, style.css) that posts review text to the local API endpoint.

> Note: Large model files and datasets are ignored by `.gitignore`.

## Quick start (local)

1. Create a Python environment and install required packages (example):

```bash
python -m venv .venv
.venv\Scripts\activate  # Windows
pip install -U pip
pip install flask transformers torch datasets evaluate scikit-learn pandas joblib seaborn matplotlib wordcloud
```

2. Run the prediction server

- Option A (recommended): extract the Flask cells from `app.ipynb` into `app.py` and run:

```bash
python app.py
```

- Option B: run the notebook `app.ipynb` and execute the server cell (ensures model paths `fake_review_distilbert_model2` and tokenizer are present).

3. Test the API

```bash
curl -X POST http://127.0.0.1:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"review": "The food was amazing and service was outstanding!"}'
```

Or using Python `requests`:

```python
import requests
resp = requests.post('http://127.0.0.1:5000/predict', json={'review': 'Terrible food and rude staff'})
print(resp.json())
```

The API returns JSON with `prediction`, `confidence`, `important_words` (explainability), and `counterfactual` (minimal edit that flips the label if found).

## Browser extension (local)

1. Open Chrome or Edge and go to `chrome://extensions` (or `edge://extensions`).
2. Enable "Developer mode" and click "Load unpacked".
3. Select the `FakeReviewDetectorExtension` folder.

The popup sends POST requests to `http://127.0.0.1:5000/predict` by default. If you deploy the Flask app elsewhere, update the URL in `FakeReviewDetectorExtension/popup.js`.

## Notebooks and model artifacts

- Use `improved.ipynb` / `improved2.ipynb` to reproduce training and evaluation.
- Models and tokenizers are saved using `model.save_pretrained(...)` and `tokenizer.save_pretrained(...)`. Example folders in this repo: `fake_review_distilbert_model2/`, `fake_review_distilbert_tokenizer2/`.
- Some experiments also save joblib pickles (e.g., `fake_review_dl_model2.pkl` or vectorizers) — check the notebooks for details.

## Notes and tips

- GPU recommended for training; CPU is fine for inference with smaller workloads.
- The explainability in the notebook and API is a simple heuristic (attention averaging and token ablation counterfactuals) and should not be treated as rigorous feature attribution for production use.

## Contributing

Contributions, issues, and feature requests are welcome. Please open a GitHub issue or submit a pull request. Add a `LICENSE` file if you want a specific license (MIT suggested).

## Acknowledgements

Built with Hugging Face Transformers, PyTorch and scikit-learn. Inspired by practical explainability and small research demos.

---

If you'd like, I can also:

- extract a runnable `app.py` from `app.ipynb`,
- add a `requirements.txt`, and
- add a simple `README` link from `FakeReviewDetectorExtension/manifest.json` to point users to the server.
