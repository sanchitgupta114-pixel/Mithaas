/* ================================================================
   DATA: CATEGORIES
================================================================ */
const CATS = [
    { id: 'kaju', name: 'Kaju Sweets', count: 18, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500&q=85' },
    { id: 'laddu', name: 'Laddu', count: 24, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=85' },
    { id: 'barfi', name: 'Barfi', count: 16, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=500&q=85' },
    { id: 'halwa', name: 'Halwa', count: 12, img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=500&q=85' },
    { id: 'peda', name: 'Peda', count: 10, img: 'https://images.unsplash.com/photo-1620454870683-09d2ba35bbd8?w=500&q=85' },
    { id: 'syrup', name: 'Syrup Sweets', count: 14, img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=500&q=85' },
    { id: 'chikki', name: 'Chikki & Rewri', count: 8, img: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=500&q=85' },
    { id: 'hamper', name: 'Gift Hampers', count: 12, img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=85' },
    { id: 'dry', name: 'Dry Fruit Sweets', count: 11, img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=85' },
    { id: 'sf', name: 'Sugar-Free', count: 9, img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=500&q=85' },
    { id: 'namkeen', name: 'Namkeen & Savory', count: 15, img: 'https://images.unsplash.com/photo-1620454870683-09d2ba35bbd8?w=500&q=85' },
    { id: 'raj', name: 'Rajasthani Special', count: 10, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&q=85' },
];

/* ================================================================
   DATA: PRODUCTS (all categories of an Indian sweets shop)
================================================================ */
const PRODS = [
    // KAJU SWEETS
    { id: 1, cat: 'kaju', catLabel: 'Kaju Sweets', name: 'Kaju Katli Premium', desc: 'Cashew fudge with real silver leaf', price: 580, old: 680, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=85', badge: 'bs', stars: 5, rev: 312, long: 'The crown jewel of Indian sweets. Delicate cashew fudge made from finest grade cashews, laced with cardamom and finished with edible real silver leaf. Each piece is rolled paper-thin as tradition demands.', ingr: 'Cashews (cashew nuts), Sugar, Pure Cow Ghee, Cardamom, Edible Silver Leaf (Varak). No artificial colours, no preservatives.', weights: ['250g ₹580', '500g ₹1,100', '1kg ₹2,100'], reviews: [{ n: 'Ritu S.', s: 5, t: 'Absolutely perfect for Diwali gifting. Melts in mouth!' }, { n: 'Deepak M.', s: 5, t: 'Best kaju katli in Delhi, no doubt. We order every year.' }] },
    { id: 2, cat: 'kaju', catLabel: 'Kaju Sweets', name: 'Kaju Roll', desc: 'Rolled cashew fudge with pistachio', price: 640, old: 780, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85', badge: 'nw', stars: 5, rev: 87, long: 'Soft cashew dough rolled with a pistachio-saffron filling and wrapped in thin silver foil. A festive classic that looks as beautiful as it tastes.', ingr: 'Cashews, Sugar, Ghee, Pistachios, Saffron, Cardamom, Silver Leaf.', weights: ['250g ₹640', '500g ₹1,240'], reviews: [{ n: 'Anjali K.', s: 5, t: 'Such beautiful presentation! Ordered for a wedding, everyone loved it.' }] },
    { id: 3, cat: 'kaju', catLabel: 'Kaju Sweets', name: 'Kaju Anjeer Barfi', desc: 'Cashew & fig layered barfi', price: 720, old: null, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85', badge: null, stars: 4, rev: 54, long: 'A premium fusion of cashew paste and dried fig (anjeer) layered together — naturally sweet from the fig, rich from the cashew, and aromatic from rose water.', ingr: 'Cashews, Dried Figs, Sugar, Ghee, Rose Water, Cardamom.', weights: ['200g ₹720', '500g ₹1,600'], reviews: [{ n: 'Shalini P.', s: 5, t: 'Unique flavour! The fig adds such a natural sweetness.' }] },
    // LADDU
    { id: 4, cat: 'laddu', catLabel: 'Laddu', name: 'Motichoor Laddu', desc: 'Classic fine-grain laddu in tin', price: 420, old: null, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85', badge: 'bs', stars: 5, rev: 498, long: 'Tiny fried gram flour pearls bound in fragrant sugar syrup infused with saffron and rose water. Impossibly soft, melt-in-mouth, and unmistakably authentic.', ingr: 'Besan (gram flour), Sugar, Pure Ghee, Saffron, Rose water, Cardamom, Melon seeds.', weights: ['500g ₹420', '1kg ₹800'], reviews: [{ n: 'Vinod T.', s: 5, t: 'Ordered for a shaadi. 200 boxes. All empty by evening!' }] },
    { id: 5, cat: 'laddu', catLabel: 'Laddu', name: 'Besan Laddu', desc: 'Ghee-roasted gram flour balls', price: 320, old: null, img: 'https://images.unsplash.com/photo-1620454870683-09d2ba35bbd8?w=600&q=85', badge: null, stars: 5, rev: 221, long: 'Slowly roasted besan in pure cow ghee until nutty and golden, then rolled into balls with powdered sugar, cardamom and chopped almonds. Grandma\'s recipe, untouched.', ingr: 'Besan, Pure Cow Ghee, Powdered Sugar, Cardamom, Almonds, Cashews.', weights: ['500g ₹320', '1kg ₹600'], reviews: [{ n: 'Geeta B.', s: 5, t: 'Exactly like my naani used to make. Emotional experience!' }] },
    { id: 6, cat: 'laddu', catLabel: 'Laddu', name: 'Boondi Laddu', desc: 'Crispy boondi laddu', price: 280, old: null, img: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=600&q=85', badge: 'bs', stars: 4, rev: 189, long: 'Crispy golden boondi soaked in warm sugar syrup and shaped into firm, aromatic laddus. A temple favourite that brings back every childhood memory.', ingr: 'Besan, Sugar, Ghee, Cardamom, Cloves, Cashews, Raisins.', weights: ['500g ₹280', '1kg ₹520'], reviews: [{ n: 'Mahesh R.', s: 5, t: 'Prasad quality! Order for every puja at home.' }] },
    { id: 7, cat: 'laddu', catLabel: 'Laddu', name: 'Malai Laddu', desc: 'Soft khoya & cream laddu', price: 380, old: null, img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=600&q=85', badge: 'nw', stars: 4, rev: 67, long: 'Soft, creamy laddus made from freshly prepared khoya and thick cream, flavoured with saffron and cardamom. Richer than boondi, lighter than besan — uniquely satisfying.', ingr: 'Khoya (mawa), Cream, Sugar, Saffron, Cardamom, Pistachios.', weights: ['300g ₹380', '600g ₹720'], reviews: [{ n: 'Neha G.', s: 4, t: 'So soft and creamy! Goes really quickly.' }] },
    // BARFI
    { id: 8, cat: 'barfi', catLabel: 'Barfi', name: 'Besan Barfi', desc: 'Pure ghee roasted gram flour', price: 340, old: null, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85', badge: 'bs', stars: 4, rev: 156, long: 'Slow-roasted chickpea flour in pure cow ghee until caramelised and nutty, then set into thick slabs and cut into diamond shapes. Garnished with pistachios.', ingr: 'Besan, Pure Cow Ghee, Sugar, Cardamom, Pistachios.', weights: ['250g ₹340', '500g ₹640'], reviews: [{ n: 'Kavya M.', s: 5, t: 'Perfect texture — not too hard, not too soft. The ghee flavour is incredible.' }] },
    { id: 9, cat: 'barfi', catLabel: 'Barfi', name: 'Milk Barfi (Kalakand)', desc: 'Crumbly milk & paneer barfi', price: 360, old: null, img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=600&q=85', badge: null, stars: 5, rev: 203, long: 'Made by reducing full-fat milk for hours until it becomes grainy and fudgy — this is authentic Kalakand. Topped with saffron strands and silver leaf. Absolutely moreish.', ingr: 'Full-fat Milk, Sugar, Paneer, Saffron, Cardamom, Edible Silver Leaf.', weights: ['250g ₹360', '500g ₹680'], reviews: [{ n: 'Arjun S.', s: 5, t: 'This is the real deal. Tastes like the Agra ka Kalakand.' }] },
    { id: 10, cat: 'barfi', catLabel: 'Barfi', name: 'Coconut Barfi', desc: 'Fresh coconut & khoya barfi', price: 290, old: null, img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=600&q=85', badge: null, stars: 4, rev: 92, long: 'Freshly grated coconut slow-cooked with khoya and sugar until a thick, fragrant fudge forms. A classic coastal Indian sweet brought to our Delhi kitchen.', ingr: 'Fresh Coconut, Khoya, Sugar, Ghee, Cardamom.', weights: ['250g ₹290', '500g ₹540'], reviews: [{ n: 'Priya K.', s: 4, t: 'Very fresh coconut flavour. Not overly sweet.' }] },
    { id: 11, cat: 'barfi', catLabel: 'Barfi', name: 'Chocolate Barfi', desc: 'Desi mithai meets chocolate', price: 420, old: null, img: 'https://images.unsplash.com/photo-1620454870683-09d2ba35bbd8?w=600&q=85', badge: 'nw', stars: 4, rev: 44, long: 'Our twist on a classic — traditional khoya barfi enriched with Belgian dark chocolate. A fusion sweet that bridges generations.', ingr: 'Khoya, Dark Chocolate (70%), Sugar, Ghee, Cardamom.', weights: ['200g ₹420'], reviews: [{ n: 'Tanvi S.', s: 5, t: 'Kids loved it! Great way to get them to try mithai.' }] },
    // HALWA
    { id: 12, cat: 'halwa', catLabel: 'Halwa', name: 'Gajar Ka Halwa', desc: 'Winter carrot halwa in pure ghee', price: 260, old: null, img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=85', badge: 'bs', stars: 5, rev: 445, long: 'Freshly grated red Delhi carrots slow-cooked in full-fat milk and pure ghee for hours, then finished with khoya, cardamom and a generous garnish of cashews and almonds.', ingr: 'Red Carrots, Full-fat Milk, Pure Cow Ghee, Khoya, Sugar, Cardamom, Cashews, Almonds.', weights: ['500g ₹260', '1kg ₹490'], reviews: [{ n: 'Shweta R.', s: 5, t: 'This is IT. No one makes gajar halwa like this anymore.' }] },
    { id: 13, cat: 'halwa', catLabel: 'Halwa', name: 'Sooji Halwa', desc: 'Classic semolina halwa', price: 180, old: null, img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=85', badge: null, stars: 4, rev: 132, long: 'Semolina (rava) roasted in generous ghee until golden, then cooked with saffron milk to a silky, aromatic pudding. The classic prasad for every puja.', ingr: 'Semolina, Pure Ghee, Sugar, Saffron, Cardamom, Cashews, Raisins.', weights: ['500g ₹180', '1kg ₹340'], reviews: [{ n: 'Meena A.', s: 5, t: 'Perfect prasad. Ordering for every pooja now.' }] },
    { id: 14, cat: 'halwa', catLabel: 'Halwa', name: 'Moong Dal Halwa', desc: 'Golden lentil halwa, Rajasthani style', price: 380, old: null, img: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=600&q=85', badge: 'bs', stars: 5, rev: 178, long: 'The jewel of Rajasthani winters. Split yellow mung dal soaked, ground and slow-roasted in ghee for 2-3 hours until golden and nutty — a labour of pure love.', ingr: 'Split Moong Dal, Pure Cow Ghee, Sugar, Cardamom, Saffron, Dry Fruits.', weights: ['500g ₹380', '1kg ₹720'], reviews: [{ n: 'Rajesh P.', s: 5, t: 'My mother made this every winter. Mithaas has nailed it.' }] },
    // PEDA
    { id: 15, cat: 'peda', catLabel: 'Peda', name: 'Mathura Peda', desc: 'Traditional soft milk peda', price: 320, old: null, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85', badge: 'bs', stars: 5, rev: 267, long: 'Made from reduced whole milk (khoya) sweetened with sugar and flavoured with saffron. Each peda is hand-formed and decorated with a pistachio. The Mathura original.', ingr: 'Khoya (reduced whole milk), Sugar, Saffron, Cardamom, Pistachios.', weights: ['250g ₹320', '500g ₹610'], reviews: [{ n: 'Asha T.', s: 5, t: 'Brought back memories of visiting Mathura. Authentic taste.' }] },
    { id: 16, cat: 'peda', catLabel: 'Peda', name: 'Chocolate Peda', desc: 'Fusion khoya-chocolate peda', price: 380, old: null, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85', badge: 'nw', stars: 4, rev: 38, long: 'Classic khoya peda infused with fine cocoa powder — a modern twist on a timeless sweet. Kids absolutely adore these.', ingr: 'Khoya, Cocoa Powder, Sugar, Ghee, Cardamom.', weights: ['200g ₹380'], reviews: [{ n: 'Rina B.', s: 4, t: 'Kids go crazy over these! Great fusion sweet.' }] },
    // SYRUP SWEETS
    { id: 17, cat: 'syrup', catLabel: 'Syrup Sweets', name: 'Gulab Jamun Classic', desc: 'Khoya balls in rose-cardamom syrup', price: 320, old: null, img: 'https://images.unsplash.com/photo-1620454870683-09d2ba35bbd8?w=600&q=85', badge: 'nw', stars: 4, rev: 241, long: 'Soft khoya dumplings fried to golden-brown and soaked in rose-cardamom sugar syrup. Served warm, they dissolve in the mouth leaving only fragrance behind.', ingr: 'Khoya, Maida, Ghee (for frying), Sugar, Rose Water, Cardamom, Saffron.', weights: ['500g ₹320', '1kg ₹580'], reviews: [{ n: 'Amit K.', s: 4, t: 'Perfect texture, not too sweet. My family\'s favourite.' }] },
    { id: 18, cat: 'syrup', catLabel: 'Syrup Sweets', name: 'Rasmalai', desc: 'Spongy paneer discs in saffron milk', price: 360, old: null, img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=600&q=85', badge: 'bs', stars: 5, rev: 312, long: 'Delicate chena (cottage cheese) discs, poached in sugar syrup and then dunked in thick, reduced saffron-cardamom milk garnished with pistachios and rose petals.', ingr: 'Chena (paneer), Milk, Sugar, Saffron, Cardamom, Pistachios, Rose Petals.', weights: ['6 pcs ₹360', '12 pcs ₹680'], reviews: [{ n: 'Nandita R.', s: 5, t: 'Absolutely divine! Better than restaurant rasmalai.' }] },
    { id: 19, cat: 'syrup', catLabel: 'Syrup Sweets', name: 'Jalebi (Fresh)', desc: 'Crispy spiral in warm syrup', price: 120, old: null, img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=600&q=85', badge: 'bs', stars: 5, rev: 567, long: 'Fermented wheat flour batter piped into spiral shapes, deep-fried until crispy and immediately dunked in warm sugar syrup. Best eaten within the hour.', ingr: 'Maida, Curd (for fermentation), Sugar, Ghee (for frying), Saffron.', weights: ['250g ₹120', '500g ₹220'], reviews: [{ n: 'Prem S.', s: 5, t: 'The crunch! The syrup! Sunday morning perfection.' }] },
    { id: 20, cat: 'syrup', catLabel: 'Syrup Sweets', name: 'Rasgulla', desc: 'Bengali soft paneer balls in syrup', price: 280, old: null, img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=85', badge: null, stars: 4, rev: 189, long: 'Spongy chena balls boiled in light sugar syrup until they puff up like pillows. Delicate, airy and light — a Bengali classic we make with great care.', ingr: 'Chena (fresh paneer), Sugar, Rose Water.', weights: ['500g ₹280', '1kg ₹520'], reviews: [{ n: 'Kolkata K.', s: 4, t: 'Not as authentic as Bengal but very close for Delhi!' }] },
    // CHIKKI
    { id: 21, cat: 'chikki', catLabel: 'Chikki & Rewri', name: 'Moongfali Chikki', desc: 'Classic peanut brittle', price: 140, old: null, img: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=600&q=85', badge: null, stars: 5, rev: 143, long: 'Roasted peanuts set in golden jaggery — the original winter street snack of India. Crunchy, nutty, and deeply nostalgic.', ingr: 'Peanuts, Jaggery.', weights: ['200g ₹140', '500g ₹320'], reviews: [{ n: 'Sachin M.', s: 5, t: 'Best chikki in the market. Simple and perfect.' }] },
    { id: 22, cat: 'chikki', catLabel: 'Chikki & Rewri', name: 'Til Rewri', desc: 'Sesame & jaggery winter sweet', price: 120, old: null, img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=85', badge: null, stars: 4, rev: 78, long: 'Thin sesame seed wafers set in pale jaggery syrup. Makar Sankranti\'s most beloved treat. Crunchy, nutty and gently sweet.', ingr: 'White Sesame Seeds, Jaggery, Ghee.', weights: ['200g ₹120', '500g ₹280'], reviews: [{ n: 'Bharti D.', s: 4, t: 'Makara Sankranti staple! Ordered 10 packs.' }] },
    // HAMPERS
    { id: 23, cat: 'hamper', catLabel: 'Gift Hampers', name: 'Royal Mithai Box', desc: '6 varieties in handcrafted box', price: 1200, old: 1480, img: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=600&q=85', badge: 'lm', stars: 5, rev: 189, long: 'Our signature curated gift box featuring 6 premium varieties — Kaju Katli, Motichoor Laddu, Besan Barfi, Gulab Jamun, Malai Peda & Coconut Barfi. Arrives in a handmade cloth-wrapped box with a personalised card.', ingr: 'Varies by variety. All made with 100% pure ingredients. No preservatives.', weights: ['750g ₹1,200', '1.5kg ₹2,200'], reviews: [{ n: 'Aditi P.', s: 5, t: 'THE most premium gift box I have ever sent. Packaging is stunning.' }] },
    { id: 24, cat: 'hamper', catLabel: 'Gift Hampers', name: 'Diwali Celebration Hamper', desc: '10 varieties in premium box', price: 1800, old: 2200, img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=85', badge: 'lm', stars: 5, rev: 76, long: 'The ultimate Diwali treat. Hand-painted wooden box with 10 premium varieties including dry fruit sweets, silver-leaf specialties and festive seasonal items. Arrives with a Diwali greeting card.', ingr: 'Multiple varieties. All natural, no preservatives.', weights: ['1.2kg ₹1,800', '2.5kg ₹3,500'], reviews: [{ n: 'Corporate HR B.', s: 5, t: 'Sent to 80 clients. Not a single complaint, only praise!' }] },
    // DRY FRUIT SWEETS
    { id: 25, cat: 'dry', catLabel: 'Dry Fruit Sweets', name: 'Anjeer Roll', desc: 'Fig & dry fruit roll with silver leaf', price: 840, old: null, img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=600&q=85', badge: null, stars: 5, rev: 94, long: 'Premium dried figs blended with dates, apricots and mixed nuts, rolled into a log and wrapped in edible silver leaf. Naturally sweet, no added sugar.', ingr: 'Dried Figs, Dates, Apricots, Mixed Nuts, Cardamom, Rose Water, Silver Leaf.', weights: ['200g ₹840'], reviews: [{ n: 'Diabetes F.', s: 5, t: 'No added sugar and SO delicious. Diabetic-friendly perfection.' }] },
    { id: 26, cat: 'dry', catLabel: 'Dry Fruit Sweets', name: 'Mixed Dry Fruit Barfi', desc: 'Packed dry fruit slab sweet', price: 960, old: null, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85', badge: null, stars: 4, rev: 67, long: 'A dense, rich slab of cashews, almonds, pistachios, walnuts and raisins bound together with minimal sugar syrup and flavoured with cardamom and saffron.', ingr: 'Cashews, Almonds, Pistachios, Walnuts, Raisins, Sugar, Ghee, Cardamom, Saffron.', weights: ['250g ₹960', '500g ₹1,800'], reviews: [{ n: 'Fatima K.', s: 4, t: 'Very rich and satisfying. A tiny piece fills you up.' }] },
    // SUGAR FREE
    { id: 27, cat: 'sf', catLabel: 'Sugar-Free', name: 'Sugar-Free Kaju Roll', desc: 'Stevia-sweetened · Diabetic friendly', price: 640, old: null, img: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=600&q=85', badge: 'sf', stars: 5, rev: 94, long: 'All the elegance of our premium Kaju Roll, now made without sugar. Sweetened with stevia, this is our most popular diabetic-friendly option. Same cashew quality, zero compromise.', ingr: 'Cashews, Stevia Extract, Ghee, Cardamom, Pistachios, Silver Leaf.', weights: ['250g ₹640'], reviews: [{ n: 'Dr. Meena A.', s: 5, t: 'Doctor approved! My father eats these guilt-free every week.' }] },
    { id: 28, cat: 'sf', catLabel: 'Sugar-Free', name: 'Sugar-Free Besan Barfi', desc: 'Diabetic-friendly barfi', price: 380, old: null, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=85', badge: 'sf', stars: 4, rev: 56, long: 'Our classic besan barfi recipe adapted for diabetics — using a natural stevia-based sweetener that doesn\'t spike blood sugar. Same slow-roasted ghee flavour.', ingr: 'Besan, Pure Cow Ghee, Stevia Extract, Cardamom, Almonds.', weights: ['250g ₹380'], reviews: [{ n: 'Vikram D.', s: 4, t: 'My wife is diabetic. She cried when she tasted these. Thank you!' }] },
    // NAMKEEN
    { id: 29, cat: 'namkeen', catLabel: 'Namkeen & Savory', name: 'Aloo Bhujia Sev', desc: 'Spiced potato sev, Bikaner style', price: 160, old: null, img: 'https://images.unsplash.com/photo-1574226516831-e1dff420e562?w=600&q=85', badge: null, stars: 5, rev: 312, long: 'Extra-thin potato sev seasoned with ajwain, black pepper and a hint of chilli. Fried in fresh oil and immediately packed. Best served with evening chai.', ingr: 'Potato flour, Besan, Ajwain, Black Pepper, Chilli, Salt, Vegetable Oil.', weights: ['200g ₹160', '500g ₹360'], reviews: [{ n: 'Chai Lover S.', s: 5, t: 'Perfect chai companion. Crunchy and perfectly spiced.' }] },
    { id: 30, cat: 'namkeen', catLabel: 'Namkeen & Savory', name: 'Mixed Namkeen Tin', desc: 'Assorted Diwali snacks tin', price: 380, old: null, img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=85', badge: null, stars: 4, rev: 87, long: 'A festive tin featuring sev, boondi, moong dal, cashews and masala peanuts. The perfect companion to any mithai gift hamper.', ingr: 'Besan, Dal, Cashews, Peanuts, Spices, Salt, Oil.', weights: ['500g ₹380'], reviews: [{ n: 'Festive F.', s: 4, t: 'Great addition to Diwali gifts. Nice variety inside.' }] },
    // RAJASTHANI SPECIAL
    { id: 31, cat: 'raj', catLabel: 'Rajasthani Special', name: 'Ghevar', desc: 'Honeycomb festival sweet', price: 480, old: null, img: 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&q=85', badge: 'bs', stars: 5, rev: 143, long: 'A Rajasthani Teej specialty — disc-shaped honeycomb fritters dipped in sugar syrup and topped with thick cream (rabdi) and pistachios. Only available in festival season.', ingr: 'Maida, Ghee, Sugar, Rabdi (reduced milk), Saffron, Pistachios.', weights: ['1 piece ₹480', '3 pieces ₹1,300'], reviews: [{ n: 'Teej Lover P.', s: 5, t: 'Only place in Delhi that makes authentic ghevar. Ordering every teej!' }] },
    { id: 32, cat: 'raj', catLabel: 'Rajasthani Special', name: 'Mawa Kachori', desc: 'Sweet flaky pastry with khoya filling', price: 60, old: null, img: 'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=600&q=85', badge: null, stars: 5, rev: 234, long: 'Crispy deep-fried pastry shells filled with sweetened khoya, nuts and cardamom — a Jodhpur street classic brought to Delhi. Best eaten warm.', ingr: 'Maida, Ghee (pastry), Khoya, Sugar, Cardamom, Cashews, Almonds, Raisins.', weights: ['Per piece ₹60', 'Box of 6 ₹320'], reviews: [{ n: 'Rajasthan Lover M.', s: 5, t: 'Reminds me of my Jodhpur childhood. Absolutely authentic.' }] },
];

// Cart state
let cart = [
    { id: 1, name: 'Kaju Katli Premium', price: 580, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=85', qty: 2, wt: '250g' },
    { id: 4, name: 'Motichoor Laddu', price: 420, img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=85', qty: 1, wt: '500g' },
    { id: 8, name: 'Besan Barfi', price: 340, img: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=600&q=85', qty: 1, wt: '250g' },
];
let cartDiscount = 0;
let selCatFilter = 'all';
let selSort = 'pop';
let selTags = [];
let pdQty = 1;
let qvQty = 1;

/* ================================================================
   RENDER CATEGORIES GRID (homepage)
================================================================ */
function renderCatGrid() {
    const g = document.getElementById('catGrid');
    if (!g) return;
    g.innerHTML = CATS.map(c => `
    <div class="cat-card" onclick="shopByCat('${c.id}')">
      <img src="${c.img}" alt="${c.name}" loading="lazy">
      <div class="cat-ov">
        <div class="cat-name">${c.name}</div>
        <div class="cat-cnt">${c.count} varieties</div>
      </div>
      <div class="cat-arr">→</div>
    </div>
  `).join('');
}

/* ================================================================
   RENDER PRODUCT CARD
================================================================ */
function pcHTML(p) {
    const badge = p.badge === 'bs' ? '<span class="pc-badge b-bs">Bestseller</span>' : p.badge === 'nw' ? '<span class="pc-badge b-nw">New</span>' : p.badge === 'lm' ? '<span class="pc-badge b-lm">Limited</span>' : p.badge === 'sf' ? '<span class="pc-badge b-sf">Sugar-Free</span>' : '';
    const old = p.old ? `<span class="pc-old">₹${p.old}</span>` : '';
    const stars = '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars);
    const desc = p.old ? `<span style="font-size:.7rem;background:rgba(163,177,138,.2);color:#3D5A3E;padding:2px 7px;border-radius:50px;font-weight:700">Save ₹${p.old - p.price}</span>` : '';
    return `<div class="pc">
    <div class="pc-img">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      ${badge}
      <div class="pc-acts">
        <button class="qv-btn" onclick="openQV(${p.id})">Quick View</button>
        <button class="ac-btn" onclick="addToCart(${p.id},this)">Add to Cart</button>
      </div>
    </div>
    <div class="pc-info">
      <div class="pc-cat">${p.catLabel}</div>
      <div class="pc-name" style="cursor:pointer" onclick="openPD(${p.id})">${p.name}</div>
      <div class="pc-desc">${p.desc}</div>
      <div class="pc-bot">
        <div><span class="pc-price">₹${p.price}</span>${old} ${desc}</div>
        <div><div class="pc-stars">${stars}</div><div class="pc-rc">(${p.rev})</div></div>
      </div>
    </div>
  </div>`;
}

/* ================================================================
   BEST SELLERS
================================================================ */
function renderBS() {
    const g = document.getElementById('bsPg');
    if (!g) return;
    const bs = PRODS.filter(p => p.badge === 'bs').slice(0, 6);
    g.innerHTML = bs.map(pcHTML).join('');
}

/* ================================================================
   SHOP GRID
================================================================ */
function renderShop() {
    let prods = [...PRODS];
    // category filter
    if (selCatFilter !== 'all') prods = prods.filter(p => p.cat === selCatFilter);
    // price filter
    const maxP = parseInt(document.getElementById('priceRange').value);
    prods = prods.filter(p => p.price <= maxP);
    // tags
    if (selTags.includes('sf')) prods = prods.filter(p => p.badge === 'sf' || p.cat === 'sf');
    if (selTags.includes('bs')) prods = prods.filter(p => p.badge === 'bs');
    if (selTags.includes('gf')) prods = prods.filter(p => p.cat === 'hamper');
    // sort
    if (selSort === 'lth') prods.sort((a, b) => a.price - b.price);
    else if (selSort === 'htl') prods.sort((a, b) => b.price - a.price);
    else if (selSort === 'new') prods = prods.filter(p => p.badge === 'nw').concat(prods.filter(p => p.badge !== 'nw'));
    else prods.sort((a, b) => b.rev - a.rev);

    document.getElementById('shopGrid').innerHTML = prods.length ? prods.map(pcHTML).join('') : `<div style="grid-column:1/-1;text-align:center;padding:50px;color:var(--txt-l)"><div style="font-size:2rem">😢</div><p>No sweets found. Try adjusting filters.</p></div>`;
    document.getElementById('shopCount').textContent = `${prods.length} product${prods.length !== 1 ? 's' : ''}`;
    const t = selCatFilter === 'all' ? 'All Products' : CATS.find(c => c.id === selCatFilter)?.name || 'Products';
    document.getElementById('shopTitle').textContent = t;
}

function renderCatFilters() {
    const el = document.getElementById('catFilters');
    if (!el) return;
    el.innerHTML = `<span class="f-tag${selCatFilter === 'all' ? ' sel' : ''}" onclick="setCat(this,'all')">All</span>` +
        CATS.map(c => `<span class="f-tag${selCatFilter === c.id ? ' sel' : ''}" onclick="setCat(this,'${c.id}')">${c.name}</span>`).join('');
}

function setCat(el, id) {
    selCatFilter = id;
    document.querySelectorAll('#catFilters .f-tag').forEach(e => e.classList.remove('sel'));
    el.classList.add('sel');
    renderShop();
}
function shopByCat(id) {
    selCatFilter = id;
    nav('shop');
}
function filterProducts() {
    const v = document.getElementById('priceRange').value;
    document.getElementById('priceVal').textContent = '₹' + v;
    renderShop();
}
function setSort(el, s) {
    selSort = s;
    document.querySelectorAll('#shopGrid').forEach(() => { });
    document.querySelectorAll('.filter-panel .f-tag').forEach(e => { if (['pop', 'lth', 'htl', 'new'].includes(e.onclick?.toString().match(/'([^']+)'/)?.[1])) e.classList.remove('sel') });
    el.classList.add('sel');
    renderShop();
}
function toggleTag(el, t) {
    if (selTags.includes(t)) { selTags = selTags.filter(x => x !== t); el.classList.remove('sel'); }
    else { selTags.push(t); el.classList.add('sel'); }
    renderShop();
}
function resetFilters() {
    selCatFilter = 'all'; selSort = 'pop'; selTags = [];
    document.getElementById('priceRange').value = 2000;
    document.getElementById('priceVal').textContent = '₹2000';
    document.querySelectorAll('.filter-panel .f-tag').forEach(e => e.classList.remove('sel'));
    document.querySelector('.filter-panel .f-tag').classList.add('sel');
    renderCatFilters();
    renderShop();
}

/* ================================================================
   PRODUCT DETAIL
================================================================ */
function openPD(id) {
    const p = PRODS.find(x => x.id === id);
    if (!p) return;
    pdQty = 1;
    document.getElementById('pdMainImg').src = p.img;
    document.getElementById('pdCat').textContent = p.catLabel;
    document.getElementById('pdName').textContent = p.name;
    document.getElementById('pdStars').textContent = '★'.repeat(p.stars) + '☆'.repeat(5 - p.stars);
    document.getElementById('pdRevCnt').textContent = `(${p.rev} reviews)`;
    document.getElementById('pdPrice').textContent = `₹${p.price}`;
    document.getElementById('pdOld').textContent = p.old ? `₹${p.old}` : '';
    document.getElementById('pdSave').textContent = p.old ? `Save ₹${p.old - p.price}` : '';
    document.getElementById('pdDesc').textContent = p.long;
    document.getElementById('pdLongDesc').textContent = p.long;
    document.getElementById('pdIngr').textContent = p.ingr;
    document.getElementById('pdQtyN').textContent = '1';
    document.getElementById('pdWts').innerHTML = p.weights.map((w, i) => `<span class="wt-opt${i === 0 ? ' sel' : ''}" onclick="selWt(this)">${w}</span>`).join('');
    // reviews
    const rv = document.getElementById('t-revs');
    rv.innerHTML = p.reviews.map(r => `<div class="review-card"><div class="rev-hd"><span class="rev-nm">${r.n}</span><span class="rev-dt">Verified Buyer</span></div><div class="pc-stars">${'★'.repeat(r.s) + '☆'.repeat(5 - r.s)}</div><p class="rev-t" style="margin-top:7px">"${r.t}"</p></div>`).join('');
    // thumbnails (same img, multiple views)
    document.getElementById('pdThumbs').innerHTML = [p.img, p.img, p.img].map((src, i) => `<div class="pd-thumb${i === 0 ? ' sel' : ''}" onclick="selThumb(this,'${src}')"><img src="${src}" alt=""></div>`).join('');
    nav('product');
}
function selWt(el) { document.querySelectorAll('.wt-opt').forEach(e => e.classList.remove('sel')); el.classList.add('sel') }
function selThumb(el, src) { document.querySelectorAll('.pd-thumb').forEach(e => e.classList.remove('sel')); el.classList.add('sel'); document.getElementById('pdMainImg').src = src }
function chPdQty(d) { pdQty = Math.max(1, pdQty + d); document.getElementById('pdQtyN').textContent = pdQty }
function switchTab(el, t) {
    document.querySelectorAll('.tab-btn').forEach(e => e.classList.remove('act'));
    document.querySelectorAll('.tab-pane').forEach(e => e.classList.remove('act'));
    el.classList.add('act');
    document.getElementById('t-' + t).classList.add('act');
}

/* ================================================================
   QUICK VIEW
================================================================ */
function openQV(id) {
    const p = PRODS.find(x => x.id === id);
    qvQty = 1;
    document.getElementById('qvImg').src = p.img;
    document.getElementById('qvCat').textContent = p.catLabel;
    document.getElementById('qvNm').textContent = p.name;
    document.getElementById('qvPr').textContent = '₹' + p.price;
    document.getElementById('qvDsc').textContent = p.long.substring(0, 180) + '…';
    document.getElementById('qvQN').textContent = '1';
    document.getElementById('qvOv').classList.add('show');
    document.body.style.overflow = 'hidden';
}
function closeQV() { document.getElementById('qvOv').classList.remove('show'); document.body.style.overflow = '' }
function chQvQ(d) { qvQty = Math.max(1, qvQty + d); document.getElementById('qvQN').textContent = qvQty }
document.getElementById('qvOv').addEventListener('click', e => { if (e.target === document.getElementById('qvOv')) closeQV() });

/* ================================================================
   CART
================================================================ */
function renderCart() {
    const items = document.getElementById('cartItems');
    if (!items) return;
    if (cart.length === 0) { items.innerHTML = '<div style="text-align:center;padding:40px;color:var(--txt-l)"><div style="font-size:3rem">🛍</div><p style="margin-top:10px">Your cart is empty</p><button class="btn btn-primary" style="margin-top:16px" onclick="nav(\'shop\')">Start Shopping</button></div>'; updateCartTotals(); return; }
    items.innerHTML = cart.map(item => `
    <div class="cart-row">
      <img src="${item.img}" alt="${item.name}">
      <div class="cr-info">
        <div class="cr-name">${item.name}</div>
        <div class="cr-meta">${item.wt}</div>
        <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
          <button class="qty-b" onclick="chCartQty(${item.id},-1)">−</button>
          <span class="qty-n">${item.qty}</span>
          <button class="qty-b" onclick="chCartQty(${item.id},1)">+</button>
        </div>
      </div>
      <div>
        <div class="cr-price">₹${item.price * item.qty}</div>
        <div class="cr-del" onclick="removeFromCart(${item.id})" style="margin-top:8px;text-align:right">🗑</div>
      </div>
    </div>
  `).join('');
    updateCartTotals();
    renderCoItems();
}
function updateCartTotals() {
    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const del = sub >= 999 ? 0 : 60;
    const disc = cartDiscount;
    document.getElementById('subTot').textContent = '₹' + sub;
    document.getElementById('delFee').textContent = del === 0 ? 'FREE' : '₹' + del;
    document.getElementById('discAmt').textContent = '−₹' + disc;
    document.getElementById('grandTot').textContent = '₹' + (sub + del - disc);
    document.getElementById('coSub').textContent = '₹' + sub;
    document.getElementById('coDel').textContent = del === 0 ? 'FREE' : '₹' + del;
    document.getElementById('coTotal').textContent = '₹' + (sub + del - disc);
    const gap = 999 - sub;
    if (gap > 0) { document.getElementById('freeShipMsg').style.display = 'block'; document.getElementById('shipGap').textContent = gap; }
    else { document.getElementById('freeShipMsg').style.display = 'none'; }
}
function chCartQty(id, d) {
    const i = cart.find(x => x.id === id);
    if (!i) return;
    i.qty = Math.max(1, i.qty + d);
    renderCart();
}
function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);
    updateBadge();
    renderCart();
}
function addToCart(id, btn) {
    const p = PRODS.find(x => x.id === id);
    if (!p) return;
    const ex = cart.find(x => x.id === id);
    if (ex) { ex.qty++; } else { cart.push({ id: p.id, name: p.name, price: p.price, img: p.img, qty: 1, wt: p.weights[0] }); }
    updateBadge();
    if (btn) { btn.textContent = '✓ Added!'; btn.style.background = 'var(--pista)'; setTimeout(() => { btn.textContent = 'Add to Cart'; btn.style.background = ''; }, 2000); }
}
function addToCartGlobal() {
    const name = document.getElementById('qvNm').textContent || document.getElementById('pdName')?.textContent || 'Sweet';
    cart.push({ id: Date.now(), name, price: 500, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=200', qty: 1, wt: '250g' });
    updateBadge();
}
function updateBadge() {
    const n = cart.reduce((s, i) => s + i.qty, 0);
    document.getElementById('cartBadge').textContent = n;
    document.getElementById('mCartN').textContent = n;
}
function applyCoupon() {
    const c = document.getElementById('cpnInp').value.toUpperCase();
    const m = document.getElementById('cpnMsg');
    if (c === 'SWEET10') { cartDiscount = Math.floor(cart.reduce((s, i) => s + i.price * i.qty, 0) * 0.1); m.textContent = '✅ Coupon applied! 10% off'; m.style.color = 'var(--pista)'; renderCart(); }
    else if (c === 'MITHAAS50') { cartDiscount = 50; m.textContent = '✅ ₹50 discount applied!'; m.style.color = 'var(--pista)'; renderCart(); }
    else { m.textContent = '❌ Invalid coupon code'; m.style.color = 'var(--saffron)'; }
}

function renderCoItems() {
    const el = document.getElementById('coItems');
    if (!el) return;
    el.innerHTML = cart.slice(0, 3).map(i => `<div class="co-item"><img src="${i.img}" alt=""><div><div class="co-item-n">${i.name}</div><div class="co-item-m">${i.wt} × ${i.qty}</div></div><span class="co-item-p">₹${i.price * i.qty}</span></div>`).join('');
}

/* ================================================================
   CHECKOUT
================================================================ */
function selPm(el) { document.querySelectorAll('.pm-opt').forEach(e => e.classList.remove('sel')); el.classList.add('sel') }
function placeOrder() {
    alert('🎉 Order Placed Successfully!\n\nThank you for ordering from Mithaas 1985!\nYou will receive an SMS confirmation shortly.\nExpected delivery: Tomorrow by 6 PM');
    cart = [];
    updateBadge();
    renderCart();
    nav('home');
}

/* ================================================================
   POPUP
================================================================ */
let popShown = false;
setTimeout(() => { if (!popShown) { document.getElementById('popOv').classList.add('show'); popShown = true; } }, 4500);
function closePop() { document.getElementById('popOv').classList.remove('show'); }
document.getElementById('popOv').addEventListener('click', e => { if (e.target === document.getElementById('popOv')) closePop() });
document.addEventListener('mouseleave', e => { if (e.clientY < 5 && !popShown) { document.getElementById('popOv').classList.add('show'); popShown = true; } });

/* ================================================================
   CONTACT
================================================================ */
function submitContact() { alert('✅ Message sent!\n\nThank you for reaching out. Our team will get back to you within 4 hours.\n\nWhatsApp: +91 99999 99999'); }

/* ================================================================
   NAVIGATION
================================================================ */
const NAV_PAGES = ['home', 'shop', 'product', 'cart', 'checkout', 'about', 'contact'];
function nav(pg) {
    NAV_PAGES.forEach(p => {
        const el = document.getElementById('pg-' + p);
        if (el) el.classList.toggle('active', p === pg);
    });
    document.querySelectorAll('.nav a').forEach(a => a.classList.remove('act'));
    const na = document.getElementById('n-' + pg);
    if (na) na.classList.add('act');
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (pg === 'shop') { renderCatFilters(); renderShop(); }
    if (pg === 'cart') { renderCart(); }
    if (pg === 'checkout') { renderCoItems(); updateCartTotals(); }
    // Show/hide footer
    document.getElementById('mainFooter').style.display = pg === 'product' ? 'block' : pg === 'checkout' ? 'none' : 'block';
}

/* ================================================================
   HEADER SCROLL
================================================================ */
const hdr = document.getElementById('hdr');
window.addEventListener('scroll', () => { hdr.classList.toggle('sc', window.scrollY > 60) }, { passive: true });

/* ================================================================
   MOBILE NAV
================================================================ */
function openNav() { document.getElementById('mNav').classList.add('open'); document.getElementById('navOv').classList.add('show'); }
function closeNav() { document.getElementById('mNav').classList.remove('open'); document.getElementById('navOv').classList.remove('show'); }

/* ================================================================
   SCROLL REVEAL
================================================================ */
const rvObs = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vi') }); }, { threshold: .1, rootMargin: '0px 0px -30px 0px' });
function initReveal() { document.querySelectorAll('.rv').forEach(el => rvObs.observe(el)); }

/* ================================================================
   INIT
================================================================ */
renderCatGrid();
renderBS();
initReveal();
