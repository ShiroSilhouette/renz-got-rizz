// Edit the words, dates, links, and image positions here.
window.WEDDING = {
  partnerOne: "Renz",
  partnerTwo: "Rizzle",
  monogram: "R & R",
  dateLabel: "January 30, 2027",
  location: "Zamboanga City, Philippines",

  // Include the time-zone offset so the countdown works for guests everywhere.
  ceremonyStarts: "2027-01-30T14:00:00+08:00",
  eventTimeLabel: "Saturday, January 30, 2027 · 2:00 PM",

  venues: [
    {
      label: "Ceremony",
      name: "Our Lady of the Holy Rosary Chapel",
      address: "Edwin Andrews Air Base, Sta. Maria, Zamboanga City",
      mapUrl: "https://www.google.com/maps/place/Our+Lady+of+the+Most+Holy+Rosary+Parish+Chapel/@6.9239518,122.0711007,543m/data=!3m1!1e3!4m6!3m5!1s0x325041004190a38f:0x93f00c6a58c8ccbc!8m2!3d6.9235053!4d122.0703635!16s%2Fg%2F11y4qvdmxv?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
      photo: "ceremony",
    },
    {
      label: "Reception",
      name: "New Glass House, Astoria Regency",
      address: "Pasonanca, Zamboanga City",
      mapUrl: "https://maps.app.goo.gl/4bsuVjuEbcFdGPHu6",
      photo: "reception",
    },
  ],

  timeline: [
    { time: "2:00 PM", label: "Wedding ceremony" },
    { time: "4:30 PM", label: "Cocktails & photos" },
    { time: "6:00 PM", label: "Dinner & program" },
    { time: "8:00 PM", label: "Dancing" },
    { time: "9:00 PM", label: "Send-off" }, // Placeholder: edit the time and label.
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
    { role: "Bridesmaids", names: ["Ms. Lyka Calago", "Ms. Myles Singson", "Ms. Nathalie Kriscel Millevo", "Ms. Nikka Leana Millamena", "Ms. Jesamae Cristobal"] },
    { role: "Bearers", entries: [
      { label: "Ring Bearer", names: ["Ethan Caesar Ching"] },
      { label: "Coin Bearer", names: ["Richard Hart P. Paragas Jr."] },
      { label: "Bible Bearer", names: ["Ethan Caesar Ching"] },
    ] },
    { role: "Flower Girls", names: ["Franz Angelic Ching", "Dlelaman Hae Paragas", "Celestine Grace Basa"] },
  ],

  attire: [
    { title: "Guests & family", description: "Formal attire. Suits, long dresses, and dressy separates are welcome." },
    { title: "Principal sponsors", description: "Formal attire in a color from the wedding palette." },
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
  attireNote: "Our final attire guide will be shared with the invitation.",

  notes: [
    { title: "Gift guide", description: "Celebrating with you is the best gift we could ask for." },
    { title: "Unplugged ceremony", description: "Please put your phones away during the ceremony and enjoy the moment with us." },
    { title: "Plus-ones", description: "Please refer to the names on your invitation when replying." },
    { title: "Arrival", description: "Please arrive a little early so we can start the ceremony together." },
  ],

  rsvpDeadline: "Kindly reply by January 10, 2027.",
  rsvpCardDeadline: "By January 10, 2027",
  // Paste the published Google Forms responder link here when it’s ready.
  rsvpUrl: "https://forms.gle/RPNsjZT8pfL4acZ16",

  // Upload replacements to assets/photos/ using these names, or change file below.
  // Adjust position to move the crop, e.g. "50% 25%" shows more of the top.
  photos: {
    main: { file: "main-couple-photo.jpg", alt: "A couple celebrating their wedding", position: "50% 42%" },
    snapshot: { file: "invitation-snapshot.jpg", alt: "A quiet moment together", position: "50% 47%" },
    secondSnapshot: { file: "second-invitation-snapshot.jpg", alt: "A couple walking together outdoors", position: "50% 70%" },
    keepsake: { file: "invitation-keepsake.jpg", alt: "Wedding rings arranged among pale roses", position: "48% 47%" },
    event: { file: "wedding-details.jpg", alt: "The couple together outdoors", position: "50% 50%" },
    banner: { file: "details-banner.jpg", alt: "A moment from the wedding day", position: "50% 100%" },
    ceremony: { file: "ceremony.jpg", alt: "Sample ceremony setting", position: "50% 50%" },
    reception: { file: "reception.jpg", alt: "Sample reception setting", position: "50% 60%" },
    timeline: { file: "wedding-timeline.jpg", alt: "A couple sharing a moment", position: "50% 47%" },
  },
};
