import openpyxl
import json

# Load the workbook
wb = openpyxl.load_workbook('Edward and Mary TRIP Sample 112925-2.xlsm', keep_vba=True, data_only=False)

analysis = {
    "sheets": [],
    "total_sheets": len(wb.sheetnames),
    "sheet_names": wb.sheetnames
}

# Analyze each sheet
for sheet_name in wb.sheetnames:
    ws = wb[sheet_name]
    
    sheet_info = {
        "name": sheet_name,
        "max_row": ws.max_row,
        "max_column": ws.max_column,
        "data_rows": []
    }
    
    # Get first 25 rows of data
    for row_idx in range(1, min(26, ws.max_row + 1)):
        row_data = {}
        has_data = False
        for col_idx in range(1, min(15, ws.max_column + 1)):  # First 14 columns
            cell = ws.cell(row=row_idx, column=col_idx)
            if cell.value is not None:
                has_data = True
                col_letter = openpyxl.utils.get_column_letter(col_idx)
                is_formula = str(cell.value).startswith('=')
                row_data[col_letter] = {
                    "value": str(cell.value)[:100],  # Limit string length
                    "is_formula": is_formula
                }
        
        if has_data:
            sheet_info["data_rows"].append({
                "row": row_idx,
                "cells": row_data
            })
    
    # Check for merged cells
    sheet_info["merged_cells_count"] = len(ws.merged_cells.ranges) if ws.merged_cells else 0
    
    analysis["sheets"].append(sheet_info)

wb.close()

# Save to JSON file
with open('excel_analysis.json', 'w', encoding='utf-8') as f:
    json.dump(analysis, f, indent=2, ensure_ascii=False)

print("Analysis saved to excel_analysis.json")
print(f"Total sheets: {analysis['total_sheets']}")
print(f"Sheet names: {', '.join(analysis['sheet_names'])}")
