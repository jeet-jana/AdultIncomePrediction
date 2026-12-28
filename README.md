# Adult Income Prediction | Machine Learning + FastAPI

A Machine Learning web application that predicts whether an individual's annual income is **greater than $50K or less than/equal to $50K** based on demographic and employment-related information.

The project combines data preprocessing, exploratory data analysis, feature engineering, model training, evaluation, and deployment through a FastAPI backend with a web frontend.

<p align="center">
  <a href="https://adult-income-prediction.vercel.app/#predict">
    <img src="https://img.shields.io/badge/Live%20Demo-Try%20Now-orange?style=for-the-badge" alt="Live Demo">
  </a>
  <a href="https://nbviewer.org/github/jeet-jana/AdultIncomePrediction/blob/main/Notebook/Practice_project.ipynb">
    <img src="https://img.shields.io/badge/Jupyter-View%20Notebook-F37626?style=for-the-badge&logo=jupyter&logoColor=white" alt="View Notebook">
  </a>
  <a href="https://github.com/jeet-jana/AdultIncomePrediction">
    <img src="https://img.shields.io/badge/GitHub-Source%20Code-black?style=for-the-badge&logo=github" alt="GitHub">
  </a>
</p>

---

## 🚀 Live Application

**Try the application:** [Adult Income Prediction](https://adult-income-prediction.vercel.app/#predict)

**Explore the complete ML notebook (including code, visualizations and outputs):** [View on NBViewer](https://nbviewer.org/github/jeet-jana/AdultIncomePrediction/blob/main/Notebook/Practice_project.ipynb)

---

## 📌 Project Overview

The objective of this project is to build a machine learning classification system that estimates an individual's income category using selected demographic and employment features.

The application accepts user information, processes it through a trained ML pipeline, and returns a predicted income category.

### 🎯 Prediction Categories

- `<=50K` — Annual income is less than or equal to $50,000.
- `>50K` — Annual income is greater than $50,000.

---

## ✨ Key Features

- End-to-end Machine Learning workflow.
- Exploratory Data Analysis (EDA).
- Data cleaning and missing-value handling.
- Feature engineering and preprocessing.
- Comparison of multiple classification algorithms.
- Trained Logistic Regression pipeline.
- FastAPI-based prediction API.
- Interactive web interface.
- Deployed application for real-time predictions.

---

## 🧠 Machine Learning Workflow

The project follows these major stages:

1. **Data Collection:** Working with the Adult Census Income dataset.
2. **Exploratory Data Analysis:** Understanding distributions, relationships, and patterns in the dataset.
3. **Data Preprocessing:** Handling missing values and categorical features.
4. **Feature Engineering:** Applying transformations to improve feature representation.
5. **Model Training:** Training multiple classification algorithms.
6. **Model Evaluation:** Comparing models using classification metrics.
7. **Pipeline Creation:** Combining preprocessing and prediction into a single pipeline.
8. **Deployment:** Integrating the trained model with FastAPI and a web frontend.

### Algorithms Evaluated

| Algorithm | Accuracy | Precision | Recall | F1-Score |
|---|---:|---:|---:|---:|
| Logistic Regression | 84.43% | 72.01% | 60.20% | 65.58% |
| Decision Tree | 81.39% | 61.88% | 63.69% | 62.77% |
| SVC | 83.94% | 73.25% | 54.83% | 62.72% |
| Random Forest | 84.67% | 73.65% | 58.76% | 65.37% |

**Final Model:** Logistic Regression pipeline (`Model_pipe_lr.pkl`).

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Python |
| Data Analysis | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Model Serialization | Joblib |
| Backend | FastAPI |
| API Validation | Pydantic |
| Frontend | HTML, CSS, JavaScript |
| Deployment | Vercel |
| Version Control | Git, GitHub |
| Development | Jupyter Notebook |

---

## 📂 Project Structure

```text
AdultIncomePrediction/
│
├── Model/
│   └── Model_pipe_lr.pkl
│
├── Notebook/
│   └── Practice_project.ipynb
│
├── data/
│   └── adult.data
│
├── backend/
│   └── main.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── requirements.txt
├── pyproject.toml
└── README.md
```

---

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/jeet-jana/AdultIncomePrediction.git
```

### 2. Navigate to the project directory

```bash
cd AdultIncomePrediction
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

Activate it:

**Linux / macOS**
```bash
source venv/bin/activate
```

**Windows**
```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the FastAPI application

```bash
uvicorn backend.main:app --reload
```

### 6. Open the application

Visit:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 📡 API Information

**Prediction Endpoint**

```http
POST /predict
```

The API accepts demographic and employment-related information and returns the predicted income category.

The API uses Pydantic for request validation and the trained Scikit-learn pipeline for prediction.

---

## 📊 Notebook & Experimentation

The complete Jupyter Notebook contains the machine learning development process, including:

- Exploratory Data Analysis.
- Data visualization.
- Missing-value treatment.
- Feature engineering.
- Data preprocessing.
- Model training and comparison.
- Model evaluation.

**[📓 Open Complete Jupyter Notebook with Outputs](https://nbviewer.org/github/jeet-jana/AdultIncomePrediction/blob/main/Notebook/Practice_project.ipynb)**

---

## 🔮 Future Improvements

- Improve model performance through hyperparameter tuning.
- Experiment with additional machine learning algorithms.
- Add more detailed model explainability.
- Improve API testing and validation.
- Enhance application monitoring and deployment.

---

## 👨‍💻 Author

**Jeet Jana**

B.Tech Computer Science Engineering | AI & ML

- GitHub: [@jeet-jana](https://github.com/jeet-jana)
- LinkedIn: [Connect with me](https://www.linkedin.com/in/jeet-jana-7ba231386/)

---

<p align="center">
  <b>Built with Python, Machine Learning and FastAPI.</b>
  <br>
  If you find this project interesting, consider giving it a ⭐ on GitHub!
</p>