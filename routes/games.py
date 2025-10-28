from flask import Blueprint, render_template, jsonify
import random
import json
import os

games_bp = Blueprint('games', __name__)

# 🧠 Mini Game Data: each game ID links to the chapter it represents
games_data = {
    1: {
        "title": "The Print Spell",
        "desc": "Cast your first spell using print()! Make your serpent hiss to the world.",
        "js_file": "games/chapter1_game.js"
    },
    2: {
        "title": "Candy Collector",
        "desc": "Store your candies safely using Python variables!",
        "js_file": "games/chapter2_game.js"
    },
    3: {
        "title": "Candy Sorter",
        "desc": "Use if-else magic to decide if the candy is too spooky!",
        "js_file": "games/chapter3_game.js"
    },
    4: {
        "title": "Haunted Maze",
        "desc": "Use loops to find the hidden key and escape the maze!",
        "js_file": "games/chapter4_game.js"
    },
    5: {
        "title": "Potion Mixer",
        "desc": "Create and reuse your own spells with Python functions!",
        "js_file": "games/chapter5_game.js"
    },
    6: {
        "title": "Monster Profile",
        "desc": "Store monster secrets using dictionary magic.",
        "js_file": "games/chapter6_game.js"
    },
    7: {
        "title": "Scroll Keeper",
        "desc": "Save your spooky spells into magical scrolls (files).",
        "js_file": "games/chapter7_game.js"
    },
    8: {
        "title": "Pet Ghost",
        "desc": "Summon your ghostly friend with OOP!",
        "js_file": "games/chapter8_game.js"
    },
    9: {
        "title": "Candy Filter",
        "desc": "Filter spooky candies using Python list comprehensions!",
        "js_file": "games/chapter9_game.js"
    },
    10: {
        "title": "Weather Witch",
        "desc": "Use modules and APIs to summon weather forecasts!",
        "js_file": "games/chapter10_game.js"
    },
    11: {
        "title": "Pumpkin Clicker",
        "desc": "Build a GUI and click your way through the pumpkin patch!",
        "js_file": "games/chapter11_game.js"
    },
    12: {
        "title": "Snake’s Revenge",
        "desc": "Your final battle — integrate all spells to defeat the Python King Cobra!",
        "js_file": "games/chapter12_game.js"
    }
}

def load_lessons():
    with open(os.path.join(os.path.dirname(__file__), '../data/lessons.json'), 'r') as file:
        data = json.load(file)
    return data["chapters"]

# 🎮 Route for all games
@games_bp.route('/game/<int:game_id>')
def show_game(game_id):
    game = games_data.get(game_id)
    if not game:
        return "Game not found", 404
    chapters = load_lessons()
    chapter = next((c for c in chapters if c["id"] == game_id), None)
    expected_output = chapter["expected"] if chapter and "expected" in chapter else ""
    return render_template('game.html', game=game, chapter=chapter, expected_output=expected_output)

# 🧩 Optional: API endpoint for dynamic game logic (e.g., random results)
@games_bp.route('/api/game/<int:game_id>/play', methods=['GET'])
def play_game(game_id):
    if game_id == 10:
        weathers = ["Foggy ☁️", "Stormy ⚡", "Rainy 🌧", "Clear 🌙"]
        return jsonify({"result": random.choice(weathers)})

    if game_id == 9:
        candies = ["BatBar", "PumpkinPop", "ChocoBat", "SpiderSnack"]
        spooky = [c for c in candies if "Bat" in c]
        return jsonify({"result": spooky})

    return jsonify({"result": "🎃 You played a spooky round!"})

