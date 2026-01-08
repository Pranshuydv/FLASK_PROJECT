from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///todo.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


class Todo(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200))


@app.route("/todos", methods=["GET"])
def get_todo():
    todos = Todo.query.all()
    return jsonify([{"id": t.id, "title": t.title} for t in todos])


@app.route("/todos", methods=["POST"])
def add_todo():
    data = request.get_json()

    if not data or not data.get("title") or data["title"].strip() == "":
        return jsonify({"message": "Title required"}), 400

    todo = Todo(title=data["title"])
    db.session.add(todo)
    db.session.commit()

    return jsonify({"message": "Todo added"}), 201


@app.route("/todos/<int:id>", methods=["DELETE"])
def delete_todo(id):
    todo = Todo.query.get_or_404(id)
    db.session.delete(todo)
    db.session.commit()
    return jsonify({"message": "Todo Deleted"})


@app.route("/todos/<int:id>", methods=["PUT"])
def update_todo(id):
    data = request.get_json()
    todo = Todo.query.get_or_404(id)
    todo.title = data["title"]
    db.session.commit()
    return jsonify({"message": "Todo Updated"})


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
