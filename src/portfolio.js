/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation


// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true, // statik şəkil üçün false
};


const greeting = {
  username: "Samad Samadov",
  title: "Hi all, I'm Samad",
  subTitle: emoji(
    "A passionate Frontend Software Developer 🚀 having an experience of building Web and applications with JavaScript / Reactjs / Nodejs /  and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ofFdKF_mqscH8WvXkSObnVvC9kK7Ldlu/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/smdovs870-oss",
  linkedin: "https://www.linkedin.com/in/s%C9%99m%C9%99d-s%C9%99m%C9%99dov-a1b2512a3/",
  gmail: "semedsemedov@div.edu.az",
  facebook: "https://www.facebook.com/samadenlightyou",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FRONTEND DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front-End User Interfaces for modern web applications"
    ),
    emoji(
      "⚡ Build responsive and performant Single Page Applications (SPA)"
    ),
    emoji(
      "⚡ Create Progressive Web Applications (PWA) with a strong focus on UX/UI"
    )

  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

 softwareSkills: [
  {
    skillName: "HTML5",
    fontAwesomeClassname: "fab fa-html5"
  },
  {
    skillName: "CSS3",
    fontAwesomeClassname: "fab fa-css3-alt"
  },
  {
    skillName: "JavaScript (ES6+)",
    fontAwesomeClassname: "fab fa-js"
  },
  {
    skillName: "TypeScript",
    fontAwesomeClassname: "fab fa-js"
  },
  {
    skillName: "React.js",
    fontAwesomeClassname: "fab fa-react"
  },
  {
    skillName: "Next.js",
    fontAwesomeClassname: "fab fa-react"
  },
  {
    skillName: "Node.js",
    fontAwesomeClassname: "fab fa-node"
  },
  {
    skillName: "Redux / Zustand / Context API",
    fontAwesomeClassname: "fas fa-project-diagram"
  },
  {
    skillName: "Tailwind CSS",
    fontAwesomeClassname: "fas fa-paint-brush"
  },
  {
    skillName: "SASS / SCSS",
    fontAwesomeClassname: "fab fa-sass"
  },
  {
    skillName: "Bootstrap 5",
    fontAwesomeClassname: "fab fa-bootstrap"
  },
  {
    skillName: "Framer Motion",
    fontAwesomeClassname: "fas fa-wave-square"
  },
  {
    skillName: "Lottie Animations",
    fontAwesomeClassname: "fas fa-file-video"
  },
  {
    skillName: "Webpack / Vite",
    fontAwesomeClassname: "fas fa-cogs"
  },
  {
    skillName: "NPM / Yarn",
    fontAwesomeClassname: "fab fa-npm"
  },
  {
    skillName: "REST APIs / GraphQL",
    fontAwesomeClassname: "fas fa-network-wired"
  },
  {
    skillName: "Progressive Web Apps (PWA)",
    fontAwesomeClassname: "fas fa-mobile-alt"
  },
  {
    skillName: "Unit Testing / Jest / React Testing Library",
    fontAwesomeClassname: "fas fa-vial"
  },
  {
    skillName: "Figma / Adobe XD",
    fontAwesomeClassname: "fas fa-pencil-ruler"
  },
  {
    skillName: "SQL / MongoDB / Firebase",
    fontAwesomeClassname: "fas fa-database"
  },
  {
    skillName: "Git / GitHub",
    fontAwesomeClassname: "fab fa-git-alt"
  },
  {
    skillName: "Vercel / Netlify",
    fontAwesomeClassname: "fas fa-cloud-upload-alt"
  }
],
display: true

};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "INNOHUB",
      logo: require("./assets/images/logo2.png"),
      subHeader: "Web - programming",
      duration: "April 2025 - Oktember - 2025",
      desc: "Actively worked on front-end web development projects, focusing on building modern, responsive, and user-friendly interfaces.",
      descBullets: [
        "Developed responsive UI components using HTML, CSS, JavaScript, and React",
        "Improved user experience by optimizing layouts, accessibility, and performance"
      ]


    },
    {
      schoolName: "Div Acedemy",
      logo: require("./assets/images/div.png"),
      subHeader: "Web - programming",
      duration: "April 2025 - Oktember - 2025",
      desc: "Actively worked on front-end web development projects, focusing on building modern, responsive, and user-friendly interfaces.",
      descBullets: [
        "Developed responsive UI components using HTML, CSS, JavaScript, and React",
        "Improved user experience by optimizing layouts, accessibility, and performance"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Frontend Developer",
      company: "INNOHUB",
      companylogo: require("./assets/images/logo2.png"),
      date: "November 2025 – Present",
      desc: "Worked on the official website of INNOHUB Innovation Center, contributing to a real-world front-end application built with React.js.",
      descBullets: [
        "Developed dynamic and reusable React.js components based on real business and innovation center requirements",
        "Implemented interactive and responsive user interfaces for real users and ongoing operations"
      ]

    },
  
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "Clones of the popular web-sites in Azerbaijan and Apps that I created for learning and explore ",
  projects: [
    {
      image: require("./assets/images/World-Flag-map-Nell.jpg"),
      projectName: "All Countries",
      projectDesc: "Designed and developed a web application that presents essential information about countries with interactive filtering features.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://olkeler-gp0yct1yy-samads-projects-9f638a2a.vercel.app/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/chatbot.jpeg"),
      projectName: "Chatbot AI",
      projectDesc: "Developed a simple AI chatbot capable of handling basic user commands through predefined logic. Implemented core chatbot functionalities such as coin flipping, dice rolling, and retrieving the current date. Designed a clean front-end interface and handled user input and responses using JavaScript logic. Written by React library.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://chatbotsamad.netlify.app/"
        }
      ]
    },
    {
      image: require("./assets/images/turbo.png"),
      projectName: "Turbo.az Clone",
      projectDesc: "Clone of car trading web-site",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://turbo-az-rho.vercel.app/"
        }
      ]
    },
    {
      image: require("./assets/images/atb_logo_png2.png"),
      projectName: "Turbo.az Clone",
      projectDesc: "Clone of car Bank web-site",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://atbbank.vercel.app/"
        }
      ]
    },
     {
      image: require("./assets/images/Rock+Paper+Scissors+Logo.webp"),
      projectName: "Rock Paper Scissors Game",
      projectDesc: "Rock Paper Scissors Game",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://rockpaperscissors-olive.vercel.app/"
        }
      ]
    },
     {
      image: require("./assets/images/air.png"),
      projectName: "Weather Forecast App",
      projectDesc: "Weather Forecast App",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://hava-aqqinda.vercel.app/"
        }
      ]
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Google Code-In Finalist",
      subtitle:
        "First Pakistani to be selected as Google Code-in Finalist from 4000 students from 77 different countries.",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dYkVvNjdNWjNybWJrbndFSHpNY2NFV1p4YmU0/view?usp=sharing"
        },
        {
          name: "Award Letter",
          url: "https://drive.google.com/file/d/0B7kazrtMwm5dekxBTW5hQkg2WXUyR3QzQmR0VERiLXlGRVdF/view?usp=sharing"
        },
        {
          name: "Google Code-in Blog",
          url: "https://opensource.googleblog.com/2019/01/google-code-in-2018-winners.html"
        }
      ]
    },
    {
      title: "Google Assistant Action",
      subtitle:
        "Developed a Google Assistant Action JavaScript Guru that is available on 2 Billion devices world wide.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },

    {
      title: "PWA Web App Developer",
      subtitle: "Completed Certifcation from SMIT for PWA Web App Development",
      image: require("./assets/images/pwaLogo.webp"),
      imageAlt: "PWA Logo",
      footerLink: [
        { name: "Certification", url: "" },
        {
          name: "Final Project",
          url: "https://pakistan-olx-1.firebaseapp.com/"
        }
      ]
    }
  ],
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to read what others write about tech stuff I find interesting.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: "YouTube 🎬",
  subtitle: "My YouTube videos about tech and development.",
  videos: [
    "https://youtu.https://www.youtube.com/watch?v=HExSy18IAdo/HExSy18IAdo?si=JFB1aOlEvNgmNaCP",
  ],
  display: true
};


// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+994 50 648 56 55",
  email_address: "semedsemedov@div.edu.az"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
