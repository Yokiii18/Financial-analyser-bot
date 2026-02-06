from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
import shutil
import os
from app.services.file_processing import process_file

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_files(files: List[UploadFile] = File(...)):
    uploaded_files_info = []
    for file in files:
        file_location = f"{UPLOAD_DIR}/{file.filename}"
        try:
            with open(file_location, "wb+") as file_object:
                shutil.copyfileobj(file.file, file_object)
            
            # Encrypt the file immediately
            from app.services.security import encrypt_file
            encrypt_file(file_location)
            
            # Process the file asynchronously or synchronously
            processing_result = await process_file(file_location) 
            
            uploaded_files_info.append({
                "filename": file.filename, 
                "location": file_location, 
                "status": "uploaded",
                "analysis": processing_result
            })
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Could not upload file {file.filename}: {str(e)}")
            
    return {"message": "Files uploaded successfully", "files": uploaded_files_info}
