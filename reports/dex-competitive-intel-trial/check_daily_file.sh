#!/bin/bash
# 檢查當天的 dex-daily 報告文件是否存在

DAILY_DIR="/Users/soso/Documents/New project/reports/dex-daily"
TODAY=$(TZ=Asia/Taipei date +%F)
TODAY_FILE="$DAILY_DIR/$TODAY.md"

echo "檢查日期: $TODAY"
echo "目標文件: $TODAY_FILE"
echo ""

if [ -f "$TODAY_FILE" ]; then
    echo "✓ 文件已存在"
    echo "文件大小: $(wc -l < "$TODAY_FILE") 行"
    echo "最後修改: $(stat -f "%Sm" "$TODAY_FILE")"
    exit 0
else
    echo "✗ 文件不存在"
    echo ""
    echo "最近的可用文件："
    ls -1t "$DAILY_DIR"/*.md 2>/dev/null | head -5 | while read file; do
        echo "  - $(basename "$file") ($(stat -f "%Sm" "$file"))"
    done
    exit 1
fi

