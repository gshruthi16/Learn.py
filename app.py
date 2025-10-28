from flask import Flask, render_template
from routes.lessons import lessons_bp
from routes.games import games_bp

app = Flask(__name__)

# Register the lessons blueprint
app.register_blueprint(lessons_bp)
app.register_blueprint(games_bp)

@app.route('/')
def home():
    return render_template('index.html')

@app.errorhandler(404)
def page_not_found(e):
    return render_template('404.html'), 404

if __name__ == "__main__":
    app.run(debug=True)
