from tensorflow.keras.models import load_model
import cv2
import numpy as np
from flask import Flask, request, jsonify

# Load your trained model
model = load_model('my_skin_disease_pred_model.h5')

# Define class names
class_names = {
    0: 'Melanocytic nevi',
    1: 'Melanoma',
    2: 'Benign keratosis-like lesions',
    3: 'Basal cell carcinoma',
    4: 'Actinic keratoses',
    5: 'Vascular lesions',
    6: 'Dermatofibroma'
}

app = Flask(__name__)

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image provided'}), 400

    file = request.files['image']
    predicted_class_index, predicted_class_name, predicted_prob = predict_image(file)

    res = {
        'predicted_class': predicted_class_name,
        'prediction_probability': float(predicted_prob)  # convert to float for JSON
    }

    return jsonify(res)


def predict_image(file):
    # Read image from uploaded file
    file_bytes = np.frombuffer(file.read(), np.uint8)
    image = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

    # Preprocess image (resize and normalize)
    image = cv2.resize(image, (64, 64))
    image = image.astype('float32') / 255.0
    image = np.expand_dims(image, axis=0)

    # Predict
    predictions = model.predict(image)
    predicted_class_index = int(np.argmax(predictions[0]))
    predicted_prob = float(predictions[0][predicted_class_index])
    predicted_class_name = class_names[predicted_class_index]

    return predicted_class_index, predicted_class_name, predicted_prob


if __name__ == '__main__':
    app.run(port=5000)
