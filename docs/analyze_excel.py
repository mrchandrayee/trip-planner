import openpyxl
from openpyxl.utils import get_column_letter

# Load the workbook
wb = openpyxl.load_workbook('Edward and Mary TRIP Sample 112925-2.xlsm', keep_vba=True, data_only=False)

print("=" * 80)
print("WORKBOOK ANALYSIS")
print("=" * 80)

# Analyze each sheet
for sheet_name in wb.sheetnames:
    ws = wb[sheet_name]
    print(f"\n{'=' * 80}")
    print(f"SHEET: {sheet_name}")
    print(f"{'=' * 80}")
    
    # Get dimensions
    print(f"Dimensions: {ws.dimensions}")
    print(f"Max Row: {ws.max_row}, Max Column: {ws.max_column}")
    
    # Sample first 30 rows with data
    print("\nData preview (first 30 rows):")
    for row_idx in range(1, min(31, ws.max_row + 1)):
        row_data = []
        for col_idx in range(1, min(11, ws.max_column + 1)):  # First 10 columns
            cell = ws.cell(row=row_idx, column=col_idx)
            if cell.value is not None:
                formula_marker = " [F]" if str(cell.value).startswith('=') else ""
                row_data.append(f"{cell.coordinate}:{cell.value}{formula_marker}")
        if row_data:
            print(f"  Row {row_idx}: {' | '.join(row_data)}")
    
    # Check for merged cells
    if ws.merged_cells:
        print(f"\nMerged cells: {len(ws.merged_cells.ranges)} ranges")
        for merged_range in list(ws.merged_cells.ranges)[:5]:  # Show first 5
            print(f"  - {merged_range}")
    
    # Check for data validation
    if ws.data_validations and len(ws.data_validations.dataValidation) > 0:
        print(f"\nData validations: {len(ws.data_validations.dataValidation)} found")

# Check for defined names (global)
print(f"\n{'=' * 80}")
print("DEFINED NAMES")
print(f"{'=' * 80}")
if wb.defined_names:
    for name, defn in wb.defined_names.items():
        print(f"{name}: {defn.value if hasattr(defn, 'value') else defn}")
else:
    print("None found")

wb.close()
print("\n" + "=" * 80)
print("ANALYSIS COMPLETE")
print("=" * 80)
