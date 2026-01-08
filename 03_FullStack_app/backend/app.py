from flask import Flask, jsonify, request
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///notes.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)


class Note(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    content = db.Column(db.Text, nullable=False)


# GET ALL NOTES
@app.route("/notes", methods=["GET"])
def get_notes():
    notes = Note.query.all()
    return jsonify(
        [{"id": n.id, "title": n.title, "content": n.content} for n in notes]
    )


# ADD NOTE
@app.route("/notes", methods=["POST"])
def add_note():
    data = request.get_json()

    if not data or not data.get("title") or not data.get("content"):
        return jsonify({"message": "Title & content required"}), 400

    note = Note(title=data["title"], content=data["content"])
    db.session.add(note)
    db.session.commit()

    return jsonify({"message": "Note added successfully"}), 201


# DELETE NOTE
@app.route("/notes/<int:id>", methods=["DELETE"])
def delete_note(id):
    note = Note.query.get_or_404(id)
    db.session.delete(note)
    db.session.commit()
    return jsonify({"message": "Note deleted successfully"})


# UPDATE NOTE
@app.route("/notes/<int:id>", methods=["PUT"])
def update_note(id):
    note = Note.query.get_or_404(id)
    data = request.get_json()

    note.title = data["title"]
    note.content = data["content"]
    db.session.commit()

    return jsonify({"message": "Note updated successfully"})


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
