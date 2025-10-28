from flask import Blueprint, render_template, request, jsonify
import json
import io
import contextlib

lessons_bp = Blueprint('lessons', __name__)

# Load chapters
def load_lessons():
    with open("data/lessons.json", "r") as file:
        data = json.load(file)
    return data["chapters"]

@lessons_bp.route('/journey')
def journey():
    chapters = load_lessons()
    return render_template("journey.html", chapters=chapters)

@lessons_bp.route('/lesson/<int:chapter_id>')
def lesson(chapter_id):
    chapters = load_lessons()
    chapter = next((c for c in chapters if c["id"] == chapter_id), None)
    if not chapter:
        return render_template("404.html"), 404
    return render_template("lesson.html", chapter=chapter)

@lessons_bp.route('/run_code', methods=['POST'])
def run_code():
    user_code = request.form.get("user_code", "")
    output_buffer = io.StringIO()
    try:
        with contextlib.redirect_stdout(output_buffer):
            exec(user_code, {})
        result = output_buffer.getvalue()
    except Exception as e:
        result = f"Error: {str(e)}"
    finally:
        output_buffer.close()

    return jsonify({"output": result})

@lessons_bp.route('/levels')
def levels():
    chapters = load_lessons()
    # For demo, mark completed as 0 (can be replaced with user progress)
    completed = 0
    return render_template("levels.html", chapters=chapters, completed=completed)
