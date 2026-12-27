from fastapi import APIRouter, Depends, HTTPException, Form, UploadFile, File
from sqlalchemy.orm import Session
from model import Admin, Food, ReservationDetails, Reserve, User
from database import get_db
from typing import Optional
from fastapi import UploadFile, File
import os
import uuid    #Generates unique identifiers (IDs) for files, users, records, etc.
import shutil  #Performs file and folder operations such as copying, moving, and deleting.

router = APIRouter(tags=['Admin duty'])

#food add
# @router.post('/foodID')
# # Food Add with Image
# def add_food(admin_id: int = Form(...), foodname: str = Form(...), price: int = Form(...), 
#              food_category: str = Form(...), food_image: UploadFile = File(...), db: Session = Depends(get_db)):

#     # Create uploads folder
#     os.makedirs("uploads", exist_ok=True)

#     # Generate unique image name
#     extension = os.path.splitext(food_image.filename)[1]
#     image_name = f"{uuid.uuid4()}{extension}"
#     image_path = f"uploads/{image_name}"

#     # Save image
#     with open(image_path, "wb") as buffer:
#         shutil.copyfileobj(food_image.file, buffer)

#     # Save food details in database
#     food_adding = Food(
#         admin_id=admin_id,
#         foodname=foodname,
#         price=price,
#         food_category=food_category,
#         food_image=image_path
#     )
#     db.add(food_adding)
#     db.commit()
#     db.refresh(food_adding)
#     return {'message': 'Food is added successfully'}

@router.post('/foodID')
def add_food(admin_id: int = Form(...),foodname: str = Form(...),price: int = Form(...),food_category: str = Form(...),description: Optional[str] = Form(None),
    spice_level: str = Form("Medium"),is_available: bool = Form(True),serves_people: int = Form(1),tags: Optional[str] = Form(None),
    food_image: UploadFile = File(...),db: Session = Depends(get_db)):

    os.makedirs("uploads", exist_ok=True)
    extension = os.path.splitext(food_image.filename)[1]
    image_name = f"{uuid.uuid4()}{extension}"
    image_path = f"uploads/{image_name}"

    with open(image_path, "wb") as buffer:
        shutil.copyfileobj(food_image.file, buffer)

    food_adding = Food(
        admin_id=admin_id,
        foodname=foodname,
        price=price,
        food_category=food_category,
        food_image=image_path,
        description=description,
        spice_level=spice_level,
        is_available=is_available,
        serves_people=serves_people,
        tags=tags
    )

    db.add(food_adding)
    db.commit()
    db.refresh(food_adding)

    return {"message": "Food is added successfully"}

#view added food in home page
@router.get('/foodView')
def view_food(db: Session = Depends(get_db)):
    foods = db.query(Food).all()
    return foods


# View reserved seats and customer details
@router.get('/foodRes/{reserve_id}')
def res_details(reserve_id: int, db: Session = Depends(get_db)):
    detail_res = db.query(ReservationDetails).join(Reserve).filter(Reserve.id == reserve_id).all()
    result = []
    for i in detail_res:
        result.append({
            'id': i.id,
            'Name': i.food_detail.foodname,
            'Price': i.food_detail.price,
            'Category': i.food_detail.food_category,
            'Customer': i.reserve_detail.user_reserving.username,
            'Number of Customer': i.reserve_detail.number_user,
            'Food Quantity': i.food_qty,
            'Date': i.reserve_detail.date,
            'Time': i.reserve_detail.time
        })
    return result



#food Remove
# @router.delete('/food/{food_id}')
# def food_delete(food_id:int,db:Session = Depends(get_db)):
#     delete_food = db.query(Food).filter(Food.id == food_id).first()
#     if not delete_food:
#         raise HTTPException(status_code=404,detail='Enter correct details')
#     db.delete(delete_food)
#     db.commit()
#     return {'message': 'Food deleted successfully'}

@router.delete('/food/{food_id}')
def food_delete(food_id: int, db: Session = Depends(get_db)):

    food = db.query(Food).filter(Food.id == food_id).first()

    if not food:
        raise HTTPException(
            status_code=404,
            detail="Food not found"
        )

    # Check whether food is already used in reservations
    existing_reservation = db.query(ReservationDetails).filter(
        ReservationDetails.food_id == food_id
    ).first()

    existing_reserve = db.query(Reserve).filter(
        Reserve.food_id == food_id
    ).first()

    if existing_reservation or existing_reserve:
        raise HTTPException(
            status_code=400,
            detail="This food is already used in reservations and cannot be deleted."
        )

    db.delete(food)
    db.commit()

    return {"message": "Food deleted successfully"}

# UPDATE FOOD
# @router.put('/food/{food_id}')
# def update_food(food_id: int,foodname: str = Form(...),price: int = Form(...),food_category: str = Form(...),
#                 food_image: Optional[UploadFile] = File(None), db: Session = Depends(get_db)):

#     food = db.query(Food).filter(Food.id == food_id).first()

#     if not food:
#         raise HTTPException(status_code=404, detail="Food not found")

#     # Update food details
#     food.foodname = foodname
#     food.price = price
#     food.food_category = food_category

#     # Update image only if a new image is selected
#     if food_image and food_image.filename:

#         os.makedirs("uploads", exist_ok=True)

#         extension = os.path.splitext(food_image.filename)[1]
#         image_name = f"{uuid.uuid4()}{extension}"
#         image_path = f"uploads/{image_name}"

#         with open(image_path, "wb") as buffer:
#             shutil.copyfileobj(food_image.file, buffer)

#         food.food_image = image_path

#     db.commit()
#     db.refresh(food)
#     return {"message": "Food updated successfully"}


@router.put('/food/{food_id}')
def update_food(food_id: int,foodname: str = Form(...),price: int = Form(...),food_category: str = Form(...),description: Optional[str] = Form(None),
    spice_level: str = Form("Medium"),is_available: bool = Form(True),serves_people: int = Form(1),tags: Optional[str] = Form(None),
    food_image: Optional[UploadFile] = File(None),db: Session = Depends(get_db)):

    food = db.query(Food).filter(Food.id == food_id).first()

    if not food:
        raise HTTPException(
            status_code=404,
            detail="Food not found"
        )

    food.foodname = foodname
    food.price = price
    food.food_category = food_category
    food.description = description
    food.spice_level = spice_level
    food.is_available = is_available
    food.serves_people = serves_people
    food.tags = tags

    if food_image and food_image.filename:

        os.makedirs("uploads", exist_ok=True)

        extension = os.path.splitext(food_image.filename)[1]
        image_name = f"{uuid.uuid4()}{extension}"
        image_path = f"uploads/{image_name}"

        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(food_image.file, buffer)

        food.food_image = image_path

    db.commit()
    db.refresh(food)

    return {"message": "Food updated successfully"}



# VIEW ALL CUSTOMER RESERVATIONS
@router.get('/admin/reservations')
def view_all_reservations(db: Session = Depends(get_db)):
    reservations = db.query(Reserve).order_by(Reserve.id.desc()).all()
    result = []

    for reservation in reservations:
        food_items = []
        for item in reservation.reservation_items:
            food_items.append({
                "food_id": item.food_id,
                "foodname": item.food_detail.foodname,
                "price": item.food_detail.price,
                "category": item.food_detail.food_category,
                "quantity": item.food_qty,
                "total_price": item.food_detail.price * item.food_qty
            })

        result.append({
            "reserve_id": reservation.id,
            "customer": reservation.user_reserving.username,
            "email": reservation.user_reserving.email,
            "phone": reservation.user_reserving.Phonenumber,
            "number_of_customers": reservation.number_user,
            "date": reservation.date,
            "time": reservation.time,
            "status": reservation.status,
            "rejection_reason": reservation.rejection_reason,
            "food_items": food_items
        })

    return result


# APPROVE OR REJECT COMPLETE RESERVATION
@router.put('/admin/reservation/{reserve_id}/status')
def update_reservation_status(reserve_id: int,status: str = Form(...),rejection_reason: str = Form(None),db: Session = Depends(get_db)):
    reservation = db.query(Reserve).filter(Reserve.id == reserve_id).first()

    if not reservation:
        raise HTTPException(status_code=404,detail="Reservation not found")

    status = status.strip().capitalize()

    if status not in ["Approved", "Rejected"]:
        raise HTTPException(status_code=400,detail="Invalid reservation status")

    if status == "Rejected" and not rejection_reason.strip():
        raise HTTPException(status_code=400,detail="Please enter a rejection reason")

    reservation.status = status

    if status == "Rejected":
        reservation.rejection_reason = rejection_reason.strip()
    else:
        reservation.rejection_reason = None

    db.commit()
    db.refresh(reservation)

    return {
        "message": f"Reservation {status.lower()} successfully",
        "status": reservation.status,
        "rejection_reason": reservation.rejection_reason
    }