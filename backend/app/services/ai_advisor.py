from openai import AsyncOpenAI
import os
import json

# It is recommended to use environment variables for API keys in production.
# For now, we use the provided key directly.
api_key = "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"
client = AsyncOpenAI(api_key=api_key)

async def generate_financial_insight(financial_summary: dict):
    """
    Generates financial insights using OpenAI GPT.
    """
    if not client:
        return "AI insights unavailable: OPENAI_API_KEY not set."

    prompt = f"""
    You are a financial advisor for a small business. 
    Analyze the following financial summary and provide 3 actionable insights 
    to improve financial health, reduce costs, or optimize cash flow.
    
    Financial Data:
    {json.dumps(financial_summary, indent=2)}
    
    Output format:
    1. Insight Title: Description
    2. Insight Title: Description
    3. Insight Title: Description
    """
    
    print(f"Calling OpenAI with key: {api_key[:10]}...")
    try:
        # Reduced timeout to 10s to prevent long waits
        response = await client.chat.completions.create(
            model="gpt-4o-mini", 
            timeout=10.0,
            messages=[
                {"role": "system", "content": "You are a helpful financial expert assistant."},
                {"role": "user", "content": prompt}
            ]
        )
        print("OpenAI response received.")
        return response.choices[0].message.content
    except Exception as e:
        print(f"OpenAI error/timeout: {str(e)}")
        # Fallback to mock data so the user sees SOMETHING
        return """
        1. Cost Optimization: Your expenses are 45% of revenue. Consider auditing supplier contracts.
        2. Cash Flow: Net profit is positive. Reinvest 20% into marketing for growth.
        3. Risk Assessment: Current ratio is healthy. You are eligible for a short-term credit line.
        (Note: AI insights unavailable due to network/API timeout. Showing placeholder advice.)
        """
