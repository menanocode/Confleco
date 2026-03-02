from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
import nltk
from nltk.corpus import stopwords
from nltk.stem import PorterStemmer
import re

# Download NLTK data required
nltk.download('stopwords')
nltk.download('punkt')
nltk.download('punkt_tab')

vectorizer = CountVectorizer()
classifier = MultinomialNB()
stemmer = PorterStemmer()
stop_words = set(stopwords.words('english'))

def preprocess_text(text: str) -> str:
    # 1. Lowercase and remove punctuation
    text = re.sub(r'[^\w\s]', '', text.lower())
    # 2. Tokenize and remove stopwords, 3. Stemming
    words = text.split()
    processed_words = [stemmer.stem(word) for word in words if word not in stop_words]
    return ' '.join(processed_words)

def initialize_model():
    """Train a mock Naive Bayes model for demonstration"""
    mock_texts = [
        "oil prices surge as conflict escalates in the region",
        "wheat supply chain interrupted by port closures",
        "gas production remains stable despite geopolitical tensions",
        "gold prices fall slightly as market stabilizes",
        "severe damage to energy infrastructure threatens oil supply",
        "grain exports resume after successful negotiations"
    ]
    
    mock_labels = [
        "Price Up",
        "Supply Threatened",
        "Stable",
        "Stable",
        "Supply Threatened",
        "Stable"
    ]
    
    processed_texts = [preprocess_text(text) for text in mock_texts]
    X = vectorizer.fit_transform(processed_texts)
    y = mock_labels
    classifier.fit(X, y)

def analyze_text(text: str):
    processed = preprocess_text(text)
    X_test = vectorizer.transform([processed])
    prediction = classifier.predict(X_test)[0]
    probabilities = classifier.predict_proba(X_test)[0]
    confidence = max(probabilities)
    
    return {
        "impact_label": prediction,
        "confidence_score": round(float(confidence), 2)
    }
