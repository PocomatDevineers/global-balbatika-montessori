export const siteData = {
  name: "Global Balbatika Montessori",
  description:
    "A joyful Montessori learning environment where children explore, discover, create and grow.",
  address: "Ranipauwa Rd, Pokhara, Gandaki Province Nepal",
  phone: "9816615085",
  email: "globalbalbatika@gmail.com",
};

export const learningFeatures = [
  {
    number: "01",
    title: "Learn Through Play",
    description:
      "Children develop essential skills through playful activities, games and meaningful experiences.",
    icon: "blocks",
    color: "bg-orange-100",
  },
  {
    number: "02",
    title: "Creative Discovery",
    description:
      "Art, music, storytelling and imagination help children express their unique ideas.",
    icon: "palette",
    color: "bg-purple-100",
  },
  {
    number: "03",
    title: "Little Adventures",
    description:
      "Exploring nature and the world around us builds curiosity and confidence.",
    icon: "compass",
    color: "bg-green-100",
  },
  {
    number: "04",
    title: "Growing Together",
    description:
      "Friendship, kindness and teamwork help children develop important social skills.",
    icon: "heart",
    color: "bg-yellow-100",
  },
];

export const teachers = [
  {
    id: 1,
    name: "Teacher Name",
    role: "Montessori Teacher",
    description:
      "Dedicated to creating a warm, encouraging and engaging learning environment.",
    image: "/images/teachers/teacher-1.jpg",
  },
  {
    id: 2,
    name: "Teacher Name",
    role: "Early Childhood Educator",
    description:
      "Encourages children to explore, express themselves and learn independently.",
    image: "/images/teachers/teacher-2.jpg",
  },
  {
    id: 3,
    name: "Teacher Name",
    role: "Creative Learning Teacher",
    description:
      "Makes learning exciting through creative activities, art and storytelling.",
    image: "/images/teachers/teacher-3.jpg",
  },
];



export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/gallery/gallery-1.jpg",
    alt: "Students participating in school activities",
    width: 1600,
    height: 1067,
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    alt: "Children learning together",
    width: 1600,
    height: 1067,
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    alt: "Montessori classroom activities",
    width: 1600,
    height: 1067,
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    alt: "School celebration",
    width: 1600,
    height: 1067,
  },
 
  

  // Add your remaining existing gallery images here.
];


export const notices = [
  {
    id: 1,
    title: "Admission Information",
    category: "Admissions",
    date: "2027-01-01",
    description:
      "Contact the school office for verified information about admission availability and requirements.",
  },
  {
    id: 2,
    title: "Parent Communication",
    category: "Announcement",
    date: "2027-01-05",
    description:
      "Please contact the school office for information about upcoming parent communication activities.",
  },
  {
    id: 3,
    title: "School Activities",
    category: "Activities",
    date: "2027-01-10",
    description:
      "Details of upcoming activities will be shared through the official school notice board.",
  },
];