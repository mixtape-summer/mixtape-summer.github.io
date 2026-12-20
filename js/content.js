/* =====================================================================
   miXtape — SITE CONTENT
   Edit this file to update the website. No other file needs to change.
   Anything marked  TODO  is a placeholder waiting for real info.
   ===================================================================== */

window.MIXTAPE = {

  // ---- Booking / contact -------------------------------------------
  email: "mixtape.michiana@gmail.com", // TODO: e.g. "booking@yourdomain.com" — the email button hides until this is set
  socials: [
    // TODO: fill in and uncomment the ones you use
    { label: "Instagram", url: "https://www.instagram.com/mixtape.summer" },
    { label: "Facebook",  url: "https://www.facebook.com/mixtape.summer" },
    // { label: "TikTok",    url: "https://tiktok.com/@yourhandle" },
  ],

  // ---- Scrolling ticker under the hero -----------------------------
  ticker: [
    "★ NOW BOOKING 2027 ★",
    "Bars · Weddings · Block parties · Festivals · Private events",
    "80s ✦ 90s ✦ 2000s",
    "Be kind, rewind",
    "Press ▶ PLAY",
  ],

  // ---- About (shows up as a Notepad window) ------------------------
  about: [
    "miXtape is a five-piece party band built like the best tape you ever made: " +
    "the 80s on Side A, the 90s on Side B, and the 2000s squeezed onto the end.",
    "Big harmonies, loud guitars and a setlist made for singing along. " +
    "Backyards, pubs, festival stages, fireworks nights — if there's a dance floor (or a lawn that'll do), we'll fill it.",
    "No skips. No fast-forward. Just hits.",
  ],

  // ---- Band members ------------------------------------------------
  // TODO: names + instruments. Photos are best guesses — swap `photo` to any file in assets/img.
  // `pos` sets which part of the photo shows in the square crop (CSS object-position).
  lineup: [
    { name: "Seth", role: "Guitar and backup vocals", photo: "IMG_8380",  pos: "50% 25%", mood: "riffing" },
    { name: "Tammy", role: "Vocals",     photo: "IMG_8673",  pos: "45% 20%", mood: "belting it" },
    { name: "Matt", role: "Bass",            photo: "IMG_2966",  pos: "40% 25%", mood: "in the pocket" },
    { name: "Kim", role: "Vocals and violin",          photo: "IMG_9559",  pos: "78% 20%", mood: "bringing the heat" },
    { name: "Arnold", role: "Drums",           photo: "IMG_20261219_232940",  pos: "40% 70%", mood: "keeping time" },
  ],

  // ---- Setlist (the cassette J-card) -------------------------------
  // TODO: these are SAMPLE songs — replace with your real setlist.
  sides: [
    { label: "SIDE A", title: "Totally '80s", songs: [
      "Don't Stop Believin' — Journey",
      "Livin' on a Prayer — Bon Jovi",
      "Girls Just Want to Have Fun — Cyndi Lauper",
      "Hungry Like The Wolf — Duran Duran",
      "Come On Eileen — Dexys Midnight Runners",
    ]},
    { label: "SIDE B", title: "'90s Rewind", songs: [
      "Wannabe — Spice Girls",
      "Semi-Charmed Life — Third Eye Blind",
      "No Rain — Blind Melon",
      "You Oughta Know — Alanis Morissette",
      "Enter Sandman — Metallica",
    ]},
    { label: "BONUS", title: "Y2K Tracks", songs: [
      "Mr. Brightside — The Killers",
      "Good 4 U — Olivia Rodrigo",
      "Hey Ya! — OutKast",
      "Sk8er Boi — Avril Lavigne",
      "Fireball — Pitbull",
    ]},
  ],

  // ---- Shows -------------------------------------------------------
  // Add upcoming gigs here; past dates hide automatically.
  // Format: { date: "2027-06-12", venue: "Venue Name", city: "City, ST", link: "https://..." }
  shows: [
    { date: "2027-04-02", venue: "Colupa's", city: "Granger, IN", link: "https://..." }
  ],

  // ---- Video clips (assets/video/<file>.mp4 + .jpg poster) ---------
  clips: [
    { file: "PXL_20261129_013934082", label: "LIVE 11.29.26 · TAPE 1" },
    { file: "PXL_20261129_014223640", label: "LIVE 11.29.26 · TAPE 2" },
    { file: "PXL_20261129_030312173", label: "LIVE 11.29.26 · TAPE 3" },
    { file: "PXL_20261129_030340909", label: "LIVE 11.29.26 · TAPE 4" },
    { file: "PXL_20261129_040015539", label: "LIVE 11.29.26 · TAPE 5" },
    { file: "PXL_20261129_040329220", label: "LIVE 11.29.26 · TAPE 6" },
    { file: "PXL_20261129_040618262", label: "LIVE 11.29.26 · TAPE 7" },
    { file: "PXL_20261129_040631468", label: "LIVE 11.29.26 · TAPE 8" },
    { file: "PXL_20261129_040702273", label: "LIVE 11.29.26 · TAPE 9" },
    { file: "PXL_20261129_040724438", label: "LIVE 11.29.26 · TAPE 10" },
    { file: "PXL_20261129_041229712", label: "LIVE 11.29.26 · TAPE 11" },
    { file: "VID_20261218_162111", label: "LIVE · TAPE 12" },
  ],

  // ---- Photo gallery (assets/img/<file>.jpg and <file>_sm.jpg) -----
  // `date` is the orange digicam stamp; leave "" for none.
  photos: [
    { file: "IMG_9423",  date: "", alt: "Two singers on stage under fireworks" },
    { file: "IMG_8673",  date: "", alt: "Singer pointing to the sky mid-song" },
    { file: "PXL_20261129_030354242", date: "'26 11 29", alt: "Packed dance floor at a pub show" },
    { file: "IMG_9736",  date: "", alt: "Guitarist silhouetted against green fireworks" },
    { file: "IMG_20261218_162125", date: "", alt: "Drummer at his kit during a home practice, with a curly-haired dog" },
    { file: "IMG_20261218_162122", date: "", alt: "Guitarist playing in a sunny living room while a curly-haired dog says hello" },
    { file: "IMG_8380",  date: "", alt: "Guitarist playing on an outdoor stage" },
    { file: "IMG_20260829_223114", date: "'26 08 29", alt: "Fireworks bursting over the stage" },
    { file: "IMG_9559",  date: "", alt: "Two singers at the mics under blue light" },
    { file: "PXL_20261129_040722030", date: "'26 11 29", alt: "Crowd with hands up in front of the band" },
    { file: "IMG_8806",  date: "", alt: "Bassist on stage with a young fan" },
    { file: "IMG_9674",  date: "", alt: "Singer facing a gold firework" },
    { file: "IMG_8168",  date: "", alt: "The full band on an outdoor stage" },
    { file: "IMG_9700",  date: "", alt: "Guitarist in red light with fireworks" },
    { file: "PXL_20261129_040342324", date: "'26 11 29", alt: "Band playing to a crowd at the pub" },
    { file: "IMG_9600",  date: "", alt: "Guitarist singing under blue stage light" },
    { file: "IMG_2966",  date: "", alt: "Guitarist at a barn show" },
    { file: "IMG_9394",  date: "", alt: "View from behind the drum kit with fireworks" },
    { file: "PXL_20261129_041213682", date: "'26 11 29", alt: "Dance floor under a disco ball" },
    { file: "IMG_8654",  date: "", alt: "Guitarist soloing outdoors" },
    { file: "IMG_9660",  date: "", alt: "Fireworks over a guitarist in blue light" },
    { file: "20260630_204524", date: "'26 06 30", alt: "Polaroids, a cassette and a guitar pick on a table" },
    { file: "PXL_20261129_030306511", date: "'26 11 29", alt: "Wide shot of the pub show" },
    { file: "IMG_20260718_193845", date: "'26 07 18", alt: "Singer dancing with the crowd" },
    { file: "PXL_20261129_040343780", date: "'26 11 29", alt: "Band and crowd under blue lights" },
    { file: "PXL_20261129_041227794", date: "'26 11 29", alt: "Crowd dancing near the stage" },
    { file: "PXL_20261129_030357482", date: "'26 11 29", alt: "Dancers on the floor at the pub" },
    { file: "IMG_20261219_232931", date: "'26 12 19", alt: "" },
    { file: "IMG_20261219_232936", date: "'26 12 19", alt: "" },
    { file: "IMG_20261219_232940", date: "'26 12 19", alt: "" },
    { file: "IMG_20261219_232946", date: "'26 12 19", alt: "" },
    { file: "IMG_20261219_232949", date: "'26 12 19", alt: "" },
  ],
};
