// Edit the words, dates, links, and image positions here.
window.WEDDING = {
  partnerOne: "Renz",
  partnerTwo: "Rizzle",
  monogram: "R & R",
  dateLabel: "January 30, 2027",
  location: "Zamboanga City, Philippines",

  // Include the time-zone offset so the countdown works for guests everywhere.
  ceremonyStarts: "2027-01-30T14:00:00+08:00",
  eventTimeLabel: "Saturday, January 30, 2027",

  venues: [
    {
      label: "Ceremony",
      time: "2:00 PM",
      name: "Our Lady of the Holy Rosary Chapel",
      address: "Edwin Andrews Air Base, Sta. Maria, Zamboanga City",
      mapUrl: "https://www.google.com/maps/place/Our+Lady+of+the+Most+Holy+Rosary+Parish+Chapel/@6.9239518,122.0711007,543m/data=!3m1!1e3!4m6!3m5!1s0x325041004190a38f:0x93f00c6a58c8ccbc!8m2!3d6.9235053!4d122.0703635!16s%2Fg%2F11y4qvdmxv?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      photo: "ceremony",
    },
    {
      label: "Reception",
      time: "6:00 PM",
      name: "New Glass House, Astoria Regency",
      address: "Pasonanca, Zamboanga City",
      mapUrl: "https://maps.app.goo.gl/4bsuVjuEbcFdGPHu6",
      photo: "reception",
    },
  ],

  timeline: [
    { time: "2:00 PM", label: "Wedding ceremony" },
    { time: "6:00 PM", label: "Reception" },
  ],

  entourage: [
    { role: "Parents of the Groom", names: ["Mr. Rogelio Cardenas", "Mrs. Ma. Theresa Cardenas"] },
    { role: "Parents of the Bride", names: ["Mr. Emmanuel Reyes", "Mrs. Isabel Reyes"] },
    { role: "Principal Sponsors", wide: true, entries: [
      { names: ["Atty. Luis Climaco", "Mrs. Bernadette Climaco"] },
      { names: ["Mr. Rodolfo Paragas", "Mrs. Mercy Paragas"] },
      { names: ["Mr. Pilardo Sebastian Reyes", "Mrs. Georgina Daisy Saavedra Reyes"] },
    ] },
    { role: "Secondary Sponsors", wide: true, entries: [
      { label: "To Light Our Path", names: ["Mr. Francis Ching", "Mrs. Angelee Ching"] },
      { label: "To Bind Us Together", names: ["Atty. Jan Ceasar Climaco", "Atty. Mia Marielle Climaco"] },
      { label: "To Clothe Us as One", names: ["Mr. Richard Hart Paragas", "Mrs. Christine Paragas"] },
    ] },
    { role: "Best Man", names: ["Mr. Mubrick Ibrahim"] },
    { role: "Maid of Honor", names: ["Ms. Alicel Aragones"] },
    { role: "Groomsmen", names: ["Mr. Jasser Dawabi", "Mr. Junrey Gemarino", "Mr. Jorace Martini Dayrit", "Mr. Al-Zharidz Indanan", "Mr. Mark Peter Uy"] },
    { role: "Bridesmaids", names: ["Ms. Lyka Calago", "Ms. Myles Joy Singson", "Ms. Nathalie Kriscel Millevo", "Ms. Nikka Leana Millamena", "Ms. Jesamae Cristobal"] },
    { role: "Bearers", entries: [
      { label: "Ring Bearer", names: ["Ethan Caesar Ching"] },
      { label: "Coin Bearer", names: ["Richard Hart P. Paragas Jr."] },
      { label: "Bible Bearer", names: ["Ethan Caesar Ching"] },
    ] },
    { role: "Flower Girls", names: ["Franz Angelic Ching", "Dlelaman Hae Paragas", "Celestine Grace Basa"] },
  ],

  attire: [
    { title: "Guests - Attire Guide", description: "Kindly follow our suggested attire and color palette below to match our wedding theme. Strictly no casual clothes, shoes, or white-colored attire." },
  ],
  // These swatches use the palette in theme.css. A hex value can override a swatch.
  swatches: [
    { name: "Lilac", color: "var(--lilac)" },
    { name: "Soft Lavender", color: "var(--lavender)" },
    { name: "Baby Blue", color: "var(--baby-blue)" },
    { name: "Powder Blue", color: "var(--powder-blue)" },
    { name: "Blush", color: "var(--blush)" },
    { name: "Yellow", color: "var(--yellow)" },
  ],

  notes: [
    { title: "Gift Guide", giftOptions: true, description: "With all that we have, we’ve been blessed. Your presence is our greatest gift. Should you wish to contribute further, a gift of cash towards our future together would be deeply appreciated." },
    { title: "Arrival and Parking", description: "Please arrive a little early so we can begin the ceremony together. Parking at the venue may be limited on our wedding day, but additional parking is available near Bahay Bulilit Day Care Center. You may drop off your companions at the venue before heading to the nearby parking area." },
  ],

  rsvpDeadline: "Kindly reply by January 10, 2027.",
  rsvpCardDeadline: "By January 10, 2027",
  rsvpUrl: "https://script.google.com/macros/s/AKfycbz2OR8Eey2Uz3ve57K4H-A0DV9DaAl5g2fGiqsZ2kiBK22QG4o5hZD9MQ0sDF5KEJPL/exec",

  // Upload replacements to assets/photos/ using these names, or change file below.
  // Adjust position to move the crop, e.g. "50% 25%" shows more of the top.
  photos: {
    main: { file: "invitation-portrait.webp", alt: "Renz and Rizzle holding hands in front of a stone wall", position: "50% 90%" },
    snapshot: { file: "invitation-bouquet-closeup.webp", alt: "Rizzle holding her white bouquet beside Renz", position: "35% 50%" },
    secondSnapshot: { file: "invitation-bench.webp", alt: "Renz and Rizzle sitting together on a park bench", position: "50% 50%" },
    keepsake: { file: "keepsake-hands.webp", alt: "Renz and Rizzle holding hands, with the engagement ring visible", position: "50% 60%" },
    event: { file: "wedding-details.webp", alt: "Renz and Rizzle outdoors with a white bouquet", position: "50% 50%" },
    bannerLeft: { file: "details-embrace.webp", alt: "Rizzle and Renz looking at each other", position: "50% 11%" },
    banner: { file: "details-dip.webp", alt: "Renz dipping Rizzle as she holds a white bouquet", position: "50% 94%" },
    bannerRight: { file: "details-veil.webp", alt: "Renz looking at Rizzle over her white veil", position: "50% 50%" },
    ceremony: { file: "ceremony.jpg", alt: "Sample ceremony setting", position: "50% 50%" },
    reception: { file: "reception.jpg", alt: "Sample reception setting", position: "50% 60%" },
    timeline: { file: "wedding-timeline.webp", alt: "Renz and Rizzle walking hand in hand", position: "39% 50%" },
  },
};

