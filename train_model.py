import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import joblib

data = pd.read_csv('salaries.csv')
# Use company, job, degree as features, salary_more_then_100k as target
X = pd.get_dummies(data[['company', 'job', 'degree']])
y = data['salary_more_then_100k']

model = DecisionTreeClassifier()
model.fit(X, y)

joblib.dump((model, X.columns.tolist()), 'model.pkl')
print('Model trained and saved as model.pkl')
