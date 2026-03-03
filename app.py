from flask import Flask, render_template, request, jsonify
import json
from datetime import datetime
import os

app = Flask(__name__)

DATA_FILE = "moods.json"

def load_moods():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r") as f:
        return json.load(f)

def save_mood(mood):
    moods = load_moods()
    moods.append({
        "mood": mood,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })
    with open(DATA_FILE, "w") as f:
        json.dump(moods, f, indent=2)

@app.route("/")
def index():
    # Flask will look for ./templates/index.html
    return render_template("index.html")

@app.route("/save", methods=["POST"])
def save():
    data = request.json
    save_mood(data["mood"])
    return jsonify({"status": "success"})

@app.route("/moods")
def moods():
    return jsonify(load_moods())

if __name__ == "__main__":
    app.run(debug=True)