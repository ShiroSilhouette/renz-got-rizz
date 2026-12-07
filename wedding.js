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
      name: "Glass House, Astoria Regency",
      address: "Pasonanca, Zamboanga City",
      mapUrl: "https://www.google.com/maps/place/Astoria+Regency/@6.9504311,122.0729173,271m/data=!3m1!1e3!4m17!1m7!3m6!1s0x325041004e7c266b:0x361323b6360d3e2!2sGlass+House+-+Astoria+Regency!8m2!3d6.9505038!4d122.0736257!16s%2Fg%2F11lymy9zvf!3m8!1s0x3250417a8a42b905:0x23aeaccb53ebefe4!5m2!4m1!1i2!8m2!3d6.9498151!4d122.0735726!16s%2Fg%2F1tf_dyq3?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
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
    { role: "Parents of the couple", names: ["Parents’ names to come"] },
    { role: "Principal sponsors", names: ["Sponsors’ names to come"] },
    { role: "Secondary sponsors", names: ["Names to come"] },
    { role: "Best Man", names: ["Name to come"] },
    { role: "Maid of Honor", names: ["Name to come"] },
    { role: "Groomsmen", names: ["Names to come"] },
    { role: "Bridesmaids", names: ["Names to come"] },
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

  rsvpDeadline: "Kindly reply by January 15, 2027.",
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
