import { reactive } from 'vue'

const KEY = 'viewmylist'

function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

export const state = reactive({
  AboutSaydadata: [
    {
        id:1,
        title:"Bab Al Saray for breakfast and sitting in the heart of old Sidon",
        text:"Bab Al Saray is a cozy, culturally rich breakfast spot nestled in the heart of old Sidon. Surrounded by history and local charm, it offers a relaxing escape with the flavors of authentic Lebanese mornings.",
        image:"Bab_Al_Saray.jpg",
        googlemaplink:"https://www.google.com/maps/place/33%C2%B033'48.6%22N+35%C2%B022'13.7%22E/@33.563486,35.37046,17z/data=!3m1!4b1!4m4!3m3!8m2!3d33.563486!4d35.37046?entry=ttu&g_ep=EgoyMDI1MDgxOS4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Located just steps away from Saida’s old souks, Bab Al Saray blends heritage and hospitality. With traditional architecture, warm lighting, and the aroma of fresh saj bread and za’atar, it’s the perfect place to start your day while soaking in the city’s historical vibes.",
        VisitResoan:"Whether you're fueling up before exploring the Sea Castle or just craving a peaceful morning among locals, Bab Al Saray offers a unique experience of traditional Lebanese breakfast in a location full of soul and stories.",
        Nearbylocations:["Saida Sea Castle (Crusader fortress)","Soap Museum","Khan al‑Franj and Debbane Palace" ],
        Addedtomylist:false,
        category: 'Café',
        popularity: 4,
        kidFriendly: true,
        typeOfVisit: 'Foodie',
    },
    {
        id:2,
        title:"Abu Rami for falafel in the town, meaning the old Sidon market",
        text:"Abu Rami is more than just a falafel stop — it’s a local legend nestled deep in the heart of Saida’s old market. Known for its crispy falafel, warm pita, and welcoming vibes, it’s a must-visit for anyone seeking authentic street food and a taste of Saida’s everyday life.",
        image:"Abu_Rami.jpg",
        googlemaplink:"https://www.google.com/maps/place/Falafel+Abou+Rami/@33.5656244,35.3715907,17z/data=!3m1!4b1!4m6!3m5!1s0x151ef01456b9291b:0x72fede60b2c4335a!8m2!3d33.5656244!4d35.3715907!16s%2Fg%2F11g6xt1y7x?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Located in the bustling alleys of the old souk, Abu Rami serves up some of the best falafel sandwiches in town. With fresh vegetables, house-made tahini, and falafel fried to golden perfection, this humble spot offers a delicious break for hungry wanderers and food lovers alike.",
        VisitResoan:"If you want to eat like a local and experience Saida’s food culture in its purest form, Abu Rami is the place. Affordable, fast, and full of flavor, it’s the perfect stop during your market stroll.",
        Nearbylocations:["Main branch (original)","Food Truck Park Saida branch"],
        Addedtomylist:false,
        category: 'Café',
        popularity: 5,
        kidFriendly: true,
        typeOfVisit: 'Foodie'
    },
    {
        id:3,
        title:"The Castle Boutique Hotel Big Sea Castle",
        text:"The Castle Boutique Hotel is a charming stay right next to Saida’s iconic Sea Castle, offering guests a unique blend of modern comfort and historical surroundings. It’s where hospitality meets heritage — perfect for travelers looking to stay close to Saida’s most treasured landmark.",
        image:"Castle_Boutique.jpg",
        googlemaplink:"https://www.google.com/maps/place/Yacoub+Hotel/@33.5481337,35.2874934,12.5z/data=!4m16!1m5!2m4!1sThe+Castle+Boutique+Hotel+Big+Sea+Castle!5m2!5m1!1s2025-09-09!3m9!1s0x151ef015bb740849:0x9e61fd61d72f32ce!5m3!1s2025-09-09!4m1!1i2!8m2!3d33.5638639!4d35.3718748!16s%2Fg%2F11xj4lqm2?entry=ttu&g_ep=EgoyMDI1MDgxOS4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Overlooking the Mediterranean and steps away from the 13th-century Sea Castle, this boutique hotel offers beautifully designed rooms, sea-view balconies, and a peaceful atmosphere. With its elegant interior and warm service, it’s ideal for those who want to relax and explore the city from a central, picturesque location.",
        VisitResoan:"The Castle Boutique Hotel is the perfect base for exploring Saida. Whether you're here for history, photography, or relaxation, staying this close to the Sea Castle means you're waking up with a view and walking distance from all the action.",
        Nearbylocations:["SSidon Sea Castle","Saida Souk (Old Market)","Debbane Palace (Qasr Debbané)","Khan al‑Franj (Caravansary of the Franks)","Soap Museum (Khan al‑Sabun)" ],
        Addedtomylist:false,
        category: 'Historical',
        popularity: 4,
        kidFriendly: true,
        typeOfVisit: 'Relaxing'
    },
    {
        id:4,
        title:"Al-Zira is a small island off the coast of Sidon.",
        text:"Al-Zira is a peaceful, rocky island just off Saida’s coast, offering a quiet escape and scenic views of the city’s shoreline. Loved by locals and visitors alike, it’s a serene spot for swimming, picnicking, and connecting with the sea.",
        image:"Al_Zira.jpg",
        googlemaplink:"https://www.google.com/maps/place/Zireh+Island/@33.5729343,35.3679776,17z/data=!4m6!3m5!1s0x151ef06d44d06959:0xaad00de59954439b!8m2!3d33.5729343!4d35.3679776!16s%2Fg%2F11b6nvs91m?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Often reached by small fishing boats from Saida’s harbor, Al-Zira (also known as “Zireh”) is a natural island where time slows down. With clear blue waters, rugged stone terrain, and panoramic views of the Sea Castle and coastline, it’s perfect for a laid-back beach day or a quiet sunset.",
        VisitResoan:"Visit Al-Zira to unwind in nature, swim in crystal waters, or enjoy a boat ride just minutes from the city. It’s a hidden gem for those looking to escape the crowds and experience Saida from a new perspective.",
        Nearbylocations:["Sidon Sea Castle","Debbane Palace (Qasr Debbane)","Khan al‑Franj","Soap Museum (Khan al‑Sabun)" ],
        Addedtomylist:false,
        category: 'Historical',
        popularity: 4,
        kidFriendly: false,
        typeOfVisit: 'Relaxing',
    },
    {
        id:5,
        title:"Khan al-Franj",
        text:"Khan al-Franj is a beautifully preserved caravanserai in the heart of Saida’s old city. Once a vibrant trading hub, it now stands as a peaceful courtyard surrounded by arches, echoing centuries of history and cultural exchange.",
        image:"Khan_al_Franj.jpg",
        googlemaplink:"https://www.google.com/maps/place/Khan+El+Franj/@33.5642017,35.3672134,17z/data=!3m1!4b1!4m6!3m5!1s0x151ef01545fcd151:0x6f2b769bc279e79c!8m2!3d33.5642017!4d35.3697883!16s%2Fg%2F1td450cp?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Built in the 17th century by Emir Fakhreddine II, Khan al-Franj (meaning 'Caravansary of the Foreigners') once hosted French merchants and travelers. The rectangular building features a large central courtyard, two-story arcades, and traditional stone architecture. Today, it's a cultural landmark used for exhibitions and events.",
        VisitResoan:"Step into Khan al-Franj to experience the elegance of Ottoman-era architecture and feel the echoes of Saida's vibrant trade history. It’s a must-see for lovers of culture, photography, and peaceful historic spaces.",
        Nearbylocations:["Bab al‑Saray Mosque","Sidon Old Souk & Suq al-Harir / Suq al-Ars","Debbane Palace (Qasr Debbane)","Soap Museum (Khan al‑Sabun)","Sidon Sea Castle (Crusader Castle)" ],
        Addedtomylist:false,
        category: 'Historical',
        popularity: 4,
        kidFriendly: true,
        typeOfVisit: 'Cultural',
    },
    {
        id:6,
        title:"Khan Al-Saboun Museum also sells old Arabic soap.",
        text:"Khan Al-Saboun is a unique museum and artisan shop in the heart of Saida, where traditional Arabic soap-making comes to life. It's a blend of history, scent, and craftsmanship you can see, touch, and take home.",
        image:"Khan_Al_Saboun.jpg",
        googlemaplink:"https://www.google.com/maps/place/Soap+Museum+-+Saida/@33.562664,35.3687561,17z/data=!3m1!4b1!4m6!3m5!1s0x151ef03e2b0e33d3:0x43ecf8952fd243cc!8m2!3d33.562664!4d35.371331!16s%2Fg%2F122bfsy_?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Originally an Ottoman-era caravanserai, Khan Al-Saboun has been transformed into a beautifully curated space that showcases the rich heritage of soap-making in the region. Visitors can explore the old stone rooms, learn about natural ingredients, and witness how olive oil-based soaps are still made today — all while enjoying the museum’s calming aroma.",
        VisitResoan:"Whether you're looking for a sensory experience, handmade souvenirs, or a deeper understanding of Saida’s artisanal traditions, Khan Al-Saboun is a must-visit. It’s both a cultural experience and a place to shop for high-quality, fragrant products.",
        Nearbylocations:["Bab al‑Saray Mosque","Sidon Old Souk & Suq al-Harir / Suq al-Ars","Debbane Palace (Qasr Debbane)","Soap Museum (Khan al‑Sabun)","Sidon Sea Castle (Crusader Castle)" ],
        Addedtomylist:false,
        category: 'Historical',
        popularity: 5,
        kidFriendly: true,
        typeOfVisit: 'Cultural',
    },
    {
        id:7,
        title:"Temple of Ashmun",
        text:"The Temple of Eshmun is an ancient Phoenician healing sanctuary located just outside Saida. Dedicated to the god of healing, it’s a powerful reminder of the city’s deep spiritual and cultural roots, surrounded by olive groves and quiet hills.",
        image:"Temple_of_Ashmun.jpg",
        googlemaplink:"https://www.google.com/maps/place/Temple+of+Eshmun/@33.5856666,35.3939353,17z/data=!3m1!4b1!4m6!3m5!1s0x151ee54e5a589b99:0x118e0ebbb1b6e0f5!8m2!3d33.5856666!4d35.3965102!16s%2Fm%2F05myhp_?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Built between the 7th and 6th centuries BCE, the Temple of Eshmun was the most important religious site in Phoenician Sidon. It was dedicated to Eshmun, the god of healing and renewal. The site features large stone platforms, sacred pools, and Roman additions such as columns and mosaics. Today, it stands as a serene archaeological park, perfect for exploring ancient mythology and architecture.",
        VisitResoan:"For history lovers, the Temple of Eshmun offers a rare glimpse into Phoenician religious life and early healing practices. It's a peaceful, open-air site ideal for slow walks, learning, and reflecting on ancient spirituality.",
        Nearbylocations:["Sidon Old City & Souks","Sidon Sea Castle","Khan al‑Saboun (Soap Museum)","Khan al‑Franj" ],
        Addedtomylist:false,
        category: 'Historical',
        popularity: 4,
        kidFriendly: false,
        typeOfVisit: 'Cultural',
    },
    {
        id:8,
        title:"New Bathroom, Sidon",
        text:"The New Bathroom in Sidon, or Hammam al-Jadeed, is a stunning example of Ottoman architecture and urban culture. Once a vital part of daily life, this restored public bathhouse now stands as a cultural landmark rich in art, history, and memory.",
        image:"New_Bathroom.jpg",
        googlemaplink:"https://www.google.com/maps/place/Hammoud+bath+center/@33.5512672,35.3749983,17z/data=!3m1!4b1!4m6!3m5!1s0x151ef03a9cebe609:0xf01f41ed3f6221d7!8m2!3d33.5512672!4d35.3775732!16s%2Fg%2F11c6w0s8ys?entry=ttu&g_ep=EgoyMDI1MDgwNC4wIKXMDSoASAFQAw%3D%3D",
        Discription:"Built in the 18th century, the New Bathroom was among the last traditional hammams constructed in Lebanon. With its high domes, marble floors, and stained-glass lighting, the space once welcomed locals for bathing, relaxation, and socializing. Though no longer operational as a bathhouse, it has been restored and repurposed as a cultural exhibition venue, preserving its architectural charm and historical value.",
        VisitResoan:"Visit the New Bathroom to experience Saida’s social past and admire the elegant design of Ottoman public life. It's a peaceful, photogenic site that tells the story of community, cleanliness, and tradition in the city’s golden age.",
        Nearbylocations:["Sidon Old City & Souks","Sidon Sea Castle","Khan al‑Saboun (Soap Museum)","Khan al‑Franj" ],
        Addedtomylist:false,
        category: 'Historical',
        popularity: 4,
        kidFriendly: false,
        typeOfVisit: 'Cultural',
    }
    
],
  viewmylist: loadFromStorage(),
})

function save() {
  localStorage.setItem(KEY, JSON.stringify(state.viewmylist))
}

export function addToList(item) {
  if (!state.viewmylist.some(i => i.id === item.id)) {
    state.viewmylist.push(item)
    save()
  }
}

export function removeFromList(id) {
  state.viewmylist = state.viewmylist.filter(i => i.id !== id)
  save()
}

export function replaceList(arr) {
  state.viewmylist = Array.isArray(arr) ? arr : []
  save()
}

export function syncFromStorage() {
  const saved = loadFromStorage()
  if (JSON.stringify(saved) !== JSON.stringify(state.viewmylist)) {
    state.viewmylist = saved
  }
}
