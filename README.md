# Research-Grade AI Dermatology Copilot

A comprehensive, production-ready AI Copilot for dermatology, designed to assist clinicians in skin lesion screening, melanoma detection, differential diagnosis, risk assessment, and clinical report generation.

## 🚀 Features

- **Multi-Class Classification**: Utilizes ensemble models (ViT, Swin, ConvNeXt, EfficientNet) for highly accurate dermatological condition classification.
- **Lesion Segmentation**: Generates precise boundaries and morphological measurements using U-Net++ and DeepLabV3+.
- **Explainable AI (XAI)**: Heatmaps and feature importance (Grad-CAM, SHAP) to explain model decisions clinically.
- **Risk Assessment Engine**: Computes malignancy probability and progression risk.
- **Automated Report Generation**: Uses LLMs to generate structured clinical reports.
- **Modern Web Interface**: Premium React + Vite frontend with TailwindCSS and dynamic visualizations.
- **Scalable Infrastructure**: Containerized with Docker and ready for Kubernetes deployment.

## 📂 Project Structure

- `/frontend` - React + Vite + TailwindCSS SPA
- `/backend` - FastAPI Python API Server
- `/models` - PyTorch Model Architectures and XAI Hooks
- `/mlops` - Data Pipelines and Training Scripts
- `/deployment` - Docker Compose and K8s Manifests
- `/research` - Documentation and Paper Drafts

## 🛠️ Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 18+ (for local frontend dev)
- Python 3.10+ (for local backend dev)

### Running with Docker (Recommended)
You can easily spin up the entire application using Docker Compose:

```bash
cd deployment
docker-compose up --build
```
- **Frontend UI**: http://localhost
- **Backend API**: http://localhost:8000

## 🔬 Research & Evaluation
This system is designed to support research publications. Evaluation metrics include accuracy, precision, PR-AUC, Dice Score, and Expected Calibration Error. 

Targeted venues: *Nature Digital Medicine*, *MICCAI*, *ISBI*, *IEEE TMI*.

Built by Ananthapadmanabhan 

