/*
 * Team slider data. This is the only file to edit when a person joins,
 * leaves or changes team.
 *
 * HOW TO EDIT
 * - Each person is ONE line: position, name, photo.
 * - To add a person, copy any line and change the text.
 * - To remove a person, delete their line.
 * - PHOTOS: "photo" holds the file name of the picture in the photos folder
 *   (see PHOTO_FOLDER below), for example "adarsh.pandey@perfactgroup.in.jpg".
 *   If that file is missing, the slider also tries names worked out from the
 *   person's name, then shows initials.
 * - "photo" can also be a Google Drive link or file ID, a OneDrive or
 *   SharePoint link, a direct image link, or a path such as "/assets/photos/amit.jpg".
 *   Leave it "" to show initials instead. Drive links must be shared as
 *   "Anyone with the link" (view only).
 * - Name "NA" shows as "Not assigned".
 * - Optional extra lines for the pop-up, added inside a person's { }:
 *       resps:      ["Core duty 1", "Core duty 2"],
 *       adminResps: ["Admin duty 1"],
 *       mngResps:   ["Management duty 1"],
 */

// Seconds before the next team appears.
export const SLIDE_SECONDS = 8;

// Photos folder. Put each picture here. A "photo" value that is just a file
// name (adarsh.pandey@perfactgroup.in.jpg) is looked up in this folder. Use lower case.
// The folder is under /assets/ on purpose: a missing file there gives a clean
// 404 and the next address is tried, instead of the site returning its home page.
export const PHOTO_FOLDER = "/assets/photos/";

// Extensions tried for each name. Every extra one is one more failed request
// when a photo is missing, so keep only the ones you actually use.
export const PHOTO_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

// Label shown at the bottom right of the slider.
export const CLASSIFICATION = "INTERNAL";

// Positions shown in the big circle row, just below the Business Head.
// Everyone else (FE3, BE1, BE2, TA and so on) appears in the smaller grid.
export const LEADER_POSITIONS = ["TEAM LEADER", "HEAD", "TEAM HEAD", "FE1", "FE2"];

// Order in which people are listed. Positions not listed here come last.
export const POSITION_ORDER = [
  "BD HEAD", "TEAM LEADER", "HEAD", "TEAM HEAD",
  "FE1", "FE2", "FE3", "BE1", "BE2", "BE3", "TA",
];

export const TEAMS = [
  {
    name: "Arctic Team",
    members: [
      { position: "Team Leader", name: "NA",             photo: "" },
      { position: "",            name: "Twinkle Shukla", photo: "twinkle.shukla@perfactgroup.in.jpg" },
      { position: "",            name: "Jayendra Kumar", photo: "jayendra.kumar@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Creek Team",
    members: [
      { position: "Team Leader", name: "NA",                photo: "" },
      { position: "",            name: "Babita Kumari",     photo: "babita.kumari@perfactgroup.in.jpg" },
      { position: "",            name: "Bramharishi Yadav", photo: "bramharishi.yadav@perfactgroup.in.jpg" },
      { position: "",            name: "Pradeep Jha",       photo: "pradeep.jha@perfactgroup.in.jpg" },
      { position: "",            name: "Suman Tiwari",      photo: "suman.tiwari@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Driver Team",
    members: [
      { position: "Team Leader", name: "RK Pandey",         photo: "rk.pandey@perfactgroup.in.jpg" },
      { position: "",            name: "Anil Pandey",       photo: "anil.pandey@perfactgroup.in.jpg" },
      { position: "",            name: "Harikesh Singh",    photo: "harikesh.singh@perfactgroup.in.jpg" },
      { position: "",            name: "Virender Kumar",    photo: "virender.kumar@perfactgroup.in.jpg" },
      { position: "",            name: "Pradeep Pandey",    photo: "pradeep.pandey@perfactgroup.in.jpg" },
      { position: "",            name: "Shankar Singh",     photo: "shankar.singh@perfactgroup.in.jpg" },
      { position: "",            name: "Awdhesh Chaudhary", photo: "awdhesh.chaudhary@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Fountain Team",
    members: [
      { position: "BD Head",     name: "Rachna Dogra",      photo: "rachna.dogra@perfactgroup.in.jpg" },
      { position: "Team Leader", name: "Amit Yadav",        photo: "amit.yadav@perfactgroup.in.jpg" },
      { position: "",            name: "Dharmander Yadav",  photo: "dharmander.yadav@perfactgroup.in.jpg" },
      { position: "",            name: "Sonu Singh",        photo: "sonu.singh@perfactgroup.in.jpg" },
      { position: "",            name: "Tarun Yadav",       photo: "tarun.yadav@perfactgroup.in.jpg" },
      { position: "",            name: "Meenakshi Yadav",   photo: "meenakshi.yadav@perfactgroup.in.jpg" },
      { position: "",            name: "Shalini Pal",       photo: "shalini.pal@perfactgroup.in.jpg" },
      { position: "",            name: "Shivam Mishra",     photo: "shivam.mishra@perfactgroup.in.jpg" },
      { position: "",            name: "Abhimanyu",         photo: "abhimanyu@perfactgroup.in.jpg" },
      { position: "",            name: "Shivam Singh",      photo: "shivam.singh@perfactgroup.in.jpg" },
      { position: "",            name: "Ashok Kumar Singh", photo: "ashok.kumar.singh@perfactgroup.in.jpg" },
      { position: "",            name: "Ritik",             photo: "ritik@perfactgroup.in.jpg" },
      { position: "",            name: "Debosmita Modak",   photo: "debosmita.modak@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Glacier Team",
    members: [
      { position: "BD Head",     name: "Sandeep Arora",  photo: "sandeep.arora@perfactgroup.in.jpg" },
      { position: "Team Leader", name: "NA",             photo: "" },
      { position: "",            name: "Jasvinder Kaur", photo: "jasvinder.kaur@perfactgroup.in.jpg" },
      { position: "",            name: "Pooja",          photo: "pooja@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Hospitality Team",
    members: [
      { position: "Team Leader", name: "Babita Kumari", photo: "babita.kumari@perfactgroup.in.jpg" },
      { position: "",            name: "Meera Devi",    photo: "meera.devi@perfactgroup.in.jpg" },
      { position: "",            name: "Simple Devi",   photo: "simple.devi@perfactgroup.in.jpg" },
      { position: "",            name: "Kanchan Verma", photo: "kanchan.verma@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Ocean Team",
    members: [
      { position: "FE1", name: "Shweta Rajput", photo: "shweta.rajput@perfactgroup.in.jpg" },
      { position: "FE2", name: "Sadaf",         photo: "sadaf@perfactgroup.in.jpg" },
      { position: "FE3", name: "Nikita Bhagat", photo: "nikita.bhagat@perfactgroup.in.jpg" },
      { position: "BE1", name: "Navneet Kaur",  photo: "navneet.kaur@perfactgroup.in.jpg" },
      { position: "BE2", name: "Komal Rana",    photo: "komal.rana@perfactgroup.in.jpg" },
      { position: "TA",  name: "Ritu Paswan",   photo: "ritu.paswan@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Pond Team",
    members: [
      { position: "FE1", name: "Disha Patel",     photo: "disha.patel@perfactgroup.in.jpg" },
      { position: "FE2", name: "NA",              photo: "" },
      { position: "FE3", name: "Vimmi Sagar",     photo: "vimmi.sagar@perfactgroup.in.jpg" },
      { position: "BE1", name: "Rahul Thakur",    photo: "rahul.thakur@perfactgroup.in.jpg" },
      { position: "BE2", name: "Keta Patel",      photo: "keta.patel@perfactgroup.in.jpg" },
      { position: "BE3", name: "Ghanshyam",       photo: "ghanshyam@perfactgroup.in.jpg" },
      { position: "TA",  name: "Shalini Soni",    photo: "shalini.soni@perfactgroup.in.jpg" },
      { position: "FE2", name: "Dr. Mitu Mewada", photo: "mitu.mewada@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Pool Team",
    members: [
      { position: "FE1", name: "Sreeja Sreekanth", photo: "sreeja.sreekanth@perfactgroup.in.jpg" },
      { position: "FE2", name: "Richa Aggarwal",   photo: "richa.aggarwal@perfactgroup.in.jpg" },
      { position: "FE3", name: "Sakshi Tripathi",  photo: "sakshi.tripathi@perfactgroup.in.jpg" },
      { position: "BE1", name: "Tanya Thakur",     photo: "tanya.thakur@perfactgroup.in.jpg" },
      { position: "BE2", name: "Kajal Panchal",    photo: "kajal.panchal@perfactgroup.in.jpg" },
      { position: "TA",  name: "Pramod Kumar",     photo: "pramod.kumar@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Reservoir Team",
    members: [
      { position: "BD Head", name: "Dr Anil Kumar",  photo: "anil.kumar@perfactgroup.in.jpg" },
      { position: "FE1",     name: "Deepika Arora",  photo: "deepika.arora@perfactgroup.in.jpg" },
      { position: "FE2",     name: "Shailly Luthra", photo: "shailly.luthra@perfactgroup.in.jpg" },
      { position: "FE3",     name: "Sakshi Dahiya",  photo: "sakshi.dahiya@perfactgroup.in.jpg" },
      { position: "BE2",     name: "Lalit Rawat",    photo: "lalit.rawat@perfactgroup.in.jpg" },
      { position: "BE3",     name: "Urvashi",        photo: "urvashi@perfactgroup.in.jpg" },
      { position: "TA",      name: "Bharat Kumar",   photo: "bharat.kumar@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "River Team",
    members: [
      { position: "Team Leader", name: "Divya Kathuria", photo: "divya.kathuria@perfactgroup.in.jpg" },
      { position: "",            name: "Saumya Joshi",   photo: "saumya.joshi@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Spring Team",
    members: [
      { position: "Team Leader", name: "Rachna Dogra",      photo: "rachna.dogra@perfactgroup.in.jpg" },
      { position: "",            name: "Dipak Anand",       photo: "dipak.anand@perfactgroup.in.jpg" },
      { position: "",            name: "Rajneesh Maurya",   photo: "rajneesh.maurya@perfactgroup.in.jpg" },
      { position: "",            name: "manoj Pant",        photo: "manoj.pant@perfactgroup.in.jpg" },
      { position: "",            name: "Meerambika",        photo: "meerambika@perfactgroup.in.jpg" },
      { position: "",            name: "Deepak Kumar",      photo: "deepak.kumar@perfactgroup.in.jpg" },
      { position: "",            name: "Radha Mishra",      photo: "radha.mishra@perfactgroup.in.jpg" },
      { position: "",            name: "Rajesh Kumar",      photo: "rajesh.kumar@perfactgroup.in.jpg" },
      { position: "",            name: "Hari Om Kanaujiya", photo: "hari.om.kanaujiya@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Tributary Team",
    members: [
      { position: "BD Head", name: "Santosh Pant",  photo: "santosh.pant@perfactgroup.in.jpg" },
      { position: "FE1",     name: "Megha Solanki", photo: "megha.solanki@perfactgroup.in.jpg" },
      { position: "FE2",     name: "NA",            photo: "" },
      { position: "FE3",     name: "Charmi Shah",   photo: "charmi.shah@perfactgroup.in.jpg" },
      { position: "BE1",     name: "Prema Bisht",   photo: "prema.bisht@perfactgroup.in.jpg" },
      { position: "TA",      name: "Shagun Verma",  photo: "shagun.verma@perfactgroup.in.jpg" },
    ],
  },
  {
    name: "Upstream Team",
    members: [
      { position: "Team Leader", name: "Pranav Mathur", photo: "pranav.mathur@perfactgroup.in.jpg" },
      { position: "",            name: "Adarsh Pandey", photo: "adarsh.pandey@perfactgroup.in.jpg" },
      { position: "",            name: "Aarif Zaidi",   photo: "aarif.zaidi@perfactgroup.in.jpg" },
    ],
  },
];