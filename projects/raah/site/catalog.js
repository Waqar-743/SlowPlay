/* RAAH — original menswear collection and hand-drawn product assets. */
(function () {
  'use strict';
  const categories = ['Traditional', 'Western', 'Bottoms', 'Footwear', 'Accessories'];
  const palette = {
    ivory: { name: 'Ivory', hex: '#e9e2d4' }, olive: { name: 'Olive', hex: '#727b5a' },
    ink: { name: 'Ink', hex: '#303b43' }, sand: { name: 'Sand', hex: '#c7ad88' },
    stone: { name: 'Stone', hex: '#b5b3a8' }, charcoal: { name: 'Charcoal', hex: '#414341' },
    white: { name: 'White', hex: '#f0eee7' }, navy: { name: 'Navy', hex: '#344755' },
    rust: { name: 'Terracotta', hex: '#a5654a' }, black: { name: 'Black', hex: '#282c2c' },
    brown: { name: 'Cognac', hex: '#8c5e3b' }, grey: { name: 'Heather grey', hex: '#a3a4a0' },
    sage: { name: 'Sage', hex: '#9aa18d' }, blue: { name: 'Washed indigo', hex: '#638297' }
  };
  const clothes = ['S', 'M', 'L', 'XL', 'XXL'];
  const shoes = ['39', '40', '41', '42', '43', '44'];
  const pants = ['28', '30', '32', '34', '36', '38'];
  function make(id, name, category, price, type, model, colors, description, fabric, fit, care, sizes = clothes) {
    return { id, name, category, price, type, model, colors: colors.map(c => ({ ...palette[c] })), sizes: [...sizes], description, fabric, fit, care };
  }
  const items = [
    make('t01', 'Noor Shalwar Kameez', 'Traditional', 8950, 'shalwar-kameez', 0, ['ivory', 'sand', 'ink', 'olive'], 'A quiet classic. A softly structured band collar, clean placket and generous shalwar for everyday Pakistani life.', '100% cotton dobby', 'Classic fit · two-piece', 'Gentle wash cold. Dry in shade.'),
    make('t02', 'Bagh Cotton Kurta', 'Traditional', 5450, 'kurta', 1, ['olive', 'white', 'sand', 'ink'], 'An easy, breathable cotton kurta with a considered longer line and subtle side vents.', '100% woven cotton', 'Relaxed fit · kurta only', 'Wash cold with similar colours.'),
    make('t03', 'Mehr Jacquard Waistcoat', 'Traditional', 7950, 'waistcoat', 0, ['sand', 'charcoal', 'olive', 'ivory'], 'Tone-on-tone woven texture, a stand collar and polished buttons. Made to layer over your favourite kurta.', 'Cotton-blend jacquard', 'Tailored fit', 'Professional dry clean.'),
    make('t04', 'Dastan Ceremony Sherwani', 'Traditional', 28950, 'sherwani', 2, ['charcoal', 'ivory', 'navy', 'sand'], 'A long, sculpted silhouette with restrained embroidery and covered buttons for occasions that stay with you.', 'Textured suiting · satin lining', 'Tailored fit · sherwani only', 'Professional dry clean only.'),
    make('t05', 'Shaan Prince Coat', 'Traditional', 16950, 'prince-coat', 2, ['navy', 'charcoal', 'sand', 'olive'], 'A shorter ceremonial coat with a sharp band collar and clean, close-to-body proportions.', 'Wool-blend suiting', 'Tailored fit', 'Professional dry clean only.'),
    make('t06', 'Riwaayat Unstitched', 'Traditional', 4950, 'fabric', 0, ['sand', 'ivory', 'olive', 'ink'], 'Soft summer cloth, ready for your own tailor. A complete cut for a personally fitted shalwar kameez.', '100% cotton · 4.5 metres', 'Unstitched fabric', 'Pre-shrink before tailoring.', ['4.5 m']),
    make('t07', 'Koh Wool Shawl', 'Traditional', 9950, 'shawl', 1, ['stone', 'brown', 'charcoal', 'sand'], 'A generous wool wrap with a soft drape and hand-finished fringe, from cool evenings to winter weddings.', 'Fine wool blend', '200 × 100 cm', 'Dry clean or cold hand wash.', ['One size']),
    make('t08', 'Aangan Embroidered Kurta', 'Traditional', 7450, 'embroidered-kurta', 0, ['ivory', 'sage', 'navy', 'sand'], 'Fine geometric threadwork frames the placket. An understated Eid piece with room to move.', 'Cotton-linen blend', 'Regular fit · kurta only', 'Gentle hand wash cold.'),
    make('w01', 'Dune Linen Shirt', 'Western', 5950, 'shirt', 3, ['sand', 'white', 'olive', 'blue'], 'An open-collar linen shirt with a textured hand and a relaxed drape. Wear it buttoned or layered.', '55% linen · 45% cotton', 'Relaxed fit', 'Wash cold. Warm iron inside out.'),
    make('w02', 'Everyday Heavy Tee', 'Western', 2950, 'tee', 4, ['black', 'ivory', 'olive', 'rust'], 'A substantial, soft cotton tee with a tidy rib neck and a natural dropped shoulder.', '240 GSM cotton jersey', 'Boxy fit', 'Wash cold. Do not tumble dry.'),
    make('w03', 'Weekend Piqué Polo', 'Western', 3950, 'polo', 4, ['olive', 'navy', 'ivory', 'rust'], 'Breathable piqué, a neat collar and a two-button placket. A wardrobe regular, thoughtfully made.', '100% cotton piqué', 'Regular fit', 'Machine wash at 30°C.'),
    make('w04', 'City Oxford Shirt', 'Western', 5450, 'formal-shirt', 3, ['white', 'blue', 'stone', 'sand'], 'Crisp oxford cloth with a button-down collar and curved hem. Designed for the working week and beyond.', '100% cotton oxford', 'Regular fit', 'Machine wash cold. Iron warm.'),
    make('w05', 'Off-Duty Fleece Hoodie', 'Western', 6950, 'hoodie', 5, ['grey', 'navy', 'olive', 'black'], 'Soft brushed fleece, a double-layer hood and a deep kangaroo pocket. Your slower-day uniform.', 'Cotton-rich brushed fleece', 'Relaxed fit', 'Wash inside out at 30°C.'),
    make('w06', 'Winter Rib Knit', 'Western', 7950, 'sweater', 5, ['ivory', 'charcoal', 'brown', 'olive'], 'An easy crewneck with broad rib details and a warm, textured finish.', 'Cotton-wool blend', 'Regular fit', 'Hand wash cold. Dry flat.'),
    make('w07', 'Indigo Worker Jacket', 'Western', 9950, 'denim-jacket', 3, ['blue', 'ink', 'stone', 'black'], 'A sturdy denim layer with patch pockets, metal buttons and just enough room for a sweatshirt.', '12 oz cotton denim', 'Regular fit', 'Wash infrequently, inside out.'),
    make('w08', 'District Unstructured Blazer', 'Western', 14950, 'blazer', 3, ['sand', 'navy', 'charcoal', 'olive'], 'Soft shoulders and a light half lining make this a blazer that feels as comfortable as it looks considered.', 'Linen-cotton suiting', 'Modern tailored fit', 'Professional dry clean.'),
    make('b01', 'Daily Straight Jeans', 'Bottoms', 5950, 'jeans', 5, ['blue', 'ink', 'black', 'stone'], 'A clean straight leg in substantial denim, with a little stretch for long days.', '98% cotton · 2% elastane', 'Straight leg', 'Wash inside out, cold.', pants),
    make('b02', 'Canvas Everyday Chino', 'Bottoms', 4950, 'chinos', 4, ['stone', 'sand', 'olive', 'navy'], 'A mid-rise chino with a straight, gently tapered leg. Pair it with a kurta, a tee or a crisp shirt.', 'Cotton stretch twill', 'Straight tapered fit', 'Machine wash cold.', pants),
    make('b03', 'District Pleated Trouser', 'Bottoms', 6950, 'trousers', 3, ['charcoal', 'sand', 'navy', 'stone'], 'A precise front pleat and easy waistband bring comfort to formal dressing.', 'Woven suiting blend', 'Relaxed tailored fit', 'Professional dry clean.', pants),
    make('b04', 'Noor Cotton Shalwar', 'Bottoms', 2450, 'shalwar', 0, ['ivory', 'white', 'sand', 'black'], 'Generous through the leg with a traditional gathered waistband and neat ankle finish.', '100% cotton', 'Traditional full fit', 'Wash cold. Iron while damp.'),
    make('b05', 'Saaf Straight Pajama', 'Bottoms', 2450, 'pajama', 1, ['white', 'ivory', 'black', 'sand'], 'A clean straight-cut pajama for a lighter, more streamlined traditional silhouette.', 'Cotton cambric', 'Straight fit', 'Gentle machine wash cold.'),
    make('b06', 'Off-Duty Jogger', 'Bottoms', 4450, 'joggers', 5, ['grey', 'navy', 'black', 'olive'], 'Soft fleece with a tapered leg, secure side pockets and a comfortable drawstring waist.', 'Cotton-rich fleece', 'Tapered fit', 'Machine wash at 30°C.'),
    make('b07', 'Coast Cotton Short', 'Bottoms', 3450, 'shorts', 4, ['sand', 'olive', 'navy', 'stone'], 'A considered above-knee length in crisp cotton twill, with practical side and back pockets.', '100% cotton twill', 'Regular fit', 'Machine wash cold.', pants),
    make('f01', 'Frontier Peshawari', 'Footwear', 7950, 'peshawari', 0, ['brown', 'black', 'sand', 'charcoal'], 'A broad leather cross-strap, hand-finished edges and a cushioned footbed. Rooted in a Pakistani classic.', 'Genuine leather upper', 'True to size', 'Wipe clean. Condition leather.', shoes),
    make('f02', 'Darbar Leather Khussa', 'Footwear', 5950, 'khussa', 2, ['brown', 'sand', 'black', 'ivory'], 'A softly pointed traditional silhouette in supple leather, finished with fine tonal stitching.', 'Genuine leather', 'Snug initially; softens with wear', 'Keep dry. Wipe with soft cloth.', shoes),
    make('f03', 'City Suede Loafer', 'Footwear', 8950, 'loafer', 3, ['brown', 'sand', 'navy', 'black'], 'A low-profile loafer with a penny strap and flexible sole, equally at home with tailoring or denim.', 'Suede upper · rubber sole', 'True to size', 'Brush with a suede brush.', shoes),
    make('f04', 'Everyday Court Sneaker', 'Footwear', 7450, 'sneaker', 4, ['white', 'stone', 'black', 'olive'], 'A simple leather court shape with tonal stitching and a comfortable cupsole.', 'Leather upper · rubber cupsole', 'True to size', 'Wipe clean. Air dry.', shoes),
    make('f05', 'District Leather Oxford', 'Footwear', 10950, 'oxford', 2, ['black', 'brown', 'charcoal', 'navy'], 'Closed lacing, a neat cap toe and polished leather for your more formal appointments.', 'Genuine leather', 'True to size', 'Polish regularly. Use shoe trees.', shoes),
    make('f06', 'Sahil Leather Sandal', 'Footwear', 5450, 'sandal', 1, ['brown', 'black', 'sand', 'olive'], 'An open summer sandal with wide leather straps, an adjustable buckle and a cushioned sole.', 'Leather upper · moulded footbed', 'True to size', 'Wipe clean. Avoid soaking.', shoes),
    make('a01', 'Waqt Dress Watch', 'Accessories', 14950, 'watch', 3, ['brown', 'black', 'navy', 'sand'], 'A restrained ivory dial, slim case and stitched leather strap. Designed to sit quietly under a cuff.', 'Stainless steel · leather strap', '38 mm case · quartz movement', 'Wipe dry. Avoid submersion.', ['One size']),
    make('a02', 'Daily Leather Belt', 'Accessories', 3450, 'belt', 3, ['brown', 'black', 'sand', 'navy'], 'Full-grain leather, clean edges and a brushed rectangular buckle. Built for daily wear.', 'Full-grain leather', '32 mm width', 'Wipe clean. Condition occasionally.', ['30', '32', '34', '36', '38']),
    make('a03', 'Pocket Leather Wallet', 'Accessories', 3950, 'wallet', 4, ['brown', 'black', 'navy', 'olive'], 'A slim bifold with six card slots and a full-length note compartment. Carries the essentials.', 'Genuine leather', '10.5 × 8.5 cm', 'Wipe clean with a dry cloth.', ['One size']),
    make('a04', 'Mehr Stone Cufflinks', 'Accessories', 2950, 'cufflinks', 2, ['charcoal', 'ivory', 'navy', 'olive'], 'A small polished frame around a coloured stone centre, with a secure swivel-back fastening.', 'Polished metal · stone insert', '16 mm face · pair', 'Store dry. Polish with soft cloth.', ['One size']),
    make('a05', 'District Textured Tie', 'Accessories', 2450, 'tie', 3, ['navy', 'rust', 'olive', 'charcoal'], 'A subtle textured weave and considered width for everyday tailoring and special occasions.', 'Woven silk blend', '7 cm blade', 'Professional dry clean.', ['One size']),
    make('a06', 'Aangan Pocket Square', 'Accessories', 1450, 'pocket-square', 2, ['ivory', 'rust', 'navy', 'olive'], 'A soft woven pocket square with a narrow contrasting border and hand-finished edges.', 'Linen-cotton blend', '30 × 30 cm', 'Cold hand wash. Iron warm.', ['One size']),
    make('a07', 'Dhoop Acetate Sunglasses', 'Accessories', 4450, 'sunglasses', 4, ['brown', 'black', 'olive', 'sand'], 'A balanced square frame with subtly rounded corners, dark lenses and comfortable curved arms.', 'Acetate frame · UV400 lenses', 'Medium · 49–21–145 mm', 'Clean with a lens cloth.', ['One size']),
    make('a08', 'Weekend Cotton Cap', 'Accessories', 1950, 'cap', 5, ['olive', 'sand', 'navy', 'black'], 'A low-profile six-panel cotton cap with a curved brim and adjustable metal fastening.', '100% cotton twill', 'Adjustable · 56–61 cm', 'Spot clean by hand.', ['One size'])
  ];
  let serial = 0;
  function garmentSVG(item, color) {
    const c = color || item.colors[0].hex;
    const u = 'raah-' + (++serial);
    const dark = '#252a28';
    let art = '';
    const front = `fill="url(#${u}cloth)" stroke="${dark}" stroke-opacity=".22" stroke-width="1"`;
    const seam = 'fill="none" stroke="#262c28" stroke-opacity=".2" stroke-width=".9"';
    const light = 'fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.2"';
    const buttons = (x, ys, r = 1.8) => ys.map(y => `<circle cx="${x}" cy="${y}" r="${r}" fill="#3d423c" opacity=".55"/><circle cx="${x-.4}" cy="${y-.5}" r=".5" fill="#fff" opacity=".5"/>`).join('');
    const fold = `<path d="M93 99c-7 33-3 70-10 104M151 98c5 30 2 72 8 107" ${seam}/><path d="M100 116c-3 24-2 52-5 76M144 125l4 66" ${light}/>`;
    const topType = ['kurta','embroidered-kurta','shalwar-kameez','sherwani','prince-coat'];
    if (topType.includes(item.type)) {
      const long = item.type !== 'prince-coat';
      const hem = long ? 231 : 178;
      const sher = item.type === 'sherwani';
      if (item.type === 'shalwar-kameez') art += `<path d="M91 170h58l10 85-26 2-12-59-7 59-29-1z" ${front}/><path d="M96 198l-4 49m49-47 9 47m-31-51v39" ${seam}/>`;
      art += `<path d="M106 39l-22 8-20 14-27 91 21 8 25-63-4 ${hem-97}q41 10 83 0l-5-${hem-97} 25 63 21-8-27-91-20-14-22-8z" ${front}/>`;
      art += `<path d="M106 39q14 11 28 0l4 17-17 8-18-8z" fill="url(#${u}fold)" stroke="${dark}" stroke-opacity=".22"/><path d="M121 63v${sher ? hem-69 : 60}" ${seam}/>`;
      art += buttons(125, sher ? [74,96,118,140,162,184,206] : [75,90,105]);
      art += `<path d="M43 138l20 7m115 0 20-7M84 65l-2 40m75-40 1 40M79 ${hem-9}q41 9 83 0" ${seam}/>${fold}<path d="M90 133h18m28 0h17" ${seam}/>`;
      if (sher || item.type === 'embroidered-kurta') {
        art += `<path d="M102 60v75h36V60M107 65v63h26V65" fill="none" stroke="#bda575" stroke-opacity=".65" stroke-width="1.2"/>`;
        for (let y=72; y<132; y+=10) art += `<path d="M104 ${y}l3 3-3 3-3-3zM136 ${y}l3 3-3 3-3-3z" fill="#c3ad85" opacity=".8"/>`;
      }
      if (item.type === 'prince-coat') art += `<path d="M119 119l-3 57m20-78h18" ${seam}/>`;
    } else if (item.type === 'waistcoat') {
      art = `<path d="M102 45l-23 9-10 27 14 19-3 125 36-15 6 9 38 9-3-127 14-20-11-27-24-9-16 20z" ${front}/><path d="M103 46l17 26 17-26m-17 26v137M82 101l9-28m66 28-9-28M91 151h21m21 0h19M136 105h18" ${seam}/>${buttons(124,[89,113,137,161,185])}<path d="M85 196l10-28m60 30-8-31" ${light}/>`;
      art += `<path d="M94 63l49 126M85 83l48 124m-33-149 47 124m-43-109 49 124" stroke="#fff" stroke-opacity=".09" stroke-width="2" fill="none"/>`;
    } else if (item.type === 'fabric') {
      art = `<path d="M57 83l89-31 48 47-30 115-91 25-28-36z" ${front}/><path d="M57 83l98 64 39-48-102 27m-47 77 110-56 9 67M76 132l15 87m15-100 12 92m16-84 14 72" ${seam}/><path d="M67 101l76 50-77 44 17 30 69-20" ${light}/><path d="M73 239l91-25" stroke="#967d5c" stroke-width="3"/><path d="M118 121l21-5 10 35-22 6z" fill="#d4c09d"/><text x="132" y="142" text-anchor="middle" fill="#725e43" font-size="7" font-family="serif" transform="rotate(-17 132 142)">RAAH</text>`;
    } else if (item.type === 'shawl') {
      art = `<path d="M75 46l100 17-37 63 45 99-83 11-26-99-24-30z" ${front}/><path d="M75 46l43 80-18 110m18-110 57-63M58 108l40 22m9 21 48-8m-44 24 51-7m-46 25 53-8" ${seam}/><path d="M78 59l35 67m0 14-10 81m27-82 36 72" ${light}/>`;
      for(let x=102;x<182;x+=5) art += `<path d="M${x} ${236-(x-102)*.14}l2 10" stroke="${c}" stroke-width="2"/>`;
    } else if (['shirt','formal-shirt','denim-jacket','blazer'].includes(item.type)) {
      const jacket = item.type==='denim-jacket', blazer=item.type==='blazer';
      art = `<path d="M102 43l-24 9-17 15-24 113 22 7 24-82-3 124q40 9 80 0l-3-124 24 82 22-7-24-113-17-15-24-9z" ${front}/>`;
      art += `<path d="M103 43l17 15 17-15 12 22-20 19-9-26-10 26-20-19z" fill="url(#${u}fold)" stroke="${dark}" stroke-opacity=".25"/>`;
      if(blazer) {
        art += `<path d="M102 43l18 42 18-42 6 31-14 18 10 12-20 40-25-40 12-12-17-18z" fill="url(#${u}fold)" stroke="#343a32" stroke-opacity=".25"/><path d="M120 143l-7 84M86 170h26m21 0h22m-22-61h20" ${seam}/>${buttons(120,[161,185],2.2)}`;
      } else {
        art += `<path d="M120 60v171m5-148v144" ${seam}/>${buttons(123,[91,114,137,160,183,206],jacket?2.3:1.5)}`;
        if(jacket) art += `<path d="M87 96h25v32H87zm43 0h25v32h-25zM85 83h72M84 215h74" ${seam}/><path d="M87 98l12 8 13-8m18 0 13 8 12-8" ${seam}/>${buttons(100,[110],1.8)}${buttons(143,[110],1.8)}`;
        else art += `<path d="M134 99h19v26q-9 8-19 0z" ${seam}/>`;
      }
      art += `<path d="M42 166l21 6m114 0 21-6M80 218q40 9 80 0" ${seam}/>${fold}`;
    } else if (['tee','polo','sweater','hoodie'].includes(item.type)) {
      const hoodie=item.type==='hoodie', sweater=item.type==='sweater', sleeves=hoodie||sweater;
      art = `<path d="M103 53l-25 7-24 19-${sleeves?'24 107 24 9 27-85':'19 42 26 15 19-31'}-3 122q40 10 80 0l-3-122 ${sleeves?'27 85 24-9-24-107':'19 31 26-15-19-42'}-24-19-25-7q-14 12-28 0z" ${front}/>`;
      art += `<path d="M103 53q17 28 34 0l-4-3q-13 15-26 0z" fill="url(#${u}fold)" stroke="#353a34" stroke-opacity=".18"/><path d="M79 211q41 9 81 0M82 87l-1 28m78-28 1 28" ${seam}/>${fold}`;
      if(hoodie) art += `<path d="M98 55q-18-35 7-41h27q27 10 10 41l-23 14z" fill="url(#${u}fold)" stroke="${dark}" stroke-opacity=".25"/><path d="M104 25q14 23 29 0l-5 29-9 8-11-9z" fill="${dark}" opacity=".25"/><path d="M103 61l-3 53m35-53 4 53" stroke="#ddd8ca" stroke-width="1.7"/><path d="M98 162h44l11 34H87z" ${front}/><path d="M98 162l-7 24m51-24 7 24" ${seam}/>`;
      if(item.type==='polo') art += `<path d="M102 50l17 10 18-10 8 13-18 18-8-21-8 21-17-18z" fill="url(#${u}fold)" stroke="${dark}" stroke-opacity=".2"/><path d="M119 61v40" ${seam}/>${buttons(124,[79,91],1.4)}`;
      if(sleeves) art += `<path d="M30 186l24 9m133 0 23-9M80 219q40 9 80 0" stroke="${dark}" stroke-opacity=".18" stroke-width="6" fill="none"/>`;
      if(sweater) for(let x=85;x<160;x+=5) art += `<path d="M${x} 83v127" stroke="#fff" stroke-opacity=".08" stroke-width="1"/>`;
    } else if (['jeans','chinos','trousers','shalwar','pajama','joggers','shorts'].includes(item.type)) {
      const baggy=item.type==='shalwar', short=item.type==='shorts', cuff=item.type==='joggers';
      art = `<path d="M82 40h76l${baggy?'12 55-16 145-29 0-6-139-8 139-29 0-13-145':short?'11 110-42 2-7-62-6 62-43-2': '7 202-34 1-12-143-9 143-34-1'}z" ${front}/><path d="M82 53h77M120 54v45m-7-43v36h7m-34-32 15 4-15 24m69-28-15 4 15 24" ${seam}/>`;
      art += `<path d="M89 97l-4 ${short?'40':'132'}m63-132 7 132M127 101l12 ${short?'36':'130'}" ${light}/>`;
      if(item.type==='jeans') art += `<path d="M91 43v13m19-13v13m22-13v13m18-13v13M86 71l13 2m51-2-13 2" stroke="#c8ac7a" stroke-width="1.2" fill="none"/><circle cx="122" cy="47" r="2" fill="#a78f65"/>`;
      if(item.type==='trousers') art += `<path d="M98 66l-5 162m48-162 9 162" stroke="${dark}" stroke-opacity=".25" stroke-width="1" fill="none"/>`;
      if(baggy||cuff||item.type==='pajama') art += `<path d="M82 44h76M83 48h74" ${seam}/><path d="M119 49l-8 30m10-30 8 29" stroke="#d8d0bc" stroke-width="1.2" fill="none"/>`;
      if(cuff) art += `<path d="M77 233h30m24 0h34" stroke="${dark}" stroke-opacity=".2" stroke-width="8"/>`;
      if(baggy) art += `<path d="M86 58l-4 61m12-61-6 68m14-68-6 54m54-54 7 64m-14-64 6 59" ${seam}/>`;
    } else if (['peshawari','khussa','loafer','sneaker','oxford','sandal'].includes(item.type)) {
      const upper = `fill="url(#${u}cloth)" stroke="#3b3027" stroke-opacity=".4" stroke-width="1.2"`;
      const shoe = item.type;
      if(shoe==='peshawari'||shoe==='sandal') {
        art = `<path d="M46 140q5-30 47-30 16 0 31 22l70 35q26 16 11 32-15 16-57-2L59 174q-22-5-13-34z" fill="#695340"/><path d="M49 136q12-24 43-22 22 2 31 23l70 34q14 8 13 18-21 8-56-8l-91-24q-14-5-10-21z" fill="#b29b79"/><path d="M84 117l36 19-23 38-32-8zM122 137l38 17-19 36-38-13z" ${upper}/>`;
        if(shoe==='peshawari') art += `<path d="M85 116l62 55-12 16-69-29z" ${upper}/><path d="M50 134q-9-35 17-40l24 23-10 8-13-15q-11 2-4 30" ${upper}/><path d="M78 125l49 46M91 129l45 42" ${light}/>`;
        else art += `<path d="M55 133l-4-29 16-9 26 24-11 10-18-17 5 29z" ${upper}/><rect x="67" y="101" width="13" height="15" rx="2" fill="none" stroke="#b1a07a" stroke-width="3" transform="rotate(-30 74 108)"/>`;
      } else {
        art = `<path d="M38 161l9-54 45-14 26 24q7 11 27 15l47 14q25 9 23 32-2 18-38 20l-95-7q-42-4-44-30z" fill="#3e3b35"/><path d="M39 154l8-50q22-18 44-10l24 24q8 11 30 15l48 12q22 8 22 26-14 17-48 13l-84-6q-31-1-44-24z" ${upper}/><path d="M43 169q37 13 62 11l66 5q26 0 43-12v11q-13 15-43 13l-70-5q-37 0-61-13z" fill="${shoe==='sneaker'?'#e2ded0':'#5d5142'}" stroke="#49443a" stroke-opacity=".3"/>`;
        art += `<path d="M50 116q17 17 39 15l24-15M50 123l-4 30q21 14 42 13" ${seam}/>`;
        if(shoe==='loafer') art += `<path d="M86 127l44 12-8 28-42-8z" fill="url(#${u}fold)" stroke="#3c362d" stroke-opacity=".35"/><path d="M97 136l20 5-1 8-20-5z" fill="#2c302b" opacity=".6"/><path d="M131 145q17-1 48 12 9 7 9 15M83 127l-5 29" ${seam}/>`;
        if(shoe==='khussa') art += `<path d="M119 128q27 18 71 15l17 7q-6-21-28-25l-33 6z" ${upper}/><path d="M88 129q37 29 106 31M91 134q35 30 104 32" fill="none" stroke="#bda780" stroke-width="1.2" stroke-dasharray="2 3"/>`;
        if(shoe==='sneaker'||shoe==='oxford') {
          art += `<path d="M87 117l30 13 16 27-32-6z" fill="url(#${u}fold)" stroke="#373c34" stroke-opacity=".2"/>`;
          for(let k=0;k<4;k++) art += `<path d="M${90+k*3} ${124+k*6}l26 8" stroke="${shoe==='sneaker'?'#dedbd0':'#282a27'}" stroke-width="2.3"/>`;
          art += `<path d="M155 145q-13 9-10 33" ${seam}/>`;
          if(shoe==='sneaker') art += `<path d="M58 119l-4 31m85-14-8 32 61 7" ${seam}/>`;
        }
      }
      art = `<g transform="translate(0 8) rotate(-8 120 145)">${art}</g>`;
    } else if (item.type==='watch') {
      art = `<path d="M103 23h34l8 73h-50zM95 171h50l-8 83h-34z" ${front}/><path d="M107 29l-5 61m31-61 5 61m-36 87 6 70m30-70-6 70" fill="none" stroke="#d5c09c" stroke-width="1" stroke-dasharray="2 3"/><rect x="97" y="88" width="46" height="92" rx="15" fill="#b4aa8e"/><circle cx="120" cy="133" r="43" fill="url(#${u}metal)" stroke="#746e5e"/><circle cx="120" cy="133" r="35" fill="#e8e4d7"/><circle cx="120" cy="133" r="30" fill="none" stroke="#cbc4af" stroke-width=".7"/><path d="M120 110v24l16 10" stroke="#525849" stroke-width="2" fill="none"/><path d="M120 133l-11 19" stroke="#a8734d" stroke-width="1"/><circle cx="120" cy="133" r="2.8" fill="#6b705d"/><rect x="163" y="128" width="5" height="11" rx="1" fill="#9b937e"/>`;
      for(let a=0;a<12;a++) art += `<path d="M120 104v4" stroke="#6a6a59" stroke-width="1.6" transform="rotate(${a*30} 120 133)"/>`;
    } else if(item.type==='belt') {
      art = `<path d="M58 75q38-26 93-2 43 19 35 65-4 27-42 29l-40-1 2-24 41 1q20-2 17-20-5-28-47-30-36-3-50 10z" ${front}/><path d="M60 81q40-25 87-4 38 17 33 56m-74 17h39" ${light}/><path d="M57 93l25 7 19 113-28 5z" ${front}/><path d="M65 105l16 101m-7-103 15 102" stroke="#d7bd94" stroke-width=".8" fill="none" stroke-dasharray="2 3"/><rect x="93" y="133" width="43" height="39" rx="5" fill="url(#${u}metal)" stroke="#787564"/><rect x="100" y="140" width="29" height="25" rx="2" fill="#4b4c43"/><path d="M94 151h24" stroke="#b6b09c" stroke-width="3"/><circle cx="83" cy="186" r="1.8" fill="#3d362c"/><circle cx="84" cy="195" r="1.8" fill="#3d362c"/>`;
    } else if(item.type==='wallet') {
      art = `<path d="M48 92l84-17 62 29v111l-89 10-57-25z" fill="url(#${u}fold)" stroke="#41372c" stroke-opacity=".4"/><path d="M48 92l55 25 91-13v111l-89 10-57-25z" ${front}/><path d="M103 117v108M53 99l46 22v96l-46-22zM110 123l77-11v97l-77 9z" fill="none" stroke="#d2b78f" stroke-opacity=".65" stroke-width=".8" stroke-dasharray="2 2"/><path d="M119 112l58-9v-9l-57 9z" fill="#c8c2b2"/><path d="M61 104l24 10m-24 9 24 10m-24 9 24 10" ${seam}/><text x="147" y="192" text-anchor="middle" fill="#e0c89e" fill-opacity=".7" font-size="8" font-family="serif" letter-spacing="2" transform="skewY(-8)">RAAH</text>`;
    } else if(item.type==='cufflinks') {
      art = `<g transform="rotate(-17 85 141)"><rect x="75" y="132" width="31" height="8" rx="3" fill="url(#${u}metal)"/><rect x="64" y="143" width="53" height="32" rx="9" fill="url(#${u}metal)" stroke="#8b826c"/><rect x="72" y="149" width="37" height="20" rx="5" ${front}/><path d="M77 153h27" ${light}/></g><g transform="translate(71 -27) rotate(19 85 141)"><rect x="75" y="132" width="31" height="8" rx="3" fill="url(#${u}metal)"/><rect x="64" y="143" width="53" height="32" rx="9" fill="url(#${u}metal)" stroke="#8b826c"/><rect x="72" y="149" width="37" height="20" rx="5" ${front}/><path d="M77 153h27" ${light}/></g>`;
    } else if(item.type==='tie') {
      art = `<path d="M107 32h28l-7 35 17 161-24 24-25-23 17-162z" ${front}/><path d="M107 32l14 20 14-20-4 29-18 6z" fill="url(#${u}fold)" stroke="#3a3e35" stroke-opacity=".25"/><path d="M116 73l-13 153 18 18" ${light}/>`;
      for(let y=92;y<228;y+=19) art += `<path d="M${110-(y-92)*.09} ${y}l25-13" stroke="#e7dfca" stroke-opacity=".17" stroke-width="4"/>`;
    } else if(item.type==='pocket-square') {
      art = `<path d="M63 124l31-73 36 52 34-39 27 79-18 72-95 10z" ${front}/><path d="M94 51l12 99m24-47-10 50m44-89-29 95M63 124l49 43 79-24-18 72-95 10z" fill="url(#${u}fold)" stroke="#393f35" stroke-opacity=".2"/><path d="M71 130l40 45 73-24-18 57-83 9z" fill="none" stroke="#a97955" stroke-opacity=".8" stroke-width="2"/><path d="M94 70l8 67m58-55-23 57" ${light}/>`;
    } else if(item.type==='sunglasses') {
      art = `<path d="M29 126l22-17 37-34 7 8-38 45m153-2-22-17-37-34-7 8 38 45" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round"/><path d="M28 126q35-14 77 0l8 7h14l8-7q42-14 77 0l-7 44q-7 18-32 17-30 0-37-25l-7-17h-18l-7 17q-6 25-36 25-25 1-33-17z" ${front}/><path d="M38 132q28-9 61 0l-5 28q-4 17-26 16-21 1-25-12zM142 132q31-9 60 0l-5 32q-5 13-24 12-22 1-26-16z" fill="#43514c" stroke="#29372e"/><path d="M46 137l36 32m67-33 34 34" stroke="#bdc9bc" stroke-opacity=".18" stroke-width="9"/><path d="M41 128h6m146 0h6" stroke="#c5b795" stroke-width="2"/>`;
    } else if(item.type==='cap') {
      art = `<path d="M60 156q-6-84 56-89 57 0 65 78l-42 37z" ${front}/><path d="M118 68q-25 36-13 95m13-95q30 34 25 85M61 149q54-10 118-2" ${seam}/><path d="M62 154q60-16 117-7l35 38q-33 34-86 5z" fill="url(#${u}fold)" stroke="#323d2d" stroke-opacity=".3"/><path d="M72 158q53-12 99-5l31 30" ${light}/><ellipse cx="118" cy="69" rx="6" ry="3" fill="url(#${u}fold)"/><path d="M106 127l9-10 9 10-9 11z" fill="none" stroke="#e5d8bc" stroke-opacity=".65" stroke-width="1.3"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 280" role="img" aria-label="${item.name}" class="garment-svg"><defs><linearGradient id="${u}cloth" x1="0" y1="0" x2="1" y2=".35"><stop stop-color="${c}"/><stop offset=".27" stop-color="${c}"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset=".54" stop-color="${c}"/><stop offset=".85" stop-color="${c}"/><stop offset="1" stop-color="#252c26" stop-opacity=".35"/></linearGradient><linearGradient id="${u}fold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="#384032" stop-opacity=".65"/></linearGradient><linearGradient id="${u}metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#dedbcc"/><stop offset=".4" stop-color="#a59d86"/><stop offset=".6" stop-color="#ddd8c7"/><stop offset="1" stop-color="#8a826d"/></linearGradient><filter id="${u}shadow" x="-30%" y="-20%" width="160%" height="150%"><feDropShadow dx="0" dy="8" stdDeviation="5" flood-color="#3b3023" flood-opacity=".15"/></filter></defs><g filter="url(#${u}shadow)">${art}</g></svg>`;
  }
  const paths = {
    bag: '<path d="M5 7h14l1 14H4L5 7Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    shirt: '<path d="m8 3-5 3-2 5 5 2 1-3v11h10V10l1 3 5-2-2-5-5-3a4 4 0 0 1-8 0Z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    measure: '<path d="m3 15 12-12 6 6L9 21 3 15Z"/><path d="m12 6 3 3m-6 0 2 2m-5 1 3 3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    'arrow-left':'<path d="M19 12H5m6-6-6 6 6 6"/>',
    'arrow-right':'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', minus:'<path d="M5 12h14"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    heart:'<path d="M20.8 4.8a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-9.4a5.5 5.5 0 0 0 0-7.8Z"/>',
    rotate:'<path d="M3 10a9 9 0 1 1 2 8M3 4v6h6"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
    volume:'<path d="m11 4-6 5H2v6h3l6 5V4Zm5 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>',
    filter:'<path d="M4 6h16M7 12h10m-7 6h4"/>',
    sparkles:'<path d="m12 3 2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3Z"/>',
    truck:'<path d="M1 5h13v12H1V5Zm13 5h4l4 4v3h-8"/><circle cx="5" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    bookmark:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>'
  };
  function icon(name) { return `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`; }
  window.RAAH = { items, categories, garmentSVG, icon };
})();
