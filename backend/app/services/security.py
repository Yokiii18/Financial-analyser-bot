from cryptography.fernet import Fernet
import os

# In a real app, this key should be loaded from a secure environment variable
# and rotated properly. For this demo, we generate one if not present, but
# it won't persist across restarts if we rely on generation.
# We should use a fixed key from ENV.

KEY = os.getenv("ENCRYPTION_KEY")
if not KEY:
    # Generate a key for development if not provided, but warn about persistence
    KEY = Fernet.generate_key()
    # In production, raise error
    print(f"WARNING: ENCRYPTION_KEY not set. Using generated key: {KEY.decode()}")

cipher_suite = Fernet(KEY)

def encrypt_data(data: bytes) -> bytes:
    return cipher_suite.encrypt(data)

def decrypt_data(data: bytes) -> bytes:
    return cipher_suite.decrypt(data)

def encrypt_file(file_path: str):
    with open(file_path, "rb") as f:
        data = f.read()
    encrypted_data = encrypt_data(data)
    with open(file_path, "wb") as f:
        f.write(encrypted_data)

def decrypt_file_to_memory(file_path: str) -> bytes:
    with open(file_path, "rb") as f:
        encrypted_data = f.read()
    return decrypt_data(encrypted_data)
