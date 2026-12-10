from pydantic import BaseModel
from typing import List


class Business(BaseModel):
    name: str
    address: str
    phone: str
    gstin: str = ""


class Customer(BaseModel):
    name: str
    address: str
    phone: str
    gstin: str = ""


class Item(BaseModel):
    description: str
    quantity: float
    price: float
    gst: float


class Invoice(BaseModel):
    business: Business
    customer: Customer
    items: List[Item]