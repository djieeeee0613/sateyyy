/* 沙爹檔：三語字典（繁體中文 / English / Bahasa Melayu）
   要改翻譯只要改這個檔案。{n}、{k} 這類是會被數字取代的位置。 */
(function () {
  'use strict';

  const LANGS = {
    zh: { label: '中文', html: 'zh-Hant' },
    en: { label: 'English', html: 'en' },
    ms: { label: 'Bahasa Melayu', html: 'ms' },
  };

  const UI = {
    docTitle:     { zh: '沙爹檔 Satay Kopitiam', en: 'Satay Kopitiam — a satay stall game', ms: 'Satay Kopitiam — permainan gerai satay' },
    heroAlt:      { zh: '綠色南洋店屋 kopitiam 門口，前面有沙爹推車', en: 'A green shophouse kopitiam with a satay cart out front', ms: 'Kopitiam rumah kedai hijau dengan kereta sorong satay di hadapan' },
    subtitle:     { zh: '沙爹檔', en: 'Kopitiam Stall', ms: 'Gerai Satay' },
    tagline:      { zh: '在老 kopitiam 門口開一檔沙爹：香茅薑黃打醃料、竹籤串肉、炭火慢烤、熬一鍋花生醬。客人會怎麼說？',
                    en: 'Run a satay stall outside an old kopitiam: blend lemongrass and turmeric, thread the skewers, grill over charcoal and simmer a pot of peanut sauce. What will the customers say?',
                    ms: 'Buka gerai satay di depan kopitiam lama: kisar serai dan kunyit, cucuk daging, bakar atas bara arang dan masak seperiuk kuah kacang. Apa agaknya kata pelanggan?' },
    modeRibbon:   { zh: 'Kopitiam 模式', en: 'Kopitiam Mode', ms: 'Mod Kopitiam' },
    modeDesc:     { zh: '打醃料 → 醃肉 → 串肉 → 炭烤 → 花生醬 → 上菜', en: 'Paste → Marinate → Skewer → Grill → Sauce → Serve', ms: 'Perapan → Perap → Cucuk → Bakar → Kuah → Hidang' },
    start:        { zh: '開檔 ▶', en: 'Open the Stall ▶', ms: 'Buka Gerai ▶' },
    endings:      { zh: '結局圖鑑', en: 'Endings', ms: 'Pengakhiran' },
    open:         { zh: '打開 ›', en: 'Open ›', ms: 'Buka ›' },
    footer:       { zh: '慢慢吃 · Selamat menjamu selera', en: 'Enjoy your meal · Selamat menjamu selera', ms: 'Selamat menjamu selera' },
    language:     { zh: '語言', en: 'Language', ms: 'Bahasa' },
    sound:        { zh: '音效開關', en: 'Toggle sound', ms: 'Bunyi hidup/mati' },
    home:         { zh: '回首頁', en: 'Home', ms: 'Laman utama' },
    close:        { zh: '關閉', en: 'Close', ms: 'Tutup' },

    // 步驟
    step1: { zh: '打醃料', en: 'Blend the Paste', ms: 'Kisar Perapan' },
    step2: { zh: '醃肉', en: 'Marinate', ms: 'Perap Daging' },
    step3: { zh: '串肉', en: 'Skewer', ms: 'Cucuk Satay' },
    step4: { zh: '炭烤', en: 'Grill', ms: 'Bakar' },
    step5: { zh: '煮花生醬', en: 'Peanut Sauce', ms: 'Kuah Kacang' },
    step6: { zh: '擺盤', en: 'Plate Up', ms: 'Hidang' },
    hint1: { zh: '點食材丟進果汁機，再<b>按住「打碎」</b>。經典沙爹少不了香茅和薑黃！',
             en: 'Tap ingredients to drop them in, then <b>hold “Blend”</b>. Classic satay always has lemongrass and turmeric!',
             ms: 'Tekan bahan untuk masukkan ke dalam pengisar, kemudian <b>tekan dan tahan “Kisar”</b>. Satay yang sedap mesti ada serai dan kunyit!' },
    hint2: { zh: '選一種肉，<b>點碗抓一抓</b>讓醬料入味，再決定要醃多久。',
             en: 'Pick a meat, <b>tap the bowl</b> to massage in the paste, then choose how long to marinate it.',
             ms: 'Pilih daging, <b>tekan mangkuk</b> untuk gaul dengan perapan, kemudian pilih berapa lama hendak diperap.' },
    hint3: { zh: '竹籤要<b>先泡水</b>，烤的時候才不會燒起來。指針走到綠色區時按「串！」',
             en: '<b>Soak the skewers first</b> so they don’t burn. Tap “Skewer!” when the marker is in the green.',
             ms: '<b>Rendam lidi dahulu</b> supaya tidak terbakar. Tekan “Cucuk!” bila penanda berada di zon hijau.' },
    hint4: { zh: '<b>點肉串翻面</b>。肉串下面的小條是背面熟度，綠色最剛好。扇火會變旺，刷油更香！',
             en: '<b>Tap a skewer to flip it.</b> The bar underneath shows the underside — green is just right. Fan for more heat, baste for more flavour!',
             ms: '<b>Tekan satay untuk terbalikkan.</b> Bar di bawah menunjukkan bahagian bawah — hijau paling sempurna. Kipas untuk api lebih marak, sapu minyak supaya lebih wangi!' },
    hint5: { zh: '把材料丟進鍋裡，<b>按住「小火慢煮」</b>，讓熬煮條停在綠色區。',
             en: 'Add the ingredients, then <b>hold “Simmer”</b> until the bar sits in the green.',
             ms: 'Masukkan bahan, kemudian <b>tekan dan tahan “Masak”</b> sehingga bar berada di zon hijau.' },
    hint6: { zh: '配上小黃瓜、紅洋蔥和米糕，就可以端給客人了！',
             en: 'Add cucumber, onion and rice cakes, then serve it up!',
             ms: 'Tambah timun, bawang dan nasi impit, kemudian hidangkan!' },
    next:      { zh: '下一步 ▶', en: 'Next ▶', ms: 'Seterusnya ▶' },
    grillDone: { zh: '起爐 ▶', en: 'Done ▶', ms: 'Angkat ▶' },
    serve:     { zh: '上菜！▶', en: 'Serve! ▶', ms: 'Hidang! ▶' },

    // 分頁
    tabSpice:  { zh: '香料', en: 'Spices', ms: 'Rempah' },
    tabSeason: { zh: '調味', en: 'Seasoning', ms: 'Perasa' },
    tabWeird:  { zh: '怪東西', en: 'Odd Stuff', ms: 'Bahan Pelik' },
    tabMeat:   { zh: '選肉', en: 'Meat', ms: 'Daging' },
    tabTime:   { zh: '醃多久', en: 'Time', ms: 'Masa' },
    tabMain:   { zh: '材料', en: 'Ingredients', ms: 'Bahan' },

    // 按鈕
    dump:     { zh: '倒掉', en: 'Empty', ms: 'Buang' },
    blend:    { zh: '按住打碎', en: 'Hold to Blend', ms: 'Tahan untuk Kisar' },
    massage:  { zh: '抓一抓', en: 'Massage', ms: 'Gaul' },
    soak:     { zh: '泡竹籤', en: 'Soak Skewers', ms: 'Rendam Lidi' },
    soaked:   { zh: '泡好了', en: 'Soaked', ms: 'Sudah Direndam' },
    thread:   { zh: '串！', en: 'Skewer!', ms: 'Cucuk!' },
    fan:      { zh: '扇火', en: 'Fan', ms: 'Kipas' },
    oil:      { zh: '刷油', en: 'Baste', ms: 'Sapu Minyak' },
    flipAll:  { zh: '全部翻面', en: 'Flip All', ms: 'Terbalikkan Semua' },
    simmer:   { zh: '按住小火慢煮', en: 'Hold to Simmer', ms: 'Tahan untuk Masak' },
    skewerProgress: { zh: '第 {n} / 5 串 · 這串 {k}/3 塊', en: 'Skewer {n}/5 · {k}/3 pieces', ms: 'Cucuk {n}/5 · {k}/3 ketul' },
    sidesNote: { zh: '點一下加上或拿掉；盤子上的東西可以拖著擺', en: 'Tap to add or remove — drag things on the plate to arrange them', ms: 'Tekan untuk tambah atau buang — seret barang atas pinggan untuk susun sendiri' },

    // HUD 與場景文字
    heat:       { zh: '火力', en: 'Heat', ms: 'Api' },
    simmerLvl:  { zh: '熬煮程度', en: 'Simmer', ms: 'Tahap Masak' },
    chooseMeat: { zh: '↓ 先在下面選一種肉', en: '↓ Pick a meat below', ms: '↓ Pilih daging di bawah' },
    allDone:    { zh: '全部串好了！', en: 'All skewered!', ms: 'Semua siap dicucuk!' },
    marinating: { zh: '醃 {t}…', en: 'Marinating {t}…', ms: 'Memerap {t}…' },

    // 提示訊息
    tooMuch:     { zh: '這個已經放很多了！', en: 'That’s plenty of that already!', ms: 'Yang itu dah banyak sangat!' },
    addFirst:    { zh: '先放一些食材進去！', en: 'Add some ingredients first!', ms: 'Masukkan bahan dulu!' },
    pickMeat:    { zh: '先選一種肉！', en: 'Pick a meat first!', ms: 'Pilih daging dulu!' },
    allSkewered: { zh: '五串都好了，可以去烤了！', en: 'All five done — time to grill!', ms: 'Lima cucuk dah siap, jom bakar!' },
    wokFull:     { zh: '鍋子快滿了！', en: 'The wok is almost full!', ms: 'Kuali dah hampir penuh!' },
    wokEmpty:    { zh: '鍋裡還是空的！', en: 'The wok is still empty!', ms: 'Kuali masih kosong!' },

    // 飄字
    sure:     { zh: '呃…確定？', en: 'Uh… are you sure?', ms: 'Eh… betul ke?' },
    smooth:   { zh: '滑順！', en: 'Smooth!', ms: 'Halus!' },
    absorbed: { zh: '入味了！', en: 'Flavour’s in!', ms: 'Dah meresap!' },
    soaking:  { zh: '泡水中…', en: 'Soaking…', ms: 'Sedang direndam…' },
    perfect:  { zh: '完美！', en: 'Perfect!', ms: 'Sempurna!' },
    nice:     { zh: '不錯', en: 'Nice', ms: 'Bagus' },
    crooked:  { zh: '歪了…', en: 'Crooked…', ms: 'Senget…' },
    sizzle:   { zh: '滋～', en: 'Sizzle!', ms: 'Cesss!' },
    aroma:    { zh: '香味出來了！', en: 'Smells great!', ms: 'Wanginya!' },
    burnt:    { zh: '燒焦了！', en: 'Burnt!', ms: 'Hangus!' },
    odd:      { zh: '這…不太對吧？', en: 'That… doesn’t seem right.', ms: 'Ini… macam tak kena.' },

    // 結果
    endingNo:  { zh: '結局 #{n}', en: 'Ending #{n}', ms: 'Pengakhiran #{n}' },
    customer:  { zh: '客人：「{q}」', en: 'Customer: “{q}”', ms: 'Pelanggan: “{q}”' },
    again:     { zh: '再烤一盤', en: 'Grill Again', ms: 'Bakar Lagi' },
    newEnding: { zh: '新結局！', en: 'New ending!', ms: 'Baharu!' },
    bdPaste:   { zh: '醃料', en: 'Paste', ms: 'Perapan' },
    bdMeat:    { zh: '醃肉', en: 'Marinate', ms: 'Perap' },
    bdSkewer:  { zh: '串肉', en: 'Skewer', ms: 'Cucuk' },
    bdGrill:   { zh: '炭烤', en: 'Grill', ms: 'Bakar' },
    bdSauce:   { zh: '花生醬', en: 'Sauce', ms: 'Kuah' },
    bdSides:   { zh: '配菜', en: 'Sides', ms: 'Sampingan' },
    locked:     { zh: '尚未解鎖', en: 'Locked', ms: 'Belum dibuka' },
    lockedDesc: { zh: '換個做法再試試看吧。', en: 'Try cooking it a different way.', ms: 'Cuba masak dengan cara lain.' },
  };

  // 食材、肉、時間、配菜的名稱
  const NAMES = {
    shallot:    { zh: '紅蔥頭', en: 'Shallot', ms: 'Bawang merah' },
    garlic:     { zh: '蒜頭', en: 'Garlic', ms: 'Bawang putih' },
    lemongrass: { zh: '香茅', en: 'Lemongrass', ms: 'Serai' },
    turmeric:   { zh: '薑黃', en: 'Turmeric', ms: 'Kunyit' },
    galangal:   { zh: '南薑', en: 'Galangal', ms: 'Lengkuas' },
    coriander:  { zh: '芫荽籽', en: 'Coriander seed', ms: 'Ketumbar' },
    cumin:      { zh: '小茴香', en: 'Cumin', ms: 'Jintan putih' },
    gula:       { zh: '椰糖', en: 'Palm sugar', ms: 'Gula Melaka' },
    salt:       { zh: '鹽', en: 'Salt', ms: 'Garam' },
    soy:        { zh: '醬油', en: 'Soy sauce', ms: 'Kicap' },
    oil:        { zh: '油', en: 'Oil', ms: 'Minyak' },
    durian:     { zh: '榴槤', en: 'Durian', ms: 'Durian' },
    kopi:       { zh: '咖啡粉', en: 'Coffee powder', ms: 'Serbuk kopi' },
    condensed:  { zh: '煉乳', en: 'Condensed milk', ms: 'Susu pekat' },
    chicken:    { zh: '雞腿肉', en: 'Chicken thigh', ms: 'Ayam' },
    beef:       { zh: '牛肉', en: 'Beef', ms: 'Daging lembu' },
    mutton:     { zh: '羊肉', en: 'Mutton', ms: 'Kambing' },
    t10:        { zh: '10 分鐘', en: '10 min', ms: '10 minit' },
    t1h:        { zh: '1 小時', en: '1 hour', ms: '1 jam' },
    night:      { zh: '隔夜', en: 'Overnight', ms: 'Semalaman' },
    d3:         { zh: '三天', en: '3 days', ms: '3 hari' },
    peanut:     { zh: '花生碎', en: 'Crushed peanuts', ms: 'Kacang tumbuk' },
    chili:      { zh: '辣椒醬', en: 'Chilli paste', ms: 'Cili boh' },
    santan:     { zh: '椰漿', en: 'Coconut milk', ms: 'Santan' },
    asam:       { zh: '羅望子', en: 'Tamarind', ms: 'Asam jawa' },
    serai:      { zh: '香茅', en: 'Lemongrass', ms: 'Serai' },
    ketchup:    { zh: '番茄醬', en: 'Ketchup', ms: 'Sos tomato' },
    mayo:       { zh: '美乃滋', en: 'Mayonnaise', ms: 'Mayonis' },
    cucumber:   { zh: '小黃瓜', en: 'Cucumber', ms: 'Timun' },
    onion:      { zh: '洋蔥', en: 'Onion', ms: 'Bawang besar' },
    ketupat:    { zh: '米糕', en: 'Rice cakes', ms: 'Nasi impit' },
  };

  const ENDINGS = {
    legend: {
      zh: { name: '加影傳說', desc: '香茅、薑黃、炭香、花生醬全部到位。加影來的老師傅吃了一口，默默把你的照片貼上牆。', quote: '哇，這才叫沙爹啊！' },
      en: { name: 'Kajang Legend', desc: 'Lemongrass, turmeric, smoky char and peanut sauce — all spot on. A veteran satay master from Kajang took one bite and quietly pinned your photo on the wall.', quote: 'Wah, now this is real satay!' },
      ms: { name: 'Legenda Kajang', desc: 'Serai, kunyit, bau arang dan kuah kacang — semuanya cukup rasa. Tukang satay veteran dari Kajang rasa sekali, terus tampal gambar anda di dinding.', quote: 'Wah, ini baru betul satay!' },
    },
    star: {
      zh: { name: '夜市人氣王', desc: '隊伍排到馬路對面，連隔壁賣煎蕊的阿姨都跑來買。', quote: '老闆，再來二十支！' },
      en: { name: 'Night Market Star', desc: 'The queue stretched across the road — even the cendol auntie next door came over to buy some.', quote: 'Boss, twenty more sticks!' },
      ms: { name: 'Raja Pasar Malam', desc: 'Barisan panjang sampai ke seberang jalan. Mak cik cendol sebelah pun datang beli.', quote: 'Boss, tambah dua puluh cucuk!' },
    },
    mutton: {
      zh: { name: '羊肉老饕', desc: '羊肉外焦內嫩、完全沒有羶味，老饕們連連點頭。', quote: '這羊肉可以打包一份給阿嬤嗎？' },
      en: { name: 'Mutton Connoisseur', desc: 'Crispy outside, tender inside and not a hint of gaminess. The regulars can’t stop nodding.', quote: 'Can I take some home for my grandma?' },
      ms: { name: 'Pakar Kambing', desc: 'Rangup di luar, lembut di dalam dan langsung tak hamis. Pelanggan tetap semua angguk setuju.', quote: 'Boleh bungkus sikit untuk nenek saya?' },
    },
    home: {
      zh: { name: '媽媽的味道', desc: '不算完美，但很有家的感覺，就像開齋節時家裡烤的那一盤。', quote: '還蠻好吃的嘛！' },
      en: { name: 'Just Like Mum’s', desc: 'Not perfect, but it tastes like home — like the plate the family grills for Hari Raya.', quote: 'Not bad at all!' },
      ms: { name: 'Air Tangan Mak', desc: 'Tak sempurna, tapi rasa macam masakan rumah — macam satay yang dibakar di rumah masa Hari Raya.', quote: 'Sedap juga ni!' },
    },
    okay: {
      zh: { name: '還可以啦', desc: '能吃，不過大家都禮貌性地多點了幾杯冰奶茶。', quote: '嗯…還可以啦。' },
      en: { name: 'Passable', desc: 'Edible, but everyone politely ordered a few extra iced teas.', quote: 'Hmm… it’s alright, I guess.' },
      ms: { name: 'Boleh Tahan', desc: 'Boleh makan, tapi semua orang tambah order teh ais, sekadar jaga hati.', quote: 'Hmm… boleh la.' },
    },
    disaster: {
      zh: { name: '災難現場', desc: '客人看了一眼，轉身去點烤吐司。', quote: '老闆，我改點吐司就好…' },
      en: { name: 'Total Disaster', desc: 'One look, and the customer turned around and ordered toast instead.', quote: 'Uh… just the toast for me, thanks.' },
      ms: { name: 'Bencana', desc: 'Pelanggan pandang sekali, terus tukar order roti bakar.', quote: 'Boss, saya order roti bakar sajalah…' },
    },
    durian: {
      zh: { name: '榴槤沙爹', desc: '整條街都聞到了。一半的人逃跑，另一半在排隊。', quote: '這是…什麼新口味？！' },
      en: { name: 'Durian Satay', desc: 'The whole street can smell it. Half the people ran away; the other half are queuing.', quote: 'What… new flavour is this?!' },
      ms: { name: 'Satay Durian', desc: 'Satu jalan boleh bau. Separuh orang lari, separuh lagi beratur.', quote: 'Ini… perisa baru apa ni?!' },
    },
    kopi: {
      zh: { name: '咖啡沙爹', desc: 'Kopitiam 限定創意料理，烤肉吃起來像早上那杯咖啡烏。', quote: '老闆，你是不是把早餐和晚餐搞混了？' },
      en: { name: 'Kopi Satay', desc: 'A kopitiam exclusive. The meat tastes just like your morning kopi O.', quote: 'Boss, did you mix up breakfast and dinner?' },
      ms: { name: 'Satay Kopi', desc: 'Menu istimewa kopitiam. Rasa dagingnya sebiji macam kopi O pagi tadi.', quote: 'Boss, tertukar sarapan dengan makan malam ke?' },
    },
    fire: {
      zh: { name: '竹籤大火', desc: '竹籤沒泡水，烤到一半整排燒起來。趕來的消防員順便買了十支。', quote: '著火了！著火了！' },
      en: { name: 'Skewers on Fire', desc: 'The skewers weren’t soaked, and halfway through the whole row went up in flames. The firefighters bought ten sticks while they were there.', quote: 'Fire! Fire!' },
      ms: { name: 'Lidi Terbakar', desc: 'Lidi tak direndam, separuh jalan terus terbakar satu barisan. Bomba yang datang pun sempat beli sepuluh cucuk.', quote: 'Api! Api!' },
    },
    charcoal: {
      zh: { name: '黑炭串', desc: '肉跟炭已經分不出來了，可以直接丟回爐子當燃料。', quote: '這是炭還是肉？' },
      en: { name: 'Charcoal Sticks', desc: 'You can’t tell the meat from the charcoal anymore. Might as well toss it back in as fuel.', quote: 'Is this… charcoal or meat?' },
      ms: { name: 'Satay Arang', desc: 'Dah tak boleh beza daging dengan arang. Campak balik dalam pemanggang buat bahan api.', quote: 'Ini arang ke daging?' },
    },
    raw: {
      zh: { name: '半生不熟', desc: '裡面還是粉紅色的，客人默默放下竹籤。', quote: '老闆，這個…還沒熟吧？' },
      en: { name: 'Half-Cooked', desc: 'Still pink inside. The customer quietly put the stick down.', quote: 'Boss, isn’t this… still raw?' },
      ms: { name: 'Separuh Masak', desc: 'Dalamnya masih merah jambu. Pelanggan letak balik lidi senyap-senyap.', quote: 'Boss, ini… belum masak lagi kan?' },
    },
    sour: {
      zh: { name: '三天酸肉', desc: '醃了整整三天，肉都醃到發酸了。', quote: '怎麼有一股…酸酸的味道？' },
      en: { name: 'Three-Day Sour Meat', desc: 'Marinated for three whole days — the meat has turned sour.', quote: 'Why does it taste… kind of sour?' },
      ms: { name: 'Daging Masam', desc: 'Diperap tiga hari penuh sampai daging jadi masam.', quote: 'Kenapa rasa… masam-masam ni?' },
    },
    plain: {
      zh: { name: '白肉串', desc: '醃料裡一樣香料都沒有，吃起來就是烤白肉。', quote: '香茅呢？薑黃呢？靈魂呢？' },
      en: { name: 'Plain Skewers', desc: 'Not a single spice in the paste — it’s just plain grilled meat.', quote: 'Where’s the lemongrass? The turmeric? The soul?' },
      ms: { name: 'Satay Kosong', desc: 'Perapan langsung tiada rempah. Rasanya macam daging bakar biasa saja.', quote: 'Mana serai? Mana kunyit? Mana jiwanya?' },
    },
    nosauce: {
      zh: { name: '沒有花生的花生醬', desc: '沙爹沒有花生醬，就像椰漿飯沒有參巴醬。', quote: '醬呢？我的花生醬呢？' },
      en: { name: 'Peanut Sauce, No Peanuts', desc: 'Satay without peanut sauce is like nasi lemak without sambal.', quote: 'Where’s the sauce? My peanut sauce?' },
      ms: { name: 'Kuah Tanpa Kacang', desc: 'Satay tanpa kuah kacang macam nasi lemak tanpa sambal.', quote: 'Mana kuah? Kuah kacang saya mana?' },
    },
    western: {
      zh: { name: '洋派沙爹', desc: '加了番茄醬和美乃滋的花生醬。外國遊客很喜歡，本地人沉默了。', quote: '這個…很有創意。' },
      en: { name: 'Fusion Satay', desc: 'Peanut sauce with ketchup and mayo. The tourists loved it; the locals went quiet.', quote: 'Interesting… very interesting.' },
      ms: { name: 'Satay Gaya Barat', desc: 'Kuah kacang campur sos tomato dan mayonis. Pelancong suka, orang tempatan diam saja.', quote: 'Menarik… sangat menarik.' },
    },
    sweet: {
      zh: { name: '甜到蛀牙', desc: '糖下太多，吃完得去看牙醫。', quote: '甜死了！' },
      en: { name: 'Sugar Rush', desc: 'Way too much sugar — someone is going to need a dentist.', quote: 'So sweet!' },
      ms: { name: 'Manis Melampau', desc: 'Gula terlalu banyak, lepas makan kena jumpa doktor gigi.', quote: 'Manisnya!' },
    },
    spicy: {
      zh: { name: '辣到噴火', desc: '辣椒醬加太多，客人一直灌冰美祿。', quote: '水！水！來一杯冰美祿！' },
      en: { name: 'Fire Breather', desc: 'Too much chilli — the customer keeps gulping down iced Milo.', quote: 'Water! Water! One iced Milo, please!' },
      ms: { name: 'Pedas Berapi', desc: 'Cili terlalu banyak, pelanggan asyik teguk Milo ais.', quote: 'Air! Air! Milo ais satu!' },
    },
  };

  const KEY = 'satay_kopitiam_lang';
  function detect() {
    try { const s = localStorage.getItem(KEY); if (LANGS[s]) return s; } catch (e) { /* 無痕模式 */ }
    const nav = (navigator.language || '').toLowerCase();
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('ms') || nav.startsWith('id')) return 'ms';
    return 'en';
  }

  const I18N = {
    LANGS, ENDINGS,
    lang: detect(),
    set(l) {
      if (!LANGS[l]) return;
      this.lang = l;
      try { localStorage.setItem(KEY, l); } catch (e) { /* 無痕模式 */ }
    },
    t(key, vars) {
      const e = UI[key];
      let s = e ? (e[this.lang] || e.en) : key;
      if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
      return s;
    },
    name(id) { const e = NAMES[id]; return e ? e[this.lang] : id; },
    // 中文、英文介面下，在名稱底下附上馬來文當地叫法
    sub(id) {
      const e = NAMES[id];
      if (!e || this.lang === 'ms' || e.ms === e[this.lang]) return '';
      return e.ms;
    },
    ending(id) { return ENDINGS[id][this.lang]; },
  };

  window.I18N = I18N;
})();
