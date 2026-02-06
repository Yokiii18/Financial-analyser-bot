import asyncio
import os
from app.services.ai_advisor import generate_financial_insight

# Mock data
summary = {
    "total_revenue": 50000.0,
    "total_expenses": 30000.0,
    "net_profit": 20000.0
}

async def main():
    print("Testing generate_financial_insight...")
    try:
        result = await generate_financial_insight(summary)
        print("\n--- RESULT ---")
        print(result)
        print("--- END RESULT ---")
    except Exception as e:
        print(f"FATAL ERROR: {e}")

if __name__ == "__main__":
    # Ensure env var is set if needed, though ai_advisor.py has it hardcoded for now (clean up later)
    asyncio.run(main())
