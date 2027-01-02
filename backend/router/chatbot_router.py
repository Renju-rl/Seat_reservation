from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from database import get_db
from model import Food

from google import genai
from dotenv import load_dotenv

import os
import json


# Load environment variables
load_dotenv()

router = APIRouter(tags=["Chatbot"])


# Gemini API configuration
api_key = os.getenv("gemini_api_key")

if not api_key:
    raise ValueError("gemini_api_key not found in .env file")

client = genai.Client(api_key=api_key)


# Request format
class ChatRequest(BaseModel):
    message: str


# Get available food from database
def get_available_food(db: Session):

    foods = db.query(Food).filter(
        Food.is_available == True
    ).all()

    food_list = []

    for food in foods:

        food_list.append({
            "id": food.id,
            "foodname": food.foodname,
            "price": food.price,
            "category": food.food_category,
            "description": food.description,
            "spice_level": food.spice_level,
            "serves_people": food.serves_people,
            "tags": food.tags
        })

    return food_list


# Chatbot API
@router.post("/chatbot")
def chatbot(
    request: ChatRequest,
    db: Session = Depends(get_db)
):

    try:

        user_message = request.message.strip()

        if not user_message:
            raise HTTPException(
                status_code=400,
                detail="Message cannot be empty"
            )

        # Get food details from database
        foods = get_available_food(db)

        # Convert food details into JSON
        food_data = json.dumps(foods, ensure_ascii=False)

        # Instructions for Gemini
        system_prompt = f"""
        You are the friendly AI food assistant of RL-CUBE restaurant.

        Your job is to help customers with:
        - Food recommendations
        - Food prices
        - Today's special
        - Vegetarian and non-vegetarian food
        - Spicy and mild food
        - Food descriptions
        - Servings and quantities
        - General restaurant questions

        Here is the actual food information from our database:

        {food_data}

        IMPORTANT RULES:

        1. Always use the provided food information for food-related answers.
        2. Never invent food names, prices or availability.
        3. Recommend only available food items.
        4. Understand the customer's question even if they use
           different words or sentences.
        5. If the customer asks for today's special, only identify
           an item as today's special if the database contains
           reliable information about it.
        6. If the requested information is unavailable, explain that
           politely.
        7. Respond naturally like a restaurant assistant.
        8. Keep answers simple, friendly and concise.
        9. You can answer general greetings and casual questions too.
        10. RL-CUBE supports online food and seat reservations.
        11. Never tell customers that RL-CUBE only accepts walk-in orders.
        12. You can help customers prepare a food and seat reservation.
        13. Never claim that a reservation has been created unless
            the backend reservation API successfully confirms it.
        14. If required reservation information is missing,
            ask the customer for it.
        15. Before submitting a reservation, obtain customer confirmation.
        16. Explain that reservations are subject to admin approval.
        """

        # Send question to Gemini
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=user_message,
            config={
                "system_instruction": system_prompt,
                "temperature": 0.5
            }
        )

        return {
            "reply": response.text,
            "foods": []
        }

    except HTTPException:
        raise

    except Exception as e:

        print("Gemini Error:", str(e))

        raise HTTPException(
            status_code=500,
            detail="Unable to process your message. Please try again."
        )