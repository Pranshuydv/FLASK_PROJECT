from flask import Flask, redirect, render_template, request, url_for, flash, session
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = "mysecret123"


# Database Config
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)


# Models
class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)


class Todo(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    content = db.Column(db.String(200), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"))


# Routes
@app.route("/")
def home():
    if "user_id" in session:
        return redirect(url_for("todos"))
    return redirect(url_for("login"))


@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        username = request.form.get("username")
        password = request.form.get("password")
        if username and password:
            existing_user = User.query.filter_by(username=username).first()
            if existing_user:
                flash("Username already exists", "error")
            else:
                hashed_password = generate_password_hash(password)
                new_user = User(username=username, password=hashed_password)
                db.session.add(new_user)
                db.session.commit()
                flash("Register Successful", "success")
                return redirect(url_for("login"))
        else:
            flash("Fill all fileds", "error")
    return render_template("register.html")


@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        username = request.form.get("username")
        password = request.form.get("password")
        user = User.query.filter_by(username=username).first()
        if user and check_password_hash(user.password, password):
            session["user_id"] = user.id
            flash("login successful", "success")
            return redirect(url_for("todos"))
        else:
            flash("Invalid credentials", "error")
    return render_template("login.html")


@app.route("/logout")
def logout():
    session.pop("user_id", None)
    flash("Logged out successfully", "success")
    return redirect(url_for("login"))


@app.route("/todos", methods=["GET", "POST"])
def todos():
    if "user_id" not in session:
        flash("Please login first", "error")
        return redirect(url_for("login"))
    if request.method == "POST":
        content = request.form.get("content")
        if content:
            new_todo = Todo(content=content, user_id=session["user_id"])
            db.session.add(new_todo)
            db.session.commit()
            flash("Task added", "success")
        else:
            flash("Task cannot be empty", "error")
        return redirect(url_for("todos"))

    user_todos = Todo.query.filter_by(user_id=session["user_id"]).all()
    return render_template("todos.html", todos=user_todos)


@app.route("/delete/<int:id>")
def delete(id):
    todo = Todo.query.get_or_404(id)
    if todo.user_id == session.get("user_id"):
        db.session.delete(todo)
        db.session.commit()
        flash("Task deleted", "success")
    else:
        flash("Not authorized", "error")
    return redirect(url_for("todos"))


@app.route("/todoEdit/<int:id>", methods=["GET", "POST"])
def todoEdit(id):
    todo = Todo.query.get_or_404(id)

    if todo.user_id != session.get("user_id"):
        flash("Not authorized", "error")
        return redirect(url_for("todos"))

    if request.method == "POST":
        todo.content = request.form.get("content")
        db.session.commit()
        flash("Task Updated", "success")
        return redirect(url_for("todos"))

    return render_template("edit_todo.html", todo=todo)


if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
