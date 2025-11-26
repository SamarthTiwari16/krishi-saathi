import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, VotingClassifier
from sklearn.svm import SVC
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score
import joblib
import os
import requests
import logging
import sys

# Add parent directory to path to allow importing from utils when running standalone
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

try:
    from utils.weather_api import get_weather
except ImportError:
    # Fallback for direct execution if utils not found
    def get_weather(location):
        return {'temperature': 25.0, 'humidity': 60.0, 'rainfall': 100.0, 'success': False}

# Configure logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

# Agricultural knowledge base - Simplified and Robust
CROP_REQUIREMENTS = {
    "rice": {"temp": (20, 35), "ph": (5.0, 7.0), "rainfall": (100, 300), "N": (80, 120), "P": (40, 60), "K": (40, 60)},
    "wheat": {"temp": (12, 25), "ph": (6.0, 7.5), "rainfall": (50, 100), "N": (80, 120), "P": (40, 60), "K": (30, 50)},
    "maize": {"temp": (18, 32), "ph": (5.5, 7.5), "rainfall": (60, 120), "N": (100, 150), "P": (50, 80), "K": (40, 70)},
    "cotton": {"temp": (21, 35), "ph": (5.8, 8.0), "rainfall": (50, 100), "N": (60, 100), "P": (40, 60), "K": (30, 50)},
    "sugarcane": {"temp": (20, 35), "ph": (6.0, 7.5), "rainfall": (75, 250), "N": (100, 150), "P": (50, 80), "K": (60, 100)},
    "pigeonpeas": {"temp": (15, 30), "ph": (6.0, 7.5), "rainfall": (40, 80), "N": (20, 40), "P": (40, 60), "K": (30, 50)},
    "chickpea": {"temp": (15, 25), "ph": (6.0, 7.5), "rainfall": (40, 70), "N": (20, 35), "P": (40, 60), "K": (30, 50)},
    "mungbean": {"temp": (20, 35), "ph": (6.0, 7.5), "rainfall": (40, 80), "N": (20, 35), "P": (35, 55), "K": (25, 45)},
    "groundnut": {"temp": (20, 35), "ph": (5.5, 7.0), "rainfall": (50, 100), "N": (20, 40), "P": (40, 60), "K": (40, 60)},
    "soybean": {"temp": (20, 30), "ph": (6.0, 7.0), "rainfall": (50, 100), "N": (30, 50), "P": (40, 60), "K": (40, 60)}
}

class CropRecommender:
    def __init__(self):
        self.model = None
        self.scaler = StandardScaler()
        self.features = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
        self.model_path = os.path.join(os.path.dirname(__file__), 'crop_model.pkl')
        self.scaler_path = os.path.join(os.path.dirname(__file__), 'scaler.pkl')
    
    def load_data(self):
        """Load and prepare training data"""
        try:
            # Try to load from backend/data/AgricultureDataset.csv
            base_dir = os.path.dirname(os.path.dirname(__file__)) # backend/
            data_path = os.path.join(base_dir, 'data', 'AgricultureDataset.csv')
            
            if os.path.exists(data_path):
                logger.info(f"Loading dataset from: {data_path}")
                df = pd.read_csv(data_path)
                
                # Standardize columns
                df.columns = [col.strip() for col in df.columns]
                
                # Basic validation
                required = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall', 'label']
                if all(col in df.columns for col in required):
                    return df
                else:
                    logger.warning("Dataset missing required columns")
            else:
                logger.warning(f"Dataset not found at {data_path}")
                
        except Exception as e:
            logger.error(f"Error loading dataset: {e}")
            
        logger.warning("Falling back to synthetic data")
        return self._create_synthetic_data()

    def _create_synthetic_data(self):
        """Create robust synthetic data"""
        data = []
        for crop, reqs in CROP_REQUIREMENTS.items():
            for _ in range(200):
                row = {
                    'N': np.random.uniform(reqs['N'][0] - 10, reqs['N'][1] + 10),
                    'P': np.random.uniform(reqs['P'][0] - 10, reqs['P'][1] + 10),
                    'K': np.random.uniform(reqs['K'][0] - 10, reqs['K'][1] + 10),
                    'temperature': np.random.uniform(reqs['temp'][0] - 5, reqs['temp'][1] + 5),
                    'humidity': np.random.uniform(40, 90),
                    'ph': np.random.uniform(reqs['ph'][0] - 1, reqs['ph'][1] + 1),
                    'rainfall': np.random.uniform(reqs['rainfall'][0] - 20, reqs['rainfall'][1] + 20),
                    'label': crop
                }
                data.append(row)
        return pd.DataFrame(data)

    def train(self):
        """Train Ensemble model"""
        logger.info("Starting model training with Ensemble Learning...")
        
        df = self.load_data()
        
        X = df[self.features]
        y = df['label']
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        
        # Fit scaler
        self.scaler.fit(X_train)
        X_train_scaled = self.scaler.transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)
        
        # Define base models
        rf = RandomForestClassifier(n_estimators=100, random_state=42, class_weight='balanced')
        gb = GradientBoostingClassifier(n_estimators=100, random_state=42)
        svc = SVC(probability=True, random_state=42, class_weight='balanced')
        
        # Ensemble Voting Classifier
        self.model = VotingClassifier(
            estimators=[('rf', rf), ('gb', gb), ('svc', svc)],
            voting='soft'
        )
        
        self.model.fit(X_train_scaled, y_train)
        
        score = accuracy_score(y_test, self.model.predict(X_test_scaled))
        logger.info(f"Ensemble Model trained. Accuracy: {score:.2f}")
        
        # Save
        joblib.dump(self.model, self.model_path)
        joblib.dump(self.scaler, self.scaler_path)
        return True

    def load_model(self):
        """Load model safely"""
        try:
            if os.path.exists(self.model_path) and os.path.exists(self.scaler_path):
                self.model = joblib.load(self.model_path)
                self.scaler = joblib.load(self.scaler_path)
                return True
        except Exception:
            pass
        return False

    def calculate_suitability(self, crop, features):
        """Robust suitability calculation"""
        if crop not in CROP_REQUIREMENTS:
            return 50.0, "General recommendation"
            
        reqs = CROP_REQUIREMENTS[crop]
        score = 0
        checks = 0
        reasons = []
        
        # Helper for safe range check
        def check_range(val, range_tuple, name):
            nonlocal score, checks
            checks += 1
            if range_tuple[0] <= val <= range_tuple[1]:
                score += 1
                return True
            return False

        if not check_range(features['temperature'], reqs['temp'], "Temp"):
            reasons.append(f"Temp {features['temperature']:.1f}°C")
            
        if not check_range(features['ph'], reqs['ph'], "pH"):
            reasons.append(f"pH {features['ph']:.1f}")
            
        if not check_range(features['rainfall'], reqs['rainfall'], "Rain"):
            reasons.append(f"Rain {features['rainfall']:.0f}mm")
            
        # Nutrient checks (grouped)
        n_ok = reqs['N'][0] <= features['N'] <= reqs['N'][1]
        p_ok = reqs['P'][0] <= features['P'] <= reqs['P'][1]
        k_ok = reqs['K'][0] <= features['K'] <= reqs['K'][1]
        
        if n_ok and p_ok and k_ok:
            score += 1
        checks += 1
        
        # Calculate percentage safely
        final_score = (score / checks) * 100 if checks > 0 else 50.0
        reason = f"Issues: {', '.join(reasons)}" if reasons else "Conditions optimal"
        
        return final_score, reason

    def recommend(self, soil_data, location=None, use_live_weather=False):
        """Get recommendations with strict output guarantees"""
        try:
            if not self.model:
                if not self.load_model():
                    self.train()

            # Prepare features with explicit float casting
            features = {
                'N': float(soil_data.get('N', 0)),
                'P': float(soil_data.get('P', 0)),
                'K': float(soil_data.get('K', 0)),
                'ph': float(soil_data.get('ph', 7.0)),
                'temperature': 25.0,
                'humidity': 60.0,
                'rainfall': 100.0
            }
            
            # Weather override
            if use_live_weather and location:
                # Convert tuple (lat, lon) to string "lat,lon" for the utility function
                if isinstance(location, tuple):
                    loc_query = f"{location[0]},{location[1]}"
                else:
                    loc_query = str(location)
                    
                w = get_weather(loc_query)
                if w:
                    features['temperature'] = float(w['temperature'])
                    features['humidity'] = float(w['humidity'])
                    features['rainfall'] = float(w.get('rainfall', 0))
            else:
                # Use provided weather if available
                if 'temperature' in soil_data: features['temperature'] = float(soil_data['temperature'])
                if 'humidity' in soil_data: features['humidity'] = float(soil_data['humidity'])
                if 'rainfall' in soil_data: features['rainfall'] = float(soil_data['rainfall'])

            # Predict
            input_data = np.array([[features[col] for col in self.features]])
            input_scaled = self.scaler.transform(input_data)
            probs = self.model.predict_proba(input_scaled)[0]
            
            results = []
            for i, crop in enumerate(self.model.classes_):
                ml_score = float(probs[i] * 100)
                if ml_score < 5: continue
                
                suitability, reason = self.calculate_suitability(crop, features)
                
                # Weighted score
                final_score = (0.6 * ml_score) + (0.4 * suitability)
                
                # Clamp and NaN check
                final_score = min(100.0, max(0.0, final_score))
                if np.isnan(final_score): final_score = 0.0
                
                if np.isnan(ml_score): ml_score = 0.0
                if np.isnan(suitability): suitability = 0.0
                
                results.append({
                    'crop': crop,
                    'confidence': float(round(final_score, 1)),
                    'ml_score': float(round(ml_score, 1)),
                    'suitability_score': float(round(suitability, 1)),
                    'reason': reason,
                    'status': 'Recommended' if final_score > 70 else 'Moderate'
                })
            
            results.sort(key=lambda x: x['confidence'], reverse=True)
            return results[:5]
            
        except Exception as e:
            logger.error(f"Recommendation error: {e}")
            return []

# Global instance
crop_engine = CropRecommender()

def get_recommendations(soil_data, location=None, use_weather=False):
    return crop_engine.recommend(soil_data, location, use_weather)

if __name__ == "__main__":
    # Test
    print(get_recommendations({'N': 90, 'P': 40, 'K': 40, 'ph': 6.5}))