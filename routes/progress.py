from flask import Blueprint, jsonify, request, session

progress_bp = Blueprint('progress', __name__)

# 🧛 In-memory storage (temporary for now)
# You can later connect this to a small database or JSON file
user_progress = {
    "xp": 0,
    "completed_lessons": []
}

@progress_bp.route('/progress', methods=['GET'])
def get_progress():
    """Returns the user’s XP and completed lessons."""
    return jsonify(user_progress)

@progress_bp.route('/progress/update', methods=['POST'])
def update_progress():
    """Updates XP and completed lessons after a lesson or game."""
    data = request.json
    lesson = data.get("lesson")
    xp = data.get("xp", 10)

    # Only add XP if the lesson is new
    if lesson and lesson not in user_progress["completed_lessons"]:
        user_progress["completed_lessons"].append(lesson)
        user_progress["xp"] += xp

    return jsonify({
        "message": f"🎉 Progress updated! XP: {user_progress['xp']}",
        "progress": user_progress
    })

@progress_bp.route('/progress/reset', methods=['POST'])
def reset_progress():
    """Resets the player’s progress."""
    user_progress["xp"] = 0
    user_progress["completed_lessons"].clear()
    return jsonify({"message": "Progress reset!", "progress": user_progress})
