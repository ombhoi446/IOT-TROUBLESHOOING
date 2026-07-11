from fastapi import APIRouter, HTTPException, Depends
from typing import List, Optional
from bson import ObjectId
from datetime import datetime
from schemas.schemas import Device, DiagnoseRequest, DiagnoseResponse, FirmwareCheckRequest, FirmwareCheckResponse
from database.connection import get_db
from services.ai_service import AIService
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
ai_service = AIService()

# Sample device registry (in production, load from DB)
DEVICE_REGISTRY = [
    {
        "id": "esp32-wroom-32",
        "name": "ESP32-WROOM-32",
        "manufacturer": "Espressif",
        "model": "ESP32-WROOM-32",
        "category": "microcontroller",
        "protocols": ["WiFi", "Bluetooth", "BLE", "MQTT", "HTTP", "I2C", "SPI"],
        "firmware_versions": ["5.1.2", "5.0.4", "4.4.7", "4.3.5"],
        "known_issues": ["WiFi disconnect on 2.4GHz congestion", "BLE GATT timeout", "OTA rollback"],
        "documentation_url": "https://docs.espressif.com/projects/esp-idf/",
    },
    {
        "id": "nodemcu-v3",
        "name": "NodeMCU v3",
        "manufacturer": "LoLin",
        "model": "NodeMCU v3 (ESP8266)",
        "category": "microcontroller",
        "protocols": ["WiFi", "MQTT", "HTTP", "I2C", "SPI"],
        "firmware_versions": ["3.0.0", "2.7.4", "2.6.3"],
        "known_issues": ["Boot loop with CH340 driver", "GPIO conflict with LED", "AT firmware baud"],
        "documentation_url": "https://nodemcu.readthedocs.io/",
    },
    {
        "id": "raspberry-pi-4b",
        "name": "Raspberry Pi 4 Model B",
        "manufacturer": "Raspberry Pi Foundation",
        "model": "Raspberry Pi 4B",
        "category": "single_board_computer",
        "protocols": ["WiFi", "Ethernet", "Bluetooth", "GPIO", "USB", "I2C", "SPI"],
        "firmware_versions": ["bookworm", "bullseye", "buster"],
        "known_issues": ["SD card corruption", "USB boot", "Thermal throttling", "SSH key generation"],
        "documentation_url": "https://www.raspberrypi.com/documentation/",
    },
]


@router.get("/devices")
async def get_devices(category: Optional[str] = None, protocol: Optional[str] = None):
    """Get list of supported IoT devices."""
    devices = DEVICE_REGISTRY
    if category:
        devices = [d for d in devices if d["category"] == category]
    if protocol:
        devices = [d for d in devices if protocol in d["protocols"]]
    return {"devices": devices, "total": len(devices)}


@router.get("/device/{device_id}")
async def get_device(device_id: str):
    """Get detailed info for a specific device."""
    device = next((d for d in DEVICE_REGISTRY if d["id"] == device_id), None)
    if not device:
        raise HTTPException(404, detail=f"Device '{device_id}' not found")
    return device


@router.post("/diagnose", response_model=DiagnoseResponse)
async def diagnose_device(request: DiagnoseRequest):
    """
    Run AI-powered diagnosis on a device issue.
    Uses RAG + IBM Granite for accurate step-by-step guidance.
    """
    result = await ai_service.diagnose(
        device_id=request.device_id,
        device_name=request.device_name,
        issue_description=request.issue_description,
        error_code=request.error_code,
        firmware_version=request.firmware_version,
    )
    return DiagnoseResponse(**result)


@router.post("/firmware-check", response_model=FirmwareCheckResponse)
async def check_firmware(request: FirmwareCheckRequest):
    """Check if a firmware update is available."""
    device = next((d for d in DEVICE_REGISTRY if d["id"] == request.device_id), None)
    if not device:
        raise HTTPException(404, detail="Device not found")

    versions = device.get("firmware_versions", [])
    latest = versions[0] if versions else request.current_version
    update_available = (request.current_version != latest and bool(versions))

    return FirmwareCheckResponse(
        device_id=request.device_id,
        current_version=request.current_version,
        latest_version=latest,
        update_available=update_available,
        changelog=f"See official changelog at {device['documentation_url']}" if update_available else None,
        update_instructions="Use OTA updater or USB flash" if update_available else None,
        critical_update=False,
    )


@router.post("/compatibility")
async def check_compatibility(device_ids: List[str]):
    """Check compatibility between multiple devices."""
    devices = [d for d in DEVICE_REGISTRY if d["id"] in device_ids]
    if len(devices) < 2:
        return {"compatible": False, "reason": "Need at least 2 known devices"}

    common_protocols = set(devices[0]["protocols"])
    for d in devices[1:]:
        common_protocols &= set(d["protocols"])

    return {
        "devices": [d["name"] for d in devices],
        "compatible": bool(common_protocols),
        "common_protocols": list(common_protocols),
        "recommended_protocol": list(common_protocols)[0] if common_protocols else None,
    }


@router.post("/network-test")
async def network_test(device_id: str, db=Depends(get_db)):
    """Simulate a network diagnostic test for an IoT device."""
    return {
        "device_id": device_id,
        "ping_latency_ms": 12,
        "signal_strength_dbm": -62,
        "packet_loss_percent": 0.2,
        "dns_resolution_ms": 8,
        "mqtt_broker_reachable": True,
        "http_connectivity": True,
        "recommendation": "Network is healthy. Check device-side configuration if issues persist.",
    }
