from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from model import Food

router = APIRouter(tags=["Chatbot"])


# Get all available food
def get_available_food(db: Session):
    return db.query(Food).filter(
        Food.is_available == True
    ).all()


# Convert food details into a response
def format_food(food):
    return {
        "id": food.id,
        "foodname": food.foodname,
        "price": food.price,
        "category": food.food_category,
        "description": food.description,
        "spice_level": food.spice_level,
        "serves_people": food.serves_people,
        "tags": food.tags
    }


# MAIN CHATBOT API
@router.post("/chatbot")
def chatbot(message: str, db: Session = Depends(get_db)):

    user_message = message.lower().strip()

    foods = get_available_food(db)

    if not foods:
        return {
            "reply": "Sorry, currently no food items are available."
        }

    # 1. Show available food
    if any(word in user_message for word in [
        "available", "menu", "food list", "show food"
    ]):

        return {
            "reply": "Here are our available food items.",
            "foods": [format_food(food) for food in foods]
        }

    # 2. Spicy food recommendation
    if any(word in user_message for word in [
        "spicy", "hot food"
    ]):

        spicy_foods = [
            food for food in foods
            if food.spice_level.lower() == "high"
            or "spicy" in (food.tags or "").lower()
        ]

        return {
            "reply": "Here are some spicy food recommendations.",
            "foods": [format_food(food) for food in spicy_foods]
        }

    # 3. Mild food recommendation
    if any(word in user_message for word in [
        "mild", "less spicy", "not spicy"
    ]):

        mild_foods = [
            food for food in foods
            if food.spice_level.lower() == "low"
        ]

        return {
            "reply": "Here are some mild food recommendations.",
            "foods": [format_food(food) for food in mild_foods]
        }

    # 4. Vegetarian food
    if any(word in user_message for word in [
        "vegetarian", "veg food"
    ]):

        veg_foods = [
            food for food in foods
            if "veg" in food.food_category.lower()
            and "non-veg" not in food.food_category.lower()
        ]

        return {
            "reply": "Here are our vegetarian food options.",
            "foods": [format_food(food) for food in veg_foods]
        }

    # 5. Non-vegetarian food
    if any(word in user_message for word in [
        "non-veg", "non vegetarian", "chicken", "meat"
    ]):

        nonveg_foods = [
            food for food in foods
            if "non-veg" in food.food_category.lower()
        ]

        return {
            "reply": "Here are our non-vegetarian food options.",
            "foods": [format_food(food) for food in nonveg_foods]
        }

    # 6. Cheapest food
    if "cheapest" in user_message or "lowest price" in user_message:

        cheapest = min(foods, key=lambda food: food.price)

        return {
            "reply": f"Our cheapest food is {cheapest.foodname}, priced at ₹{cheapest.price}.",
            "foods": [format_food(cheapest)]
        }

    # 7. Food price question
    if "price" in user_message or "cost" in user_message:

        matching_foods = [
            food for food in foods
            if food.foodname.lower() in user_message
        ]

        if matching_foods:

            food = matching_foods[0]

            return {
                "reply": f"{food.foodname} costs ₹{food.price}."
            }

    return {
        "reply": "I can help you find food, check prices, and recommend spicy, mild, vegetarian or non-vegetarian dishes. What would you like?"
    }