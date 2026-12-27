from fastapi import APIRouter, Depends, Form, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from model import User,Food, Reserve, ReservationDetails
from datetime import date,time

router = APIRouter(tags=['Reserving'])

#Reserve seat for the user 
@router.post('/hotel/reserve/{user_id}/{food_id}')
def reserve_seat(user_id:int,food_id:int,num_user:int = Form(...),food_qty:int= Form(...),
                b_date:date = Form(...),b_time:time = Form(...),db:Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    seat_res = db.query(Food).filter(Food.id == food_id).first()
    if not seat_res:
        raise HTTPException(status_code=404, detail="Food not found")
    
    reserve_item = Reserve(
        user_id=user_id,
        food_id=food_id,
        number_user=num_user,
        Food_quantity=food_qty,
        date=b_date,
        time=b_time,
        status="Pending",
        rejection_reason=None
    )
    db.add(reserve_item)
    db.commit()
    db.refresh(reserve_item)

    #to save reserved food details
    food_detail = ReservationDetails(
        reserve_id=reserve_item.id,
        food_id=food_id,
        food_qty=food_qty
    )

    db.add(food_detail)
    db.commit()
    return {
        "message": "Reservation successful",
        "reserve_id": reserve_item.id,
        "status": reserve_item.status
    }



#to see the reserved things 
@router.get('/hotel/view/{user_id}')
def view_reservation(user_id:int,db:Session = Depends(get_db)):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail='User is not Found')
    reserved_items = db.query(ReservationDetails).join(Reserve).filter(Reserve.user_id == user_id).all()
    result = []
    for i in reserved_items:
        result.append({
            'id':i.id,
            'reserve_id': i.reserve_detail.id,
            'Name':i.food_detail.foodname,
            'Price':i.food_detail.price,
            "Category":i.food_detail.food_category,
            "Customer": user.username,
            'Number of Customer':i.reserve_detail.number_user,
            'Food Quantity':i.food_qty,
            'Date':i.reserve_detail.date,
            "Time":i.reserve_detail.time,
            'Status': i.reserve_detail.status,
            'Rejection Reason': i.reserve_detail.rejection_reason,
            'Total Price': i.food_detail.price * i.food_qty,
        })
    return result

# ADMIN: VIEW ALL CUSTOMER RESERVATIONS
@router.get('/admin/reservations')
def admin_view_reservations(db: Session = Depends(get_db)):

    all_reservations = db.query(Reserve).all()
    result = []
    for reservation in all_reservations:
        user = reservation.user_reserving
        items = []
        for item in reservation.reservation_items:
            food = item.food_detail
            items.append({
                "foodname": food.foodname,
                "category": food.food_category,
                "price": food.price,
                "quantity": item.food_qty,
                "total_price": food.price * item.food_qty
            })
        result.append({
            "reservation_id": reservation.id,
            "customer_name": user.username,
            "customer_email": user.email,
            "customer_phone": user.Phonenumber,
            "number_of_customers": reservation.number_user,
            "date": reservation.date,
            "time": reservation.time,
            "items": items,
            "status": reservation.status,
            "rejection_reason": reservation.rejection_reason
        })

    return result


#add multiple food after reserving a seat
@router.post('/hotel/add/{reserve_id}/{food_id}')
def add_food(reserve_id: int,food_id: int,food_qty: int = Form(...),db: Session = Depends(get_db)):
    
    reservation = db.query(Reserve).filter(Reserve.id == reserve_id).first()

    if not reservation:
        raise HTTPException(status_code=404, detail="Reservation not found")

    new_food = db.query(Food).filter(Food.id == food_id).first()

    if not new_food:
        raise HTTPException(status_code=404, detail="Food not found")

    adding_food = ReservationDetails(reserve_id=reserve_id,food_id=food_id,food_qty=food_qty)

    db.add(adding_food)
    db.commit()
    db.refresh(adding_food)

    return {"message": "Food added successfully",
             "reserve_id": reservation.id
             }


#Delete the resrevation
@router.delete('/hotel/delete/{res_id}')
def delete_res(res_id:int,db:Session =Depends(get_db)):
    res_del = db.query(ReservationDetails).filter(ReservationDetails.id == res_id).first()
    if not res_del:
        raise HTTPException(status_code=404,detail="Not Found")
    db.delete(res_del)
    db.commit()
    return {'message':"Your Reservation is Deleted"}


#to view all food in user page
@router.get('/foodView')
def view_food(db: Session = Depends(get_db)):
    foods = db.query(Food).all()

    return foods


#Delete Food
@router.delete('/hotel/DeleteFood/{food_id}')
def delete_food(food_id:int,db:Session=Depends(get_db)):
    food_del = db.query(Food).filter(Food.id == food_id).first()
    if not food_del:
        raise HTTPException(status_code=404,detail="Not Found")
    db.delete(food_del)
    db.commit()
    return {'message':"Your Reserved Food is Deleted"}


# ADMIN: APPROVE OR REJECT A RESERVATION
@router.put('/admin/reservations/{reserve_id}/decision')
def reservation_decision(reserve_id: int,status: str = Form(...),rejection_reason: str = Form(None),db: Session = Depends(get_db)):

    # Find reservation
    reservation = db.query(Reserve).filter(Reserve.id == reserve_id).first()

    if not reservation:
        raise HTTPException(status_code=404,detail="Reservation not found")

    # Check status
    if status not in ["Approved", "Rejected"]:
        raise HTTPException(status_code=400,detail="Invalid reservation status")

    # If rejected, reason is required
    if status == "Rejected":
        if not rejection_reason or not rejection_reason.strip():
            raise HTTPException(status_code=400,detail="Please provide a rejection reason")
        reservation.status = "Rejected"
        reservation.rejection_reason = rejection_reason.strip()

    else:
        reservation.status = "Approved"
        reservation.rejection_reason = None
    db.commit()
    db.refresh(reservation)

    return {
        "message": f"Reservation {status} successfully",
        "reservation_id": reservation.id,
        "status": reservation.status,
        "rejection_reason": reservation.rejection_reason
    }