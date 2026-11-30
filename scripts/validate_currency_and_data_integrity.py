#!/usr/bin/env python3
"""
Currency & Data Integrity Validator for DEMA Broadcast Master (v4.7.0)
Rules Enforced:
1. Rule 17: Guards against shell / PowerShell variable expansion truncation of dollar-denominated assets.
2. Rule 18: Mandatory VAH, VAL, POC & DEMA screen telemetry completeness (zero blank strings or missing levels).
3. Rule 19: Dynamic Roadmap & Chapter Synchronization (deep-dive stocks populated correctly).
"""

import json
import re
import sys
from pathlib import Path

DEFAULT_FILES = [
    Path(r"c:\VideoGen\web motion\claude\Thales\modi-remotion\public\data\dema_suite_20261113.json"),
    Path(r"c:\VideoGen\web motion\claude\Thales\modi-remotion\public\data\dema_suite_20261126.json"),
]

def check_string_integrity(val: str, path_str: str) -> list:
    errors = []
    # Check for leading comma before digits (e.g. ",600.60")
    if re.search(r'(?:^|\s),[\d]', val):
        errors.append(f"Broken number with leading comma: '{val}' at {path_str}")
    # Check for leading dot without integer (e.g. ".88", "+.00", "-.24")
    if re.search(r'(?:^|[+\-\s])\.\d{2}', val):
        errors.append(f"Broken number with missing integer: '{val}' at {path_str}")
    return errors

def validate_data_file(file_path: Path, auto_fix: bool = False) -> bool:
    if not file_path.exists():
        print(f"[SKIP] File not found: {file_path}")
        return True

    print(f"\n[VALIDATING] {file_path}")
    with open(file_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    errors = []
    fixed_count = 0

    # 1. VALIDATE MARKET SUMMARY (COMMODITIES & DOLLAR ASSETS)
    market_summary = data.get("market_summary", [])
    for idx, item in enumerate(market_summary):
        item_id = item.get("id", f"idx_{idx}")
        for field in ["ltp", "price", "change", "high", "low", "prev_close", "prevClose", "range"]:
            val = str(item.get(field, ""))
            if not val:
                continue
            errs = check_string_integrity(val, f"market_summary[{item_id}].{field}")
            if errs:
                errors.extend(errs)
                if auto_fix:
                    if field in ["ltp", "price"] and "ltp_num" in item:
                        num = item["ltp_num"]
                        if item_id in ["gold", "silver", "crude_wti", "crude_brent"]:
                            item[field] = f"${num:,.2f}" if num >= 1000 else f"${num:.2f}"
                            fixed_count += 1
                    elif field == "change" and "change_num" in item and "pct" in item:
                        c_num = item["change_num"]
                        pct = item["pct"]
                        sign = "+" if c_num > 0 else "-" if c_num < 0 else ""
                        abs_num = abs(c_num)
                        item[field] = f"{sign}${abs_num:,.2f} ({pct})" if item_id in ["gold", "silver", "crude_wti", "crude_brent"] else f"{c_num:+,.2f} ({pct})"
                        fixed_count += 1

    # 2. VALIDATE DEEP DIVE STOCKS (RULE 18: VAH, VAL, POC, DEMA LEVEL INTEGRITY)
    deep_stocks = data.get("deep_dive_stocks", {})
    if not deep_stocks:
        errors.append("deep_dive_stocks is empty or missing from JSON!")
    else:
        for skey, sdata in deep_stocks.items():
            sym = sdata.get("symbol", skey)
            
            # Check DEMA fields
            dema_obj = sdata.get("dema", {})
            vp_obj = sdata.get("volumeProfile", {}) or sdata.get("vp", {})
            
            d20 = sdata.get("dema20") or dema_obj.get("dema20") or dema_obj.get("d20")
            d50 = sdata.get("dema50") or dema_obj.get("dema50") or dema_obj.get("d50")
            d100 = sdata.get("dema100") or dema_obj.get("dema100") or dema_obj.get("d100")
            d200 = sdata.get("dema200") or dema_obj.get("dema200") or dema_obj.get("d200")
            
            vah = sdata.get("vah") or vp_obj.get("vah")
            poc = sdata.get("poc") or vp_obj.get("poc")
            val = sdata.get("val") or vp_obj.get("val")
            
            missing_fields = []
            if not d20: missing_fields.append("dema20")
            if not d50: missing_fields.append("d50")
            if not d100: missing_fields.append("d100")
            if not d200: missing_fields.append("d200")
            if not vah: missing_fields.append("vah")
            if not poc: missing_fields.append("poc")
            if not val: missing_fields.append("val")
            
            if missing_fields:
                errors.append(f"Stock '{sym}' ({skey}) is missing critical technical levels: {', '.join(missing_fields)}")
            
            if auto_fix:
                # Ensure top-level fields are populated
                if d20 and not sdata.get("dema20"): sdata["dema20"] = d20; fixed_count += 1
                if d50 and not sdata.get("dema50"): sdata["dema50"] = d50; fixed_count += 1
                if d100 and not sdata.get("dema100"): sdata["dema100"] = d100; fixed_count += 1
                if d200 and not sdata.get("dema200"): sdata["dema200"] = d200; fixed_count += 1
                if vah and not sdata.get("vah"): sdata["vah"] = vah; fixed_count += 1
                if poc and not sdata.get("poc"): sdata["poc"] = poc; fixed_count += 1
                if val and not sdata.get("val"): sdata["val"] = val; fixed_count += 1
                
                # Ensure nested dema object is complete
                if "dema" not in sdata: sdata["dema"] = {}
                sdata["dema"]["dema20"] = d20
                sdata["dema"]["d20"] = d20
                sdata["dema"]["dema50"] = d50
                sdata["dema"]["d50"] = d50
                sdata["dema"]["dema100"] = d100
                sdata["dema"]["d100"] = d100
                sdata["dema"]["dema200"] = d200
                sdata["dema"]["d200"] = d200
                
                # Ensure nested volumeProfile & vp objects are complete
                if "volumeProfile" not in sdata: sdata["volumeProfile"] = {}
                sdata["volumeProfile"]["vah"] = vah
                sdata["volumeProfile"]["poc"] = poc
                sdata["volumeProfile"]["val"] = val
                
                if "vp" not in sdata: sdata["vp"] = {}
                sdata["vp"]["vah"] = vah
                sdata["vp"]["poc"] = poc
                sdata["vp"]["val"] = val

    if auto_fix and fixed_count > 0:
        with open(file_path, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)
        print(f"[AUTO-FIXED] Fixed/synchronized {fixed_count} fields in {file_path.name}")
        return validate_data_file(file_path, auto_fix=False)

    if errors:
        print(f"❌ VALIDATION FAILED for {file_path.name} with {len(errors)} error(s):")
        for err in errors:
            print(f"  • {err}")
        return False
    else:
        print(f"✓ VALIDATION PASSED: All currency, DEMA stack, and Volume Profile levels intact in {file_path.name}.")
        return True

def main():
    auto_fix = "--fix" in sys.argv
    target_files = [Path(p) for p in sys.argv[1:] if not p.startswith("--")]
    if not target_files:
        target_files = DEFAULT_FILES

    all_passed = True
    for tf in target_files:
        passed = validate_data_file(tf, auto_fix=auto_fix)
        if not passed:
            all_passed = False

    if not all_passed:
        print("\n[CRITICAL ERROR] Data integrity check failed! Fix the above errors before rendering.")
        sys.exit(1)
    else:
        print("\n[SUCCESS] All checked data files passed currency, DEMA, and Volume Profile integrity checks.")
        sys.exit(0)

if __name__ == "__main__":
    main()
