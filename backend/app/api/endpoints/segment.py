from fastapi import APIRouter, File, UploadFile
from typing import Dict, Any

router = APIRouter()

@router.post("/segment")
async def segment_lesion(file: UploadFile = File(...)) -> Dict[str, Any]:
    # Mock segmentation output
    return {
        "segmentation_mask_url": "/static/masks/dummy_mask.png",
        "lesion_statistics": {
            "area_pixels": 4500,
            "border_irregularity_index": 0.75,
            "diameter_mm": 6.5
        }
    }
