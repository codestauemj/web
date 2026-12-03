export type TeamMember = {
  name: string;
  role: string;
  image: string;
};

export type TeamSection = {
  name: string;
  description?: string;
  members: TeamMember[];
};

export const teamSections: TeamSection[] = [
  {
    name: "Leadership",
    members: [
      { name: "Ashish Kumar Jha", role: "Chairperson", image: "/team/ashish-kumar-jha-portrait.png" },
      { name: "Abhishek Gupta", role: "Chairperson", image: "/team/abhishek-gupta-portrait.png" },
    ],
  },
  {
    name: "Technical Team",
    members: [
      { name: "Abhishek Gupta", role: "Head", image: "/team/abhishek-gupta-portrait.png" },
      { name: "Yashasvi Chhaliya", role: "Sub-head", image: "/team/yashasvi-chhaliya-portrait.jpg" },
      { name: "Aman Kumar", role: "Member", image: "/team/aman-kumar-portrait.png" },
      { name: "Kritika Sharma", role: "Member", image: "/team/kritika-sharma-portrait.jpg" },
      { name: "Ayush Jaysingh Yadav", role: "Member", image: "/team/ayush-jaysingh-yadav-portrait.png" },
      { name: "Ankit Kumar", role: "Member", image: "/team/ankit-kumar.png" },
      { name: "Nishita Rajpurohit", role: "Member", image: "/team/nishita-rajpurohit-portrait.jpg" },
      { name: "Niladari Chandra Saha", role: "Member", image: "/team/niladari-chandra-saha-portrait.jpg" },
    ],
  },
  {
    name: "Graphic Team",
    members: [
      { name: "Tanisha Jangid", role: "Head", image: "/team/tanisha-jangid-portrait.jpg" },
      { name: "Ansh Khendalwal", role: "Sub-head", image: "/team/ansh-khendalwal-portrait.jpg" },
      { name: "Devanshu Pareek", role: "Member", image: "/team/devanshu-pareek-portrait.jpg" },
      { name: "Neeraj Sharma", role: "Member", image: "/team/neeraj-sharma-portrait.jpg" },
      { name: "Neilkshitij Ray", role: "Member", image: "/team/neilkshitij-ray-portrait.png" },
      { name: "Vinita Sharma", role: "Member", image: "/team/vinita-sharma-portrait.png" },
    ],
  },
  {
    name: "Documentation Team",
    members: [
      { name: "Snehal Panda", role: "Head", image: "/team/snehal-panda-portrait.jpg" },
      { name: "Harsh Raj", role: "Member", image: "/team/harsh-raj-portrait.jpg" },
      { name: "Renu Sharma", role: "Member", image: "/team/renu-sharma-portrait.jpg" },
    ],
  },
  {
    name: "Social Media Team",
    members: [
      { name: "Aman Kumar", role: "Head", image: "/team/aman-kumar-portrait.png" },
      { name: "Bharti Sain", role: "Member", image: "/team/bharti-sain-portrait.jpg" },
      { name: "Devanshu Pareek", role: "Member", image: "/team/devanshu-pareek-portrait.jpg" },
    ],
  },
  {
    name: "Marketing Team",
    members: [{ name: "Saurabh Kumar", role: "Head", image: "/team/saurabh-kumar-portrait.png" }],
  },
];
