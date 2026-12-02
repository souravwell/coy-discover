const profiles = [
  {
    name: "Aarav",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=12",
    bio: "Coffee lover, weekend explorer, and tech enthusiast.",
    city: "Delhi",
    interests: ["Travel", "Technology", "Music"],
    liked_user: 1
  },
  {
    name: "Ananya",
    age: 23,
    photo: "https://i.pravatar.cc/400?img=47",
    bio: "Book lover who enjoys sunsets and meaningful conversations.",
    city: "Mumbai",
    interests: ["Books", "Photography", "Travel"],
    liked_user: 0
  },
  {
    name: "Rohan",
    age: 25,
    photo: "https://i.pravatar.cc/400?img=13",
    bio: "Fitness enthusiast and amateur photographer.",
    city: "Bangalore",
    interests: ["Fitness", "Photography", "Food"],
    liked_user: 1
  },
  {
    name: "Priya",
    age: 22,
    photo: "https://i.pravatar.cc/400?img=48",
    bio: "Dancing through life, one playlist at a time.",
    city: "Kolkata",
    interests: ["Dance", "Music", "Movies"],
    liked_user: 0
  },
  {
    name: "Kabir",
    age: 26,
    photo: "https://i.pravatar.cc/400?img=14",
    bio: "Startup enthusiast who loves exploring new places.",
    city: "Pune",
    interests: ["Startups", "Travel", "Cricket"],
    liked_user: 0
  },
  {
    name: "Meera",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=49",
    bio: "Artist, dreamer, and nature lover.",
    city: "Jaipur",
    interests: ["Art", "Nature", "Reading"],
    liked_user: 1
  },
  {
    name: "Aditya",
    age: 23,
    photo: "https://i.pravatar.cc/400?img=15",
    bio: "Football fan and full-time foodie.",
    city: "Hyderabad",
    interests: ["Football", "Food", "Gaming"],
    liked_user: 0
  },
  {
    name: "Isha",
    age: 25,
    photo: "https://i.pravatar.cc/400?img=50",
    bio: "Love long drives and discovering hidden cafes.",
    city: "Chennai",
    interests: ["Road Trips", "Cafe", "Music"],
    liked_user: 0
  },
  {
    name: "Vihaan",
    age: 27,
    photo: "https://i.pravatar.cc/400?img=16",
    bio: "Software developer by day, musician by night.",
    city: "Noida",
    interests: ["Coding", "Guitar", "Movies"],
    liked_user: 1
  },
  {
    name: "Sara",
    age: 22,
    photo: "https://i.pravatar.cc/400?img=51",
    bio: "Always up for an adventure and good conversations.",
    city: "Goa",
    interests: ["Beach", "Travel", "Yoga"],
    liked_user: 0
  },
  {
    name: "Arjun",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=17",
    bio: "Cricket lover with a passion for cooking.",
    city: "Ahmedabad",
    interests: ["Cricket", "Cooking", "Fitness"],
    liked_user: 0
  },
  {
    name: "Diya",
    age: 23,
    photo: "https://i.pravatar.cc/400?img=52",
    bio: "Design student who finds beauty in little things.",
    city: "Lucknow",
    interests: ["Design", "Art", "Fashion"],
    liked_user: 1
  },
  {
    name: "Reyansh",
    age: 26,
    photo: "https://i.pravatar.cc/400?img=18",
    bio: "Adventure seeker and mountain lover.",
    city: "Dehradun",
    interests: ["Hiking", "Travel", "Camping"],
    liked_user: 0
  },
  {
    name: "Aditi",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=53",
    bio: "Marketing professional who loves dancing.",
    city: "Gurgaon",
    interests: ["Marketing", "Dance", "Food"],
    liked_user: 0
  },
  {
    name: "Dev",
    age: 25,
    photo: "https://i.pravatar.cc/400?img=19",
    bio: "Gamer, movie buff, and dog person.",
    city: "Indore",
    interests: ["Gaming", "Movies", "Pets"],
    liked_user: 1
  },
  {
    name: "Kiara",
    age: 22,
    photo: "https://i.pravatar.cc/400?img=54",
    bio: "Loves poetry, music, and spontaneous trips.",
    city: "Bhopal",
    interests: ["Poetry", "Music", "Travel"],
    liked_user: 0
  },
  {
    name: "Ishaan",
    age: 27,
    photo: "https://i.pravatar.cc/400?img=20",
    bio: "Entrepreneur with a love for good coffee.",
    city: "Mumbai",
    interests: ["Business", "Coffee", "Reading"],
    liked_user: 0
  },
  {
    name: "Riya",
    age: 23,
    photo: "https://i.pravatar.cc/400?img=55",
    bio: "Food explorer and aspiring photographer.",
    city: "Delhi",
    interests: ["Food", "Photography", "Travel"],
    liked_user: 1
  },
  {
    name: "Karan",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=21",
    bio: "Sports lover who enjoys weekend road trips.",
    city: "Chandigarh",
    interests: ["Sports", "Cars", "Travel"],
    liked_user: 0
  },
  {
    name: "Tanya",
    age: 26,
    photo: "https://i.pravatar.cc/400?img=56",
    bio: "Creative soul who loves painting and music.",
    city: "Surat",
    interests: ["Painting", "Music", "Fashion"],
    liked_user: 0
  },
  {
    name: "Nikhil",
    age: 25,
    photo: "https://i.pravatar.cc/400?img=22",
    bio: "Data enthusiast and lifelong learner.",
    city: "Bangalore",
    interests: ["Technology", "Books", "Fitness"],
    liked_user: 1
  },
  {
    name: "Pooja",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=57",
    bio: "Nature lover who enjoys quiet weekend getaways.",
    city: "Ranchi",
    interests: ["Nature", "Travel", "Cooking"],
    liked_user: 0
  },
  {
    name: "Siddharth",
    age: 26,
    photo: "https://i.pravatar.cc/400?img=23",
    bio: "Music producer and night sky enthusiast.",
    city: "Kochi",
    interests: ["Music", "Astronomy", "Technology"],
    liked_user: 0
  },
  {
    name: "Naina",
    age: 22,
    photo: "https://i.pravatar.cc/400?img=58",
    bio: "Student who loves books and exploring cafes.",
    city: "Patna",
    interests: ["Books", "Cafe", "Movies"],
    liked_user: 1
  },
  {
    name: "Manav",
    age: 25,
    photo: "https://i.pravatar.cc/400?img=24",
    bio: "Cyclist, traveler, and weekend chef.",
    city: "Mysore",
    interests: ["Cycling", "Cooking", "Travel"],
    liked_user: 0
  },
  {
    name: "Kavya",
    age: 23,
    photo: "https://i.pravatar.cc/400?img=59",
    bio: "Fashion enthusiast with a love for photography.",
    city: "Nagpur",
    interests: ["Fashion", "Photography", "Art"],
    liked_user: 0
  },
  {
    name: "Rahul",
    age: 27,
    photo: "https://i.pravatar.cc/400?img=25",
    bio: "Football player and aspiring entrepreneur.",
    city: "Jamshedpur",
    interests: ["Football", "Business", "Fitness"],
    liked_user: 1
  },
  {
    name: "Simran",
    age: 24,
    photo: "https://i.pravatar.cc/400?img=60",
    bio: "Loves animals, nature, and meaningful friendships.",
    city: "Shimla",
    interests: ["Animals", "Nature", "Hiking"],
    liked_user: 0
  },
  {
    name: "Yash",
    age: 26,
    photo: "https://i.pravatar.cc/400?img=26",
    bio: "Movie enthusiast and passionate traveler.",
    city: "Varanasi",
    interests: ["Movies", "Travel", "Gaming"],
    liked_user: 0
  },
  {
    name: "Myra",
    age: 23,
    photo: "https://i.pravatar.cc/400?img=61",
    bio: "Loves trying new recipes and discovering new music.",
    city: "Dhanbad",
    interests: ["Cooking", "Music", "Reading"],
    liked_user: 1
  }
];

module.exports = profiles;