from motor.motor_asyncio import AsyncIOMotorClient
from config.settings import settings
import logging

logger = logging.getLogger(__name__)

client: AsyncIOMotorClient = None
db = None


async def connect_db():
    """Connect to MongoDB."""
    global client, db
    client = AsyncIOMotorClient(settings.MONGODB_URL)
    db = client[settings.MONGODB_DB_NAME]
    # Create indexes
    await create_indexes()
    logger.info(f"Connected to MongoDB: {settings.MONGODB_DB_NAME}")


async def disconnect_db():
    """Disconnect from MongoDB."""
    global client
    if client:
        client.close()
        logger.info("MongoDB disconnected")


async def create_indexes():
    """Create database indexes for performance."""
    # Users
    await db.users.create_index("email", unique=True)
    await db.users.create_index("username", unique=True)
    # Chats
    await db.chats.create_index("session_id")
    await db.chats.create_index("user_id")
    await db.chats.create_index([("created_at", -1)])
    # Documents
    await db.documents.create_index("filename")
    await db.documents.create_index("user_id")
    # Devices
    await db.devices.create_index("device_type")
    # Analytics
    await db.analytics.create_index([("timestamp", -1)])


def get_db():
    """Get the database instance."""
    return db
