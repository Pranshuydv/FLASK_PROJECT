from flask import Flask, jsonify, request
from flask_cors import CORS
from models import db, Product, Order

app = Flask(__name__)
CORS(app)

# Corrected spelling
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///database.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db.init_app(app)


# -------- PRODUCTS --------
@app.route("/products")
def get_products():
    products = Product.query.all()
    return jsonify(
        [
            {"id": p.id, "name": p.name, "price": p.price, "image": p.image}
            for p in products
        ]
    )


# -------- ORDERS --------
@app.route("/orders", methods=["POST"])
def place_order():
    data = request.get_json()
    total = data.get("total")

    order = Order(total=total)
    db.session.add(order)
    db.session.commit()

    return jsonify({"message": "Order placed successfully"}), 201


# ---------------- MAIN ----------------
if __name__ == "__main__":
    with app.app_context():
        db.create_all()

        # seed products (only if empty)
        if Product.query.count() == 0:
            db.session.add_all(
                [
                    Product(
                        name="T-Shirt", price=599, image="https://picsum.photos/id/1059/400/300"
                    ),
                    Product(
                        name="Shoes", price=1999, image="https://picsum.photos/id/21/400/300"
                    ),
                    Product(
                        name="Headphones",
                        price=1499,
                        image="https://picsum.photos/id/180/400/300",
                    ),
                ]
            )
            db.session.commit()

    app.run(debug=True)
