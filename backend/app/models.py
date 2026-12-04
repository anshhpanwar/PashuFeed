
from datetime import datetime

from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    ForeignKey,
    Integer,
    Numeric,
    String,
    Text,
    UniqueConstraint,
)

from app.database import Base


# 1. User accounts
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    phone = Column(String(15), unique=True, nullable=False, index=True)
    email = Column(String(255), unique=True, nullable=True)
    password_hash = Column(String(255), nullable=False)

    # buying, selling, or both
    account_mode = Column(String(20), nullable=False, default="both")

    state = Column(String(100), nullable=True)
    district = Column(String(100), nullable=True)
    town = Column(String(100), nullable=True)
    pin_code = Column(String(10), nullable=True)
    search_radius_km = Column(Integer, default=25)

    created_at = Column(DateTime, default=datetime.utcnow)


# 2. Feed ingredients
class FeedIngredient(Base):
    __tablename__ = "feed_ingredients"

    id = Column(Integer, primary_key=True, index=True)
    slug = Column(String(60), unique=True, nullable=False)
    name = Column(String(100), nullable=False)


# 3. Seller listings
class Listing(Base):
    __tablename__ = "listings"

    id = Column(Integer, primary_key=True, index=True)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    ingredient_id = Column(
        Integer, ForeignKey("feed_ingredients.id"), nullable=False
    )

    quantity_kg = Column(Numeric(10, 3), nullable=False)
    price_per_kg = Column(Numeric(10, 2), nullable=False)
    minimum_order_kg = Column(Numeric(10, 3), nullable=True)

    availability = Column(String(50), nullable=False)
    description = Column(Text, nullable=True)
    pickup_area = Column(String(200), nullable=False)
    image_url = Column(String(500), nullable=True)

    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )


# 4. Saved listings
class SavedListing(Base):
    __tablename__ = "saved_listings"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    listing_id = Column(Integer, ForeignKey("listings.id"), nullable=False)

    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (
        UniqueConstraint("user_id", "listing_id"),
    )


# 5. Livestock records
class Animal(Base):
    __tablename__ = "animals"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    name = Column(String(60), nullable=False)
    tag_id = Column(String(30), nullable=False)
    species = Column(String(30), nullable=False)
    breed = Column(String(60), nullable=True)
    age_text = Column(String(30), nullable=True)

    body_weight_kg = Column(Numeric(8, 2), nullable=True)
    milk_yield_l_per_day = Column(Numeric(8, 2), nullable=True)
    lactation_stage = Column(String(30), nullable=True)
    notes = Column(Text, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )

    __table_args__ = (
        UniqueConstraint("owner_id", "tag_id"),
    )


# 6. Ration plan drafts
class RationPlan(Base):
    __tablename__ = "ration_plans"

    id = Column(Integer, primary_key=True, index=True)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    animal_id = Column(Integer, ForeignKey("animals.id"), nullable=True)

    title = Column(String(150), nullable=False)
    species = Column(String(30), nullable=True)
    body_weight_kg = Column(Numeric(8, 2), nullable=True)
    milk_yield_l_per_day = Column(Numeric(8, 2), nullable=True)
    lactation_stage = Column(String(30), nullable=True)
    animal_count = Column(Integer, default=1)

    daily_budget = Column(Numeric(10, 2), nullable=True)
    equipment = Column(String(150), nullable=True)
    constraints = Column(Text, nullable=True)

    status = Column(String(20), default="draft")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )


# 7. Ingredients selected for a ration plan
class RationPlanIngredient(Base):
    __tablename__ = "ration_plan_ingredients"

    id = Column(Integer, primary_key=True, index=True)
    ration_plan_id = Column(
        Integer, ForeignKey("ration_plans.id"), nullable=False
    )
    ingredient_id = Column(
        Integer, ForeignKey("feed_ingredients.id"), nullable=False
    )
    quantity_kg = Column(Numeric(10, 3), nullable=True)


# 8. Buyer enquiries
class Enquiry(Base):
    __tablename__ = "enquiries"

    id = Column(Integer, primary_key=True, index=True)
    buyer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    listing_id = Column(Integer, ForeignKey("listings.id"), nullable=False)

    requested_quantity_kg = Column(Numeric(10, 3), nullable=False)
    proposed_price_per_kg = Column(Numeric(10, 2), nullable=True)
    message = Column(Text, nullable=True)

    status = Column(String(20), default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(
        DateTime, default=datetime.utcnow, onupdate=datetime.utcnow
    )


# 9. Orders
class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    enquiry_id = Column(Integer, ForeignKey("enquiries.id"), nullable=True)

    buyer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    listing_id = Column(Integer, ForeignKey("listings.id"), nullable=False)

    quantity_kg = Column(Numeric(10, 3), nullable=False)
    unit_price = Column(Numeric(10, 2), nullable=False)
    total_amount = Column(Numeric(12, 2), nullable=False)

    status = Column(String(30), default="pending")
    created_at = Column(DateTime, default=datetime.utcnow)


# 10. Buyer-seller conversations
class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    buyer_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    seller_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    listing_id = Column(Integer, ForeignKey("listings.id"), nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)


# 11. Individual messages
class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(
        Integer, ForeignKey("conversations.id"), nullable=False
    )
    sender_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    text = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
