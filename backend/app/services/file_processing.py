import pandas as pd
import os
from app.services.ai_advisor import generate_financial_insight

async def process_file(file_path: str):
    """
    Process the uploaded file (CSV/Excel) and extract financial data.
    This is a placeholder for the actual processing logic.
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError(f"File not found: {file_path}")
    
    file_ext = os.path.splitext(file_path)[1].lower()
    
    try:
        from app.services.security import decrypt_file_to_memory
        import io
        
        file_content = decrypt_file_to_memory(file_path)
        
        if file_ext == '.csv':
            df = pd.read_csv(io.BytesIO(file_content))
        elif file_ext in ['.xlsx', '.xls']:
            df = pd.read_excel(io.BytesIO(file_content))
        else:
            return {"error": "Unsupported file format"}
            
        if 'Revenue' not in df.columns or 'Expenses' not in df.columns:
             return {"error": "Missing required columns: Revenue, Expenses"}
        
        total_revenue = df['Revenue'].sum()
        total_expenses = df['Expenses'].sum()
        net_profit = total_revenue - total_expenses
        
        return {
            "summary": {
                "total_revenue": float(total_revenue),
                "total_expenses": float(total_expenses),
                "net_profit": float(net_profit)
            },
            "ai_insights": await generate_financial_insight({
                "total_revenue": float(total_revenue),
                "total_expenses": float(total_expenses),
                "net_profit": float(net_profit)
            }),
            "data_preview": df.head().to_dict(orient='records')
        }
        
    except Exception as e:
        return {"error": str(e)}
