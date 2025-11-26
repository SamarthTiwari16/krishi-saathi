# Enhanced disease database with more Indian farmer-friendly info
DISEASE_INFO = {
    "Brown spot": {
        "name": "Rice Brown Spot (Chocolate Spot)",
        "hindi_name": "ब्राउन स्पॉट रोग",
        "crop": "Rice (चावल)",
        "severity": "Medium",
        "symptoms": [
            "Small, oval, brown spots on leaves and grains",
            "Spots have yellow halo around them", 
            "Leaves may turn yellow and dry prematurely",
            "Reduced grain quality and quantity"
        ],
        "causes": [
            "Fungus: Bipolaris oryzae",
            "Poor soil nutrition (especially silicon deficiency)",
            "High humidity (80-90%) and temperature 25-30°C",
            "Water stress and poor drainage"
        ],
        "treatment_organic": [
            "Neem oil spray: 5ml neem oil + 1ml soap in 1 liter water",
            "Garlic extract spray: Crush 50g garlic in 1 liter water, strain and spray",
            "Apply well-decomposed compost @ 5 tons per acre",
            "Spray cow urine solution (1:10 ratio with water)"
        ],
        "treatment_chemical": [
            "Edifenphos 50% EC @ 1ml per liter water",
            "Tricyclazole 75% WP @ 0.6g per liter water", 
            "Carbendazim 50% WP @ 1g per liter water",
            "Spray twice at 15-day intervals"
        ],
        "prevention": [
            "Use resistant varieties: IR-36, Swarna, Samba Mahsuri",
            "Soil testing and balanced fertilization",
            "Proper spacing (20x15 cm)",
            "Avoid water stagnation in field",
            "Remove and burn infected plant debris"
        ],
        "safety_measures": [
            "Wear gloves, mask, and protective clothing while spraying",
            "Don't spray during strong winds or hot afternoon",
            "Wait 15 days after last spray before harvest",
            "Wash hands and bath after field work",
            "Keep chemicals away from children and animals"
        ],
        "economic_impact": "Can cause 20-40% yield loss if severe",
        "recovery_time": "2-3 weeks with proper management"
    },
    "Bacterial leaf blight": {
        "name": "Bacterial Leaf Blight",
        "hindi_name": "जीवाणु झुलसा रोग",
        "crop": "Rice (चावल)", 
        "severity": "High",
        "symptoms": [
            "Water-soaked streaks on leaf blades",
            "Streaks turn yellow and then white",
            "Milky bacterial ooze droplets on young lesions",
            "Leaves dry up and wilt (Kresek phase)"
        ],
        "causes": [
            "Bacteria: Xanthomonas oryzae pv. oryzae",
            "High nitrogen application",
            "High humidity and rainfall",
            "Strong winds wounding plants"
        ],
        "treatment_organic": [
            "Spray fresh cow dung slurry (20%) twice at 15-day intervals",
            "Use neem cake @ 250 kg/ha",
            "Spray Pseudomonas fluorescens"
        ],
        "treatment_chemical": [
            "Streptocycline @ 0.1g + Copper Oxychloride @ 1g per liter water",
            "Spray Agrimycin-100 @ 0.05g per liter water",
            "Copper hydroxide 77 WP @ 2g per liter water"
        ],
        "prevention": [
            "Use resistant varieties like IR-64, Improved Samba Mahsuri",
            "Avoid clipping seedling tips during transplanting",
            "Drain the field during severe infection",
            "Balanced fertilization (avoid excess N)"
        ],
        "safety_measures": [
            "Wear protective gear",
            "Avoid contact with skin and eyes",
            "Wash thoroughly after handling chemicals"
        ],
        "economic_impact": "Can cause 10-50% yield loss",
        "recovery_time": "Difficult to recover once severe"
    },
    "Leaf smut": {
        "name": "Leaf Smut",
        "hindi_name": "पत्ता कंडुआ रोग",
        "crop": "Rice (चावल)",
        "severity": "Low to Medium",
        "symptoms": [
            "Small, black, linear to rectangular spots on leaves",
            "Spots may be slightly raised",
            "Leaf tips may dry up",
            "Severe infection causes leaf yellowing"
        ],
        "causes": [
            "Fungus: Entyloma oryzae",
            "High nitrogen application",
            "High humidity",
            "Dense planting"
        ],
        "treatment_organic": [
            "Use neem-based formulations",
            "Apply Trichoderma viride",
            "Balanced nutrition"
        ],
        "treatment_chemical": [
            "Copper Oxychloride @ 2.5g per liter water",
            "Propiconazole @ 1ml per liter water",
            "Mancozeb @ 2.5g per liter water"
        ],
        "prevention": [
            "Use disease-free seeds",
            "Practice crop rotation",
            "Clean cultivation",
            "Avoid excessive nitrogen"
        ],
        "safety_measures": [
            "Standard pesticide safety precautions"
        ],
        "economic_impact": "Generally minor, but can reduce grain quality",
        "recovery_time": "2 weeks"
    }
}

# Add this function to get treatment in local language
def get_treatment_summary(disease_name, language="english"):
    disease = DISEASE_INFO.get(disease_name, {})
    
    if language == "hindi":
        return {
            "organic": disease.get("treatment_organic", []),
            "chemical": disease.get("treatment_chemical", []),
            "note": "कृपया सुरक्षा उपायों का पालन करें"
        }
    else:
        return {
            "organic": disease.get("treatment_organic", []),
            "chemical": disease.get("treatment_chemical", []),
            "note": "Please follow safety measures"
        }
