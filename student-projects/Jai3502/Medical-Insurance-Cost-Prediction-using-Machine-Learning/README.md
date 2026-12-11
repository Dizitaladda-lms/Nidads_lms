
#  Medical Insurance Cost Prediction using Machine Learning

##  Description

This project focuses on predicting individual medical insurance costs using Machine Learning regression algorithms. It includes Exploratory Data Analysis (EDA), data cleaning, outlier detection and treatment, feature engineering, model training, model evaluation, and hyperparameter tuning.

The main objective is to understand how factors such as age, BMI, smoking status, gender, and number of children affect medical insurance charges and build a machine learning model to predict insurance costs.

##  Project Objectives
- Perform Exploratory Data Analysis (EDA).
- Identify missing values and duplicate records.
- Detect and handle outliers using the IQR method.
- Analyze relationships between features and insurance charges.
- Perform categorical feature encoding.
- Train and compare multiple regression models.
- Apply cross-validation and hyperparameter tuning.
- Build a final XGBoost prediction model.

##  Dataset Information

Dataset: Medical Insurance Dataset

- Total Records: 1,338
- Total Columns: 7

| Column | Description |
|---|---|
| age | Age of the individual |
| sex | Gender |
| bmi | Body Mass Index |
| children | Number of children |
| smoker | Smoking status |
| region | Residential region |
| charges | Medical insurance cost (Target Variable) |

##  Technologies & Libraries Used
- Python
- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn
- XGBoost
- Feature-engine
- Google Colab / Jupyter Notebook

##  Project Workflow

### 1. Data Loading & Inspection
- Imported dataset using Pandas.
- Checked dataset shape and information.
- Analyzed statistical summaries.
- Checked missing values and duplicate records.

### 2. Exploratory Data Analysis (EDA)
- Univariate and bivariate analysis.
- Distribution analysis.
- Count plots and box plots.
- Correlation analysis.
- Analysis of insurance charges based on age, BMI, smoking status, gender, and region.

### 3. Data Cleaning & Outlier Treatment
- Removed duplicate records.
- Identified outliers using box plots.
- Applied IQR method.
- Used Feature-engine ArbitraryOutlierCapper for BMI outlier treatment.

### 4. Feature Engineering
- Encoded categorical variables.
- Performed correlation analysis.
- Selected important features for model training.

### 5. Machine Learning Models
The following regression algorithms were implemented and evaluated:

- Linear Regression
- Support Vector Regression (SVR)
- Random Forest Regressor
- Gradient Boosting Regressor
- XGBoost Regressor

### 6. Hyperparameter Tuning
- Applied GridSearchCV.
- Performed 5-Fold Cross Validation.
- Optimized Random Forest, Gradient Boosting, and XGBoost models.
- Compared model performance.

##  Model Performance

| Model | Testing R² Score |
|---|---:|
| Random Forest | 0.8837 |
| Gradient Boosting | 0.9037 |
| Tuned Gradient Boosting | 0.9015 |
| XGBoost | 0.8649 |
| Tuned XGBoost | 0.8998 |
| **Final XGBoost Model** | **0.9021** |

**Final Model Performance:**
- Testing R² Score: 90.21%
- 5-Fold Cross Validation R² Score: 86.14%

##  Feature Importance

According to the XGBoost feature importance analysis:

- Smoker: 81.69%
- BMI: 12.62%

The final model uses the following four features:
- Age
- BMI
- Children
- Smoker

##  Final Model
The final XGBoost regression model was trained to predict medical insurance charges.

The trained model was saved using Pickle:

`insurancemodelf.pkl`

##  How to Run the Project

### Google Colab
1. Open Google Colab.
2. Upload `EDA_with_insurance.ipynb`.
3. Upload the `insurance.csv` dataset.
4. Update the dataset path in the notebook.
5. Run all cells sequentially.

### Install Required Libraries

```python
!pip install pandas numpy matplotlib seaborn scikit-learn xgboost feature-engine
```

##  Project Structure

```text
Medical-Insurance-Cost-Prediction/
│
├── EDA_with_insurance.ipynb
├── insurance.csv
├── insurancemodelf.pkl
└── README.md
```

##  Key Learnings
- Data Cleaning and Preprocessing
- Exploratory Data Analysis
- Outlier Detection and Treatment
- Feature Engineering
- Regression Algorithms
- Model Evaluation using R² Score
- Cross Validation
- Hyperparameter Tuning
- Feature Importance
- Machine Learning Model Deployment Basics

##  Disclaimer
This project is created for educational and machine learning practice purposes. Predictions are estimates based on the available dataset and should not be considered actual insurance quotations.

##  Author
**Jai Prakash**
