import React from 'react';
import TaskCard from '../common/TaskCard';
import FormField from '../common/FormField';

export default function MLSection() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-pink-400 mb-2">Machine Learning</h2>
        <p className="text-gray-400">Train and deploy machine learning models</p>
      </div>

      <TaskCard
        title="Train Simple ML Model"
        description="Train a basic machine learning model with your data"
      >
        <div className="space-y-4">
          <FormField
            label="Model Type"
            type="select"
            options={[
              { value: 'linear-regression', label: 'Linear Regression' },
              { value: 'logistic-regression', label: 'Logistic Regression' },
              { value: 'decision-tree', label: 'Decision Tree' },
              { value: 'random-forest', label: 'Random Forest' },
              { value: 'svm', label: 'Support Vector Machine' },
              { value: 'neural-network', label: 'Neural Network' }
            ]}
            required
          />
          <FormField
            label="Training Dataset"
            type="file"
            accept=".csv,.json,.xlsx"
            required
          />
          <FormField
            label="Target Column"
            placeholder="price, category, outcome, etc."
            required
          />
          <FormField
            label="Feature Columns"
            type="textarea"
            placeholder="feature1,feature2,feature3 (comma-separated)"
            required
          />
          <FormField
            label="Test Split Ratio"
            type="number"
            placeholder="0.2"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Data Preprocessing"
        description="Clean and prepare data for machine learning"
      >
        <div className="space-y-4">
          <FormField
            label="Raw Dataset"
            type="file"
            accept=".csv,.json,.xlsx"
            required
          />
          <FormField
            label="Preprocessing Steps"
            type="select"
            options={[
              { value: 'remove-nulls', label: 'Remove Null Values' },
              { value: 'fill-nulls', label: 'Fill Null Values' },
              { value: 'normalize', label: 'Normalize Features' },
              { value: 'standardize', label: 'Standardize Features' },
              { value: 'encode-categorical', label: 'Encode Categorical Variables' },
              { value: 'remove-outliers', label: 'Remove Outliers' }
            ]}
          />
          <FormField
            label="Fill Value (for null filling)"
            placeholder="mean, median, mode, or custom value"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Model Evaluation"
        description="Evaluate model performance with various metrics"
      >
        <div className="space-y-4">
          <FormField
            label="Trained Model File"
            type="file"
            accept=".pkl,.joblib,.h5"
            required
          />
          <FormField
            label="Test Dataset"
            type="file"
            accept=".csv,.json,.xlsx"
            required
          />
          <FormField
            label="Problem Type"
            type="select"
            options={[
              { value: 'regression', label: 'Regression' },
              { value: 'classification', label: 'Classification' },
              { value: 'clustering', label: 'Clustering' }
            ]}
            required
          />
          <FormField
            label="Evaluation Metrics"
            type="select"
            options={[
              { value: 'all', label: 'All Applicable Metrics' },
              { value: 'accuracy', label: 'Accuracy' },
              { value: 'precision', label: 'Precision' },
              { value: 'recall', label: 'Recall' },
              { value: 'f1-score', label: 'F1 Score' },
              { value: 'mse', label: 'Mean Squared Error' },
              { value: 'r2', label: 'R² Score' }
            ]}
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Make Predictions"
        description="Use trained model to make predictions on new data"
      >
        <div className="space-y-4">
          <FormField
            label="Trained Model File"
            type="file"
            accept=".pkl,.joblib,.h5"
            required
          />
          <FormField
            label="Input Data"
            type="file"
            accept=".csv,.json,.xlsx"
            required
          />
          <FormField
            label="Output Format"
            type="select"
            options={[
              { value: 'csv', label: 'CSV File' },
              { value: 'json', label: 'JSON File' },
              { value: 'display', label: 'Display Results' }
            ]}
          />
          <FormField
            label="Prediction Column Name"
            placeholder="predicted_value"
          />
        </div>
      </TaskCard>

      <TaskCard
        title="Hyperparameter Tuning"
        description="Optimize model parameters for better performance"
      >
        <div className="space-y-4">
          <FormField
            label="Model Type"
            type="select"
            options={[
              { value: 'random-forest', label: 'Random Forest' },
              { value: 'svm', label: 'Support Vector Machine' },
              { value: 'neural-network', label: 'Neural Network' },
              { value: 'xgboost', label: 'XGBoost' }
            ]}
            required
          />
          <FormField
            label="Tuning Method"
            type="select"
            options={[
              { value: 'grid-search', label: 'Grid Search' },
              { value: 'random-search', label: 'Random Search' },
              { value: 'bayesian', label: 'Bayesian Optimization' }
            ]}
          />
          <FormField
            label="Parameter Grid"
            type="textarea"
            placeholder='{"n_estimators": [100, 200, 300], "max_depth": [3, 5, 7]}'
          />
          <FormField
            label="Cross-validation Folds"
            type="number"
            placeholder="5"
          />
        </div>
      </TaskCard>
    </div>
  );
}