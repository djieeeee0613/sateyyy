# 沙爹檔 Satay Kopitiam

在馬來西亞老 kopitiam 門口開一檔沙爹的網頁小遊戲。純 HTML / CSS / JavaScript，所有美術都是 SVG，不需要安裝任何東西。

## 玩法（6 個步驟）

1. **打醃料 Bancuh Perapan**：把紅蔥頭、蒜頭、香茅、薑黃等丟進果汁機，按住「打碎」。
2. **醃肉 Perap Daging**：選雞、牛或羊肉，點碗抓一抓，再選醃多久。
3. **串肉 Cucuk Satay**：先泡竹籤，指針到綠色區時按「串！」，共 5 串、每串 3 塊。
4. **炭烤 Bakar**：點肉串翻面、扇火、刷油。肉串下面的小條是背面熟度。
5. **煮花生醬 Kuah Kacang**：放材料，按住「小火慢煮」，停在綠色區。
6. **擺盤 Hidang**：加小黃瓜、紅洋蔥、米糕，上菜看結局。

總共 **17 種結局**，解鎖紀錄存在瀏覽器的 localStorage。

## 檔案結構

```
index.html             入口
css/style.css          樣式
js/i18n.js             三語字典（繁中 / English / Bahasa Melayu），改翻譯改這裡
js/guests.js           首頁座位上可以點的客人
js/bgm.js              背景音樂與環境音（音量在檔案最上面調）
js/art.js              SVG 圖示與場景元件
js/game.js             遊戲流程、計分、結局
assets/audio/           背景音樂與環境音 MP3
assets/bg-shophouse.svg 首頁：kopitiam 店屋外觀
assets/bg-kopitiam.svg  遊戲背景：kopitiam 店內
```

## 本機測試

用瀏覽器直接開 `index.html` 也能玩；如果圖片沒出來，改用本機伺服器：

```powershell
python -m http.server 8000
```

然後打開 http://localhost:8000

## 發佈到 GitHub Pages

```powershell
git init
git add .
git commit -m "沙爹檔 Satay Kopitiam"
git branch -M main
git remote add origin https://github.com/<你的帳號>/<repo 名稱>.git
git push -u origin main
```

接著到 GitHub repo：**Settings → Pages → Build and deployment**，Source 選 **Deploy from a branch**，Branch 選 **main / (root)**，按 Save。
等一兩分鐘就會出現在 `https://<你的帳號>.github.io/<repo 名稱>/`。

> 更新程式後，記得把 `index.html` 裡的 `?v=` 數字加一，玩家的瀏覽器才不會吃到舊的快取。

## 音樂來源

兩段音檔都是 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)（公眾領域貢獻），可自由使用，這裡仍標明出處。

| 檔案 | 用途 | 來源 | 作者／上傳者 |
| --- | --- | --- | --- |
| `assets/audio/rasa-sayang-cc0.mp3` | 背景音樂 | [Rasa Sayang.ogg — Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rasa_Sayang.ogg)（使用 MP3 轉檔版） | Syntax Media |
| `assets/audio/kopitiam-cc0.mp3` | 馬來西亞咖啡店環境音 | [Coffeeshop.wav — Freesound](https://freesound.org/people/adoreonline/sounds/510250/)（使用 MP3 預覽版） | adoreonline |

`assets/audio/guest-suit.mp3`（座位客人的一句話）節錄自網路迷因影片 [can you speak english](https://youtu.be/7stqdLJB6R4)，著作權屬原作者，僅供朋友間非商業娛樂，權利人要求即移除。上面的 CC0 說明不包含這個檔案。
