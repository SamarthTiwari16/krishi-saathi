import tensorflow as tf
import numpy as np
import cv2
import json
from disease_database import DISEASE_INFO
import matplotlib.pyplot as plt
import os
import sys

class AdvancedDiseasePredictor:
    def __init__(self, model_path):
        # Load the trained model
        try:
            from tensorflow.keras.models import load_model
            self.model = load_model(model_path)
        except ImportError:
            import tensorflow as tf
            self.model = tf.keras.models.load_model(model_path)
        
        # Load class indices (order of classes during training)
        # Assuming class_indices.json was saved during training or we can infer from directory
        # For now, let's use the hardcoded list matching training
        self.class_names = {0: "Bacterial leaf blight", 1: "Brown spot", 2: "Leaf smut"}
        
        # Confidence threshold - only trust predictions above this
        self.confidence_threshold = 0.6
        
        sys.stderr.write(f"Model loaded successfully! Classes: {list(self.class_names.values())}\n")
    
    def preprocess_image(self, image_path, target_size=(224, 224)):
        """Preprocess image exactly like during training"""
        try:
            # Read and convert image
            img = cv2.imread(image_path)
            if img is None:
                raise ValueError("Could not read image file")
                
            img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)  # Convert to RGB
            img = cv2.resize(img, target_size)          # Resize to match training
            img = img / 255.0                           # Normalize like training
            img = np.expand_dims(img, axis=0)           # Add batch dimension
            return img
        except Exception as e:
            raise ValueError(f"Image preprocessing failed: {str(e)}")
    
    def predict_with_confidence(self, image_path):
        """Main prediction function with confidence analysis"""
        try:
            # Preprocess the image
            processed_img = self.preprocess_image(image_path)
            
            # Get prediction
            predictions = self.model.predict(processed_img, verbose=0)
            predicted_class_idx = np.argmax(predictions[0])
            confidence = float(predictions[0][predicted_class_idx])
            
            # Get disease name from index
            disease_name = self.class_names[predicted_class_idx]
            disease_info = DISEASE_INFO.get(disease_name, {})
            
            # Analyze confidence level
            if confidence > 0.8:
                confidence_level = "HIGH"
                confidence_color = "🟢"
            elif confidence > 0.6:
                confidence_level = "MEDIUM" 
                confidence_color = "🟡"
            else:
                confidence_level = "LOW"
                confidence_color = "🔴"
            
            # Get top 3 predictions for alternative diagnoses
            top_3_indices = np.argsort(predictions[0])[-3:][::-1]
            top_3_predictions = []
            
            for i in top_3_indices:
                top_3_predictions.append({
                    'disease': self.class_names[i],
                    'confidence': float(predictions[0][i]),
                    'info': DISEASE_INFO.get(self.class_names[i], {})
                })
            
            # Generate recommendations based on confidence and disease
            recommendation = self._generate_recommendation(disease_name, confidence)
            
            # Prepare complete result
            result = {
                'prediction': {
                    'disease': disease_name,
                    'confidence': confidence,
                    'confidence_level': confidence_level,
                    'confidence_color': confidence_color,
                    'disease_info': disease_info
                },
                'alternative_predictions': top_3_predictions[1:],  # Exclude primary
                'all_predictions': top_3_predictions,
                'recommendation': recommendation,
                'success': True
            }
            
            return result
            
        except Exception as e:
            return {
                'success': False,
                'error': f"Prediction failed: {str(e)}",
                'recommendation': {
                    'type': 'ERROR',
                    'message': 'Please check the image file and try again.',
                    'actions': ['Ensure image is clear and focused', 'Check file format (JPG, PNG)']
                }
            }
    
    def _generate_recommendation(self, disease, confidence):
        """Generate appropriate recommendations based on prediction"""
        if confidence < self.confidence_threshold:
            return {
                'type': 'LOW_CONFIDENCE',
                'message': 'Low confidence in prediction. Please consult agricultural expert.',
                'actions': [
                    'Take multiple photos from different angles',
                    'Consult local Krishi Vigyan Kendra',
                    'Upload clearer, well-lit images'
                ],
                'urgency': 'LOW'
            }
        else:
            # High confidence - provide disease-specific recommendations
            disease_info = DISEASE_INFO.get(disease, {})
            severity = disease_info.get('severity', 'Unknown')
            
            if severity == 'High':
                urgency = 'HIGH'
                action_msg = 'Immediate action required!'
            elif severity == 'Medium':
                urgency = 'MEDIUM' 
                action_msg = 'Prompt treatment recommended.'
            else:
                urgency = 'LOW'
                action_msg = 'Monitor and treat as needed.'
            
            return {
                'type': 'DISEASE_DETECTED',
                'message': f'{disease} detected with {confidence:.1%} confidence. {action_msg}',
                'actions': [
                    'Start treatment immediately',
                    'Isolate affected plants if possible',
                    'Monitor nearby plants for symptoms',
                    'Follow safety measures during treatment'
                ],
                'urgency': urgency,
                'severity': severity
            }
    
    def analyze_image_quality(self, image_path):
        """Simple image quality analysis"""
        img = cv2.imread(image_path)
        if img is None:
            return {'quality': 'POOR', 'issues': ['Cannot read image']}
        
        height, width = img.shape[:2]
        
        issues = []
        if height < 200 or width < 200:
            issues.append('Image resolution too low')
        
        # Check if image is too dark
        if np.mean(img) < 50:
            issues.append('Image may be too dark')
        
        # Check if image is blurry (simple variance of Laplacian)
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        fm = cv2.Laplacian(gray, cv2.CV_64F).var()
        if fm < 100:
            issues.append('Image may be blurry')
        
        quality = 'GOOD' if len(issues) == 0 else 'POOR'
        
        return {
            'quality': quality,
            'issues': issues,
            'resolution': f'{width}x{height}',
            'sharpness_score': round(fm, 2)
        }

def test_prediction_system():
    """Test the prediction system with sample images"""
    print("=== RICE DISEASE PREDICTION SYSTEM TEST ===")
    
    # Initialize predictor
    model_path = os.path.join(os.path.dirname(__file__), 'rice_disease_model_enhanced.h5')
    predictor = AdvancedDiseasePredictor(model_path)
    
    # Test with a sample image (you'll need to replace this path)
    test_image_path = 'test_sample.jpg'  # Replace with actual test image path
    
    try:
        # Analyze image quality first
        quality_report = predictor.analyze_image_quality(test_image_path)
        print(f"Image Quality: {quality_report['quality']}")
        if quality_report['issues']:
            print(f"Issues: {', '.join(quality_report['issues'])}")
        
        # Run prediction
        print("\nRunning disease prediction...")
        result = predictor.predict_with_confidence(test_image_path)
        
        if result['success']:
            primary = result['prediction']
            print(f"\nPRIMARY DIAGNOSIS")
            print(f"Disease: {primary['disease']}")
            print(f"Confidence: {primary['confidence']:.2%} ({primary['confidence_level']})")
            print(f"Severity: {primary['disease_info'].get('severity', 'Unknown')}")
            
            print(f"\nRECOMMENDATION")
            print(f"{result['recommendation']['message']}")
            print("Actions:")
            for action in result['recommendation']['actions']:
                print(f"  - {action}")
            
            # Show alternative predictions
            if result['alternative_predictions']:
                print(f"\nALTERNATIVE POSSIBILITIES")
                for alt in result['alternative_predictions']:
                    if alt['confidence'] > 0.1:  # Only show meaningful alternatives
                        print(f"  - {alt['disease']}: {alt['confidence']:.2%}")
            
            # Show key symptoms
            if 'symptoms' in primary['disease_info']:
                print(f"\nKEY SYMPTOMS")
                for symptom in primary['disease_info']['symptoms'][:3]:  # Show first 3 symptoms
                    print(f"  - {symptom}")
                    
        else:
            print(f"Prediction failed: {result['error']}")
            
    except Exception as e:
        print(f"Test failed: {str(e)}")
        print("Please ensure:")
        print("1. The test image path is correct")
        print("2. The image file exists and is accessible")
        print("3. The image is in JPG or PNG format")

def batch_predict(image_folder):
    """Predict for multiple images in a folder"""
    import glob
    import os
    
    model_path = os.path.join(os.path.dirname(__file__), 'rice_disease_model_enhanced.h5')
    predictor = AdvancedDiseasePredictor(model_path)
    
    # Find all image files in folder
    image_extensions = ['*.jpg', '*.jpeg', '*.png', '*.JPG', '*.JPEG', '*.PNG']
    image_files = []
    for ext in image_extensions:
        image_files.extend(glob.glob(os.path.join(image_folder, ext)))
    
    print(f"Found {len(image_files)} images for batch prediction")
    
    results = []
    for image_path in image_files:
        print(f"\nProcessing: {os.path.basename(image_path)}")
        result = predictor.predict_with_confidence(image_path)
        results.append({
            'file': os.path.basename(image_path),
            'result': result
        })
        
        if result['success']:
            primary = result['prediction']
            print(f"  Diagnosis: {primary['disease']} ({primary['confidence']:.2%})")
    
    return results

if __name__ == "__main__":
    # Run test prediction
    test_prediction_system()
    
    # Uncomment below for batch prediction on a folder
    # batch_results = batch_predict('test_images/')
