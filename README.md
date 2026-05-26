# 恩物與蒙特梭利教具配對遊戲

這是一個可直接部署到 GitHub Pages 的靜態網頁遊戲，使用者可將福祿貝爾恩物與蒙特梭利教具的圖片卡、文字卡配對。

## 內容範圍

- 福祿貝爾恩物：第一至第十恩物
- 蒙特梭利教具：常見 3-6 歲教室材料，涵蓋感官、數學、語文、日常生活、文化五大領域
- 題組切換：全部、福祿貝爾、蒙特梭利
- 即時計分、嘗試次數與完成提示
- 所有圖片皆為內建 SVG 插畫，不依賴外部素材

福祿貝爾原典明確編號的是第一至第六恩物；第七至第十恩物是後來教具系統中常見的延伸分類，本遊戲採教學現場常見的 1-10 呈現方式。

蒙特梭利教具沒有單一全球固定的「全部」清單，因此本遊戲收錄的是 3-6 歲環境中常見且具代表性的完整分類項目。

## 本機預覽

直接開啟 `index.html` 即可遊玩，或使用簡易伺服器：

```bash
python -m http.server 5500
```

然後開啟：

```text
http://localhost:5500
```

## 發布到 GitHub Pages

1. 在 GitHub 建立一個新 repository。
2. 將本資料夾中的 `index.html`、`styles.css`、`script.js`、`README.md` 推上去。
3. 到 repository 的 `Settings` → `Pages`。
4. 在 `Build and deployment` 選擇 `Deploy from a branch`。
5. Branch 選 `main`，資料夾選 `/root`，儲存後等待部署完成。
