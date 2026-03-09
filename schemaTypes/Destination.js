// schemaTypes/destination.js
export default {
  name: 'destination',
  title: 'Destination',
  type: 'document',
  icon: () => '🗺️',
  groups: [
    { name: 'basic',       title: '📋 Basic Info' },
    { name: 'budget',      title: '💰 Budget' },
    { name: 'hotels',      title: '🏨 Hotels' },
    { name: 'restaurants', title: '🍽️ Restaurants' },
    { name: 'attractions', title: '📸 Attractions' },
    { name: 'food',        title: '🥘 Famous Food' },
    { name: 'transport',   title: '🚌 Transport' },
    { name: 'weather',     title: '🌤️ Weather' },
    { name: 'itinerary',   title: '📅 Sample Itinerary' },
    { name: 'packing',     title: '🎒 Packing List' },
  ],
  fields: [

    // ── BASIC INFO ──────────────────────────────────────────────────────
    { group:'basic', name:'name',   title:'Destination Name', type:'string', validation:R=>R.required(), description:'e.g. Ooty, Munnar, Goa' },
    { group:'basic', name:'state',  title:'State',            type:'string', description:'e.g. Tamil Nadu, Kerala' },
    { group:'basic', name:'slug',   title:'Slug',             type:'slug', options:{source:'name'}, validation:R=>R.required() },
    { group:'basic', name:'overview', title:'Overview / Description', type:'text', rows:5 },
    { group:'basic', name:'coverImage', title:'📷 Cover Photo (Main Banner)', type:'image', options:{hotspot:true},
      fields:[{name:'alt',title:'Description of photo',type:'string'}] },
    { group:'basic', name:'galleryImages', title:'🖼️ Gallery Photos', type:'array', description:'Add 5-10 beautiful destination photos',
      of:[{ type:'image', options:{hotspot:true},
        fields:[
          {name:'caption',title:'Caption (what is in this photo)',type:'string'},
          {name:'alt',    title:'Alt text',                       type:'string'},
        ],
      }],
    },
    { group:'basic', name:'tags', title:'Tags', type:'array', of:[{type:'string'}],
      options:{ list:[
        {title:'⛰️ Hill Station',value:'hill_station'},{title:'🏖️ Beach',value:'beach'},
        {title:'🏛️ Heritage',   value:'heritage'},    {title:'🐘 Wildlife',value:'wildlife'},
        {title:'🧗 Adventure',  value:'adventure'},   {title:'🛕 Pilgrimage',value:'pilgrimage'},
        {title:'💑 Honeymoon',  value:'honeymoon'},   {title:'👨‍👩‍👧 Family',value:'family'},
        {title:'🌿 Nature',     value:'nature'},      {title:'🏙️ City',value:'city'},
      ]},
    },
    { group:'basic', name:'bestFor', title:'Best For', type:'array', of:[{type:'string'}],
      options:{ list:[
        {title:'👨‍👩‍👧 Family',value:'Family'},{title:'💑 Couple',value:'Couple'},
        {title:'🧍 Solo',    value:'Solo'},  {title:'👫 Friends',value:'Friends'},
      ]},
    },
    { group:'basic', name:'bestMonths', title:'Best Months to Visit', type:'array', of:[{type:'string'}],
      options:{ list:['January','February','March','April','May','June','July','August','September','October','November','December'].map(m=>({title:m,value:m})) },
    },

    // ── BUDGET PER DAY ──────────────────────────────────────────────────
    { group:'budget', name:'budgetPerDay', title:'Budget Per Day (Per Person ₹)', type:'object', fields:[
      { name:'budget',   title:'🪙 Budget Category',   type:'object', fields:[
        {name:'minAmount',title:'Min ₹/day',type:'number'},{name:'maxAmount',title:'Max ₹/day',type:'number'},
        {name:'includes', title:'What it includes',type:'string',description:'e.g. Budget hotel, street food, local bus'},
        {name:'image',    title:'Photo',type:'image',options:{hotspot:true}},
      ]},
      { name:'midRange', title:'💳 Mid-Range Category', type:'object', fields:[
        {name:'minAmount',title:'Min ₹/day',type:'number'},{name:'maxAmount',title:'Max ₹/day',type:'number'},
        {name:'includes', title:'What it includes',type:'string',description:'e.g. 3-star hotel, restaurant, cab'},
        {name:'image',    title:'Photo',type:'image',options:{hotspot:true}},
      ]},
      { name:'luxury',   title:'💎 Luxury Category',    type:'object', fields:[
        {name:'minAmount',title:'Min ₹/day',type:'number'},{name:'maxAmount',title:'Max ₹/day',type:'number'},
        {name:'includes', title:'What it includes',type:'string',description:'e.g. 5-star resort, fine dining, private car'},
        {name:'image',    title:'Photo',type:'image',options:{hotspot:true}},
      ]},
    ]},

    // ── HOTELS ──────────────────────────────────────────────────────────
    { group:'hotels', name:'hotels', title:'Hotels', type:'array',
      description:'Add hotels for each category: Budget, Mid-range, Luxury',
      of:[{ type:'object', fields:[
        {name:'name',          title:'Hotel Name',            type:'string'},
        {name:'type',          title:'Category',              type:'string', options:{list:['Budget','Mid-range','Luxury','Resort','Homestay','Hostel']}},
        {name:'pricePerNight', title:'Price Per Night (₹)',   type:'number'},
        {name:'area',          title:'Location / Area',       type:'string'},
        {name:'rating',        title:'Rating out of 5',       type:'number'},
        {name:'phone',         title:'Phone Number',          type:'string'},
        {name:'website',       title:'Booking Link',          type:'url'},
        {name:'description',   title:'Short Description',     type:'text', rows:2},
        {name:'image',         title:'📷 Hotel Photo',        type:'image', options:{hotspot:true}, fields:[{name:'alt',title:'Alt Text',type:'string'}]},
        {name:'amenities',     title:'Amenities',             type:'array', of:[{type:'string'}],
          options:{list:['WiFi','AC','Restaurant','Room Service','Parking','Pool','Gym','Spa','Hot Water','Laundry','Breakfast Included']}},
      ], preview:{select:{title:'name',subtitle:'type',media:'image'}} }],
    },

    // ── RESTAURANTS ─────────────────────────────────────────────────────
    { group:'restaurants', name:'restaurants', title:'Restaurants', type:'array',
      description:'Add popular restaurants — variety of cuisines and prices',
      of:[{ type:'object', fields:[
        {name:'name',       title:'Restaurant Name',          type:'string'},
        {name:'cuisine',    title:'Cuisine Type',             type:'string', options:{list:['South Indian','North Indian','Chinese','Continental','Mughlai','Kerala','Tamil','Street Food','Bakery','Cafe','Multi-cuisine','Seafood']}},
        {name:'priceForTwo',title:'Avg Price for Two (₹)',    type:'number'},
        {name:'mustTry',    title:'Must Try Dishes',          type:'array', of:[{type:'string'}]},
        {name:'openingTime',title:'Opening Time',             type:'string', description:'e.g. 8:00 AM'},
        {name:'closingTime',title:'Closing Time',             type:'string', description:'e.g. 10:30 PM'},
        {name:'rating',     title:'Rating out of 5',          type:'number'},
        {name:'area',       title:'Location / Area',          type:'string'},
        {name:'vegNonVeg',  title:'Food Type',                type:'string', options:{list:['Veg Only','Non-Veg Only','Both Veg & Non-Veg']}},
        {name:'phone',      title:'Phone Number',             type:'string'},
        {name:'image',      title:'📷 Restaurant Photo',      type:'image', options:{hotspot:true}, fields:[{name:'alt',title:'Alt Text',type:'string'}]},
        {name:'foodPhotos', title:'📷 Food Photos',           type:'array', of:[{type:'image',options:{hotspot:true},fields:[{name:'dish',title:'Dish Name',type:'string'}]}]},
      ], preview:{select:{title:'name',subtitle:'cuisine',media:'image'}} }],
    },

    // ── ATTRACTIONS ─────────────────────────────────────────────────────
    { group:'attractions', name:'attractions', title:'Attractions & Places to Visit', type:'array',
      description:'Add all famous places — temples, viewpoints, parks, lakes, museums etc',
      of:[{ type:'object', fields:[
        {name:'name',           title:'Place Name',              type:'string'},
        {name:'type',           title:'Type of Place',           type:'string', options:{list:['Temple','Viewpoint','Museum','Park','Lake','Beach','Fort','Palace','Market','Waterfall','Trek','Wildlife','Garden','Shopping','Zoo']}},
        {name:'description',    title:'Description',             type:'text', rows:3},
        {name:'openingTime',    title:'Opening Time',            type:'string'},
        {name:'closingTime',    title:'Closing Time',            type:'string'},
        {name:'closedOn',       title:'Closed On',               type:'string', description:'e.g. Monday, Never'},
        {name:'entryFeeAdult',  title:'Entry Fee Adult (₹)',     type:'number', description:'0 if free'},
        {name:'entryFeeChild',  title:'Entry Fee Child (₹)',     type:'number', description:'0 if free'},
        {name:'extraFees',      title:'Extra Charges',           type:'array',
          of:[{type:'object',fields:[{name:'label',title:'For what',type:'string'},{name:'amount',title:'Amount ₹',type:'number'}]}]},
        {name:'visitDuration',  title:'How Long to Spend Here',  type:'string', description:'e.g. 1-2 hours'},
        {name:'bestTimeToVisit',title:'Best Time to Visit',      type:'string', description:'e.g. Early morning, Sunset'},
        {name:'rating',         title:'Rating out of 5',         type:'number'},
        {name:'tips',           title:'Tips for Visitors',       type:'array', of:[{type:'string'}]},
        {name:'coverImage',     title:'📷 Main Photo',           type:'image', options:{hotspot:true}, fields:[{name:'alt',title:'Alt Text',type:'string'}]},
        {name:'photos',         title:'📷 More Photos',          type:'array', of:[{type:'image',options:{hotspot:true},fields:[{name:'caption',title:'Caption',type:'string'}]}]},
      ], preview:{select:{title:'name',subtitle:'type',media:'coverImage'}} }],
    },

    // ── FAMOUS FOOD ─────────────────────────────────────────────────────
    { group:'food', name:'famousFood', title:'Famous Local Food & Specialties', type:'array',
      description:'Local dishes, street food, sweets, drinks unique to this place',
      of:[{ type:'object', fields:[
        {name:'name',       title:'Food Name',         type:'string'},
        {name:'type',       title:'Category',          type:'string', options:{list:['Breakfast','Lunch','Dinner','Snack','Sweet','Drink','Takeaway/Souvenir']}},
        {name:'price',      title:'Approx Price (₹)',  type:'number'},
        {name:'where',      title:'Where to Buy',      type:'string'},
        {name:'description',title:'Description',       type:'string'},
        {name:'image',      title:'📷 Food Photo',     type:'image', options:{hotspot:true}},
      ], preview:{select:{title:'name',subtitle:'type',media:'image'}} }],
    },

    // ── TRANSPORT ───────────────────────────────────────────────────────
    { group:'transport', name:'transport', title:'Transport Information', type:'object', fields:[
      { name:'fromCities', title:'How to Reach (From Major Cities)', type:'array',
        description:'Add transport from nearby cities like Chennai, Bangalore etc',
        of:[{ type:'object', fields:[
          {name:'from',  title:'From City', type:'string'},
          {name:'modes', title:'Transport Options', type:'array',
            of:[{ type:'object', fields:[
              {name:'type',    title:'Mode',           type:'string', options:{list:['Bus','Train','Flight','Cab','Auto','Bike Taxi']}},
              {name:'duration',title:'Travel Duration',type:'string', description:'e.g. 6-7 hrs'},
              {name:'price',   title:'Approx Price ₹', type:'number'},
              {name:'operator',title:'Operator',       type:'string', description:'e.g. SETC, KSRTC'},
              {name:'note',    title:'Important Note', type:'string'},
            ], preview:{select:{title:'type',subtitle:'duration'}} }],
          },
        ], preview:{select:{title:'from'},prepare:({title})=>({title:`From ${title}`})} }],
      },
      { name:'localTransport', title:'Local Transport Inside City', type:'array',
        of:[{ type:'object', fields:[
          {name:'type',   title:'Transport Type', type:'string', options:{list:['Auto Rickshaw','Local Bus','Taxi/Cab','Bike Rental','Cycle Rental','Toy Train','Metro','Boat']}},
          {name:'avgFare',title:'Average Fare',   type:'string', description:'e.g. ₹50-150 per trip'},
          {name:'tips',   title:'Tips',           type:'string'},
        ]}],
      },
    ]},

    // ── WEATHER ─────────────────────────────────────────────────────────
    { group:'weather', name:'weather', title:'Weather - Month by Month', type:'object',
      fields:['january','february','march','april','may','june','july','august','september','october','november','december']
        .map(month=>({
          name:month, title:month.charAt(0).toUpperCase()+month.slice(1), type:'object',
          fields:[
            {name:'minTemp',  title:'Min Temp °C',    type:'number'},
            {name:'maxTemp',  title:'Max Temp °C',    type:'number'},
            {name:'condition',title:'Weather Condition', type:'string', description:'e.g. Pleasant, Hot, Heavy Rain, Cold & Misty'},
            {name:'rainfall', title:'Rainfall Level', type:'string', options:{list:['None','Low','Medium','Heavy','Very Heavy']}},
            {name:'tip',      title:'Travel Tip',     type:'string'},
          ],
        })),
    },

    // ── SAMPLE ITINERARY ────────────────────────────────────────────────
    { group:'itinerary', name:'sampleItinerary', title:'Sample Day-Wise Itinerary', type:'array',
      description:'Add 5-7 days. AI will customize based on user trip duration.',
      of:[{ type:'object', fields:[
        {name:'day',   title:'Day Number', type:'number'},
        {name:'title', title:'Day Title',  type:'string', description:'e.g. Arrival & Lake Day'},
        { name:'morning',   title:'🌅 Morning Activity',   type:'object', fields:[
          {name:'activity',title:'What to do',     type:'string'},
          {name:'place',   title:'Place Name',      type:'string'},
          {name:'duration',title:'How long',        type:'string'},
          {name:'cost',    title:'Cost ₹',          type:'number'},
          {name:'image',   title:'📷 Photo',        type:'image', options:{hotspot:true}},
        ]},
        { name:'afternoon', title:'☀️ Afternoon Activity', type:'object', fields:[
          {name:'activity',title:'What to do',     type:'string'},
          {name:'place',   title:'Place Name',      type:'string'},
          {name:'duration',title:'How long',        type:'string'},
          {name:'cost',    title:'Cost ₹',          type:'number'},
          {name:'image',   title:'📷 Photo',        type:'image', options:{hotspot:true}},
        ]},
        { name:'evening',   title:'🌆 Evening Activity',   type:'object', fields:[
          {name:'activity',title:'What to do',     type:'string'},
          {name:'place',   title:'Place Name',      type:'string'},
          {name:'duration',title:'How long',        type:'string'},
          {name:'cost',    title:'Cost ₹',          type:'number'},
          {name:'image',   title:'📷 Photo',        type:'image', options:{hotspot:true}},
        ]},
        { name:'meals', title:'🍽️ Suggested Meals', type:'object', fields:[
          {name:'breakfast',title:'Breakfast',type:'string', description:'e.g. Hotel Dasaprakash — Idli Vada ₹60'},
          {name:'lunch',    title:'Lunch',    type:'string'},
          {name:'dinner',   title:'Dinner',   type:'string'},
        ]},
        {name:'estimatedCost',title:'Total Day Cost ₹', type:'number'},
        {name:'tips',         title:'Tips for This Day', type:'array', of:[{type:'string'}]},
      ], preview:{select:{title:'title',subtitle:'day'},prepare:({title,subtitle})=>({title:`Day ${subtitle}: ${title}`})} }],
    },

    // ── PACKING LIST ────────────────────────────────────────────────────
    { group:'packing', name:'packingList', title:'Recommended Packing List', type:'object', fields:[
      {name:'essentials', title:'🎒 Essentials',  type:'array', of:[{type:'string'}]},
      {name:'clothing',   title:'👕 Clothing',    type:'array', of:[{type:'string'}]},
      {name:'documents',  title:'📄 Documents',   type:'array', of:[{type:'string'}]},
      {name:'electronics',title:'🔌 Electronics', type:'array', of:[{type:'string'}]},
      {name:'medicines',  title:'💊 Medicines',   type:'array', of:[{type:'string'}]},
    ]},

  ],
  preview: { select:{title:'name',subtitle:'state',media:'coverImage'} },
}