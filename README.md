# 🤖 Real-Time Code Review Assistant (CodeLlama, Gradio)
  
> Built by Vedant

## 🚀 Overview
Live code review app for Python & JavaScript, built with Gradio and CodeLlama LLM.  
Detects bugs, suggests improvements, and explains code in plain English.

## 🔥 Features
- Bug detection, security feedback, best-practices tips
- Improvement suggestions and side-by-side comparison
- Easy extension for other languages

## ⚠️ Limitations
- **Model Used:** CodeLlama-7B-Instruct  
- *Note:* In some cases, the CodeLlama model may hallucinate—i.e., reference or analyze functions not present in the code. Prompt design and parameter tuning can reduce but may not eliminate hallucination (see Issues section for mitigation tips).

## 🛠️ Usage

1. Clone repo
2. Install dependencies  
    `pip install -r requirements.txt`
3. Run  
    `python app.py`
4. Paste code or load examples. Click **Review Code**.

## 📁 Folder Structure
├── app.py # Main app code
├── requirements.txt
├── README.md
├── examples/
│ ├── python_bug.py
│ ├── python_quality.py
│ └── js_bug.js
├── assets/
│ └── screenshots


## 🧪 Example Snippets
See `examples/` for test cases:
- Python - Division by zero
- Python - Inefficient loop
- JavaScript - XSS bug

## 🤖 Model
- CodeLlama-7B-Instruct (HuggingFace: `codellama/CodeLlama-7b-Instruct-hf`)
- Backend: HuggingFace Transformers, BitsAndBytes (4-bit), PyTorch

## 📸 Screenshots
![UI Example](assets/ui_screenshot1.png)
![UI Example](assets/ui_screenshot2.png)
![Code Review Example](assets/code_review1.png)
![Code Review Example](assets/code_review2.png)

## 📜 License
MIT

## 🙏 Credits
- Meta AI (CodeLlama)
- Gradio Team
- HuggingFace

## 📬 Contact
[vedantwedhane@gmail.com]
