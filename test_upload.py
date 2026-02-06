import httpx

url = "http://127.0.0.1:8000/api/v1/upload"
files = {'files': open('d:/OneDrive/Desktop/Financial Health Bot/test_data.csv', 'rb')}

try:
    response = httpx.post(url, files=files, timeout=60.0)
    print(response.status_code)
    print(response.json())
except Exception as e:
    print(e)
