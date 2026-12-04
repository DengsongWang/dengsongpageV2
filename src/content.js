// All text shown on the page lives in this file.
// Edit the wording here; App.js only handles layout.

export const profile = {
  name: "Dengsong",
  nickname: "Dylan",
  surname: "Wang",
  chineseName: "王登崧",
  eyebrow: "Software · Data · AI",
  tagline:
    "MEng in Electrical & Computer Engineering, University of Toronto. Seeking my first role in software development, data, or AI.",
  status: "Open to new opportunities",
};

export const contacts = [
  {
    label: "Email",
    value: "dengsong.wang@alumni.utoronto.ca",
    href: "mailto:dengsong.wang@alumni.utoronto.ca",
  },
  {
    label: "LinkedIn",
    value: "Dengsong Wang",
    href: "https://www.linkedin.com/in/dengsong-wang-2451bb1ab/",
    external: true,
  },
  { label: "WeChat", value: "wds2876803389", copy: true },
  { label: "Tel", value: "6478849622", href: "tel:+16478849622" },
  {
    label: "GitHub",
    value: "DengsongWang",
    href: "https://github.com/DengsongWang",
    external: true,
  },
];

export const sections = [
  { id: "about", title: "About Me" },
  { id: "job", title: "Job Intention" },
  { id: "study", title: "Recent Activities" },
  { id: "education", title: "Education" },
  { id: "experience", title: "Professional Experience" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "hobbies", title: "My Hobbies" },
];

export const about = {
  paragraphs: [
    'Hi! My name is Dengsong Wang, or you can call me by my English name Dylan. I was born and raised in Tianjin, China, where I spent the first 16 years of my life. I then moved to Canada on my own and completed my high school education at "Father John Redmond Catholic Secondary School" and "Bond Academy" in Toronto. Subsequently, I attended the University of Ottawa, initially majoring in Mechanical Engineering. However, as I delved deeper, I realized that Computer Science was more suited to my interests and skills, leading me to switch majors without hesitation. I thoroughly enjoy my field of study and have found a sense of belonging in the city of Ottawa.',
    "During my undergraduate years, I met many exceptional friends and my girlfriend Sally, who added richness and color to my university life. Despite some ups and downs, I successfully and joyfully completed my undergraduate program.",
    "In September 2023, I returned to Toronto, where my dream had began, and joined my dream school from my high school days, the University of Toronto, to pursue the Master of Engineering in Electrical and Computer Engineering. I'm thrilled to share that I've successfully completed my graduate studies and earned my M.Eng degree, equipping me with advanced knowledge in cutting-edge technologies and practical engineering solutions.",
    "I'm now actively seeking my first professional role in SDE, Data, or AI. If you are interested in my background, or would like to discuss academic and technical topics, feel free to connect with me on email, WeChat or Discord. I look forward to interacting with you!",
  ],
  noteLabel: "Currently",
  note: "I'm currently practicing LeetCode problems as I know that the interview of junior SDE positions focus mainly on live coding skills. I've completed the Interview Top 150 using Python and plan to continue practicing them one more time. My next goal is to tackle these problems using more popular sde languages like Java and C++. Looking forward to showing you my progress! I'll catch every single interview opportunity! Let's go!",
};

export const job = {
  paragraphs: [
    "I am activitly looking for a full-time, contract, or internship position. Ideally, I'd like to work in Ontario, preferably in the GTA area. I'm open to on-site, hybrid, and remote works.",
    "The roles that best match my skills include Software Developer, Data Analyst/Engineer, Machine Laerning Engineer, CUDA programmer, and cloud computing programmer.",
  ],
};

export const activities = [
  {
    title: "Toronto Visual AI Hackathon 2025",
    href: "https://voxel51.com/computer-vision-events/visual-ai-hackathon-march-22-2025/",
    role: "First Prize Team Member",
    date: "March 2025",
    location: "Toronto, Ontario",
    description:
      "I participated in the 2025 Toronto Visual AI Hackathon, an event co-organized by Voxel51, IEEE Toronto, and Toronto Metropolitan University. Together with my talented teammates, we developed an innovative facial recognition classification system focused on safety field, which won first place in the project competition.",
    links: [
      {
        label: "View Project on GitHub",
        href: "https://github.com/GangGreenTemperTatum/toronto-visual-ai-hackathon-2025",
      },
    ],
  },
];

export const education = [
  {
    school: "University of Toronto",
    degree: "MEng in Electrical & Computer Engineering",
    period: ["2023", "2024"],
    coursesLabel: "Courses taken",
    courses: [
      "Machine learning",
      "NLP",
      "Rust software system",
      "Parallel programming",
      "CUDA programming",
      "Cloud computing",
    ],
  },
  {
    school: "University of Ottawa",
    degree:
      "Honours Bachelor of Science, Computer Science (Data Science Option)",
    period: ["2019", "2023"],
  },
];

export const experience = [
  {
    org: "Tianjin Artificial Intelligence Innovation Center",
    role: "Research Intern",
    period: ["May 2021", "Aug 2021"],
    location: "Tianjin, China",
    points: [
      "Used python-based deep neural networks to study pupil fixation position recognition and trajectory judgement in wearable eye-tracking devices, to improve the accuracy of user eye movement prediction.",
      "Successfully reduced deviation in gaze estimation to 50% in cross-subject conditions through collaborative research; improved normality of newly collected eye images.",
      "Developed a function to pre-calibrate pupil position for pupil image collection program.",
      "Verified the effectiveness of Adaptive Batch Normalization (AdaBN) in improving accuracy of cross-subject gaze estimation.",
    ],
  },
  {
    org: "Matrix Innovations",
    role: "Junior Programmer",
    period: ["Oct 2022", "Nov 2022"],
    location: "Remote",
    points: [
      "Developed an AI chatbot using OpenAI API technologies.",
      "Implemented ability for chatbot to provide specific answers when users ask questions about stocks and investments.",
    ],
    links: [
      { label: "Github link", href: "https://github.com/DengsongWang/GPT-3-chatbot" },
    ],
  },
];

export const projects = [
  {
    title: "TaskHub - Modern Task Management System",
    subtitle:
      "Independent Full Stack Development (Python, JavaScript, SQLAlchemy, React.js)",
    description:
      "Developed a full-stack task management web application featuring user authentication, project creation, and task tracking functions. Built the backend using Python/Flask with JWT authentication and SQLAlchemy for database management. Created the frontend with React, leveraging Context API for global state management and Bootstrap for responsive design. Implemented a decoupled architecture by hosting the frontend on GitHub Pages and the backend on PythonAnywhere.",
    links: [
      { label: "View the website", href: "https://dengsongwang.github.io/TaskHub-Project/" },
    ],
  },
  {
    title: "Deep Learning, LLM, LlamaIndexm, OpenAI API, AI Agents",
    description:
      "Created a sneaker recommendation chatbot based on GPT-4o and LlamaIndex. It supports multi-round conversations and can generate personalized sneaker recommendations for users from the own created dataset using vague input from the user.",
    links: [
      { label: "Github link", href: "https://github.com/ece1786-2024/SnkrGenie" },
      { label: "Simple demo video", href: "https://www.youtube.com/watch?v=HudAwqR4ezg" },
    ],
  },
  {
    title: "Deep Learning, NLP",
    description:
      "In the undergraduate graduation project, I used deep learning to study fake news detection, evaluating four models across nine social media datasets. Demonstrated superior performance of the BERT model on datasets like ISOT and FakeNews, highlighting the importance of preprocessing techniques and hyperparameter tuning in fake news detection and NLP applications.",
    links: [
      {
        label: "Github link",
        href: "https://github.com/DengsongWang/Honours-Project-code-files-",
      },
    ],
  },
  {
    title: "CUDA",
    description:
      "My team used the CUDA program to accelerate video encoding speed, and finally achieved up to 10 times improvement compared to the best CPU parallel algorithm Ffmpeg.",
    links: [
      {
        label: "Github link",
        href: "https://github.com/DengsongWang/ECE1782-Project/tree/main",
      },
    ],
  },
  {
    title: "3D Model Rendering",
    description:
      "I Used Nerfstudio and 3D Gaussian to render a 3D model of a collection of images inside a room.",
    links: [
      {
        label: "Demo video",
        href: "https://drive.google.com/file/d/1FgMqDFhKkjlSUYvebgTM1xfY6dEhZ_Rr/view?usp=drive_link",
      },
    ],
  },
  {
    title: "Parallel Programming, C++",
    description:
      "My team used parallel programming methods to parallelize a Pac-Man game based on C++, transforming it into an automated game that accommodated multiple independent Pac-Men.",
    links: [{ label: "Demo video", href: "https://youtu.be/H49Ioxk-4nY" }],
  },
  {
    title: "HTML/CSS, JavaScript & React",
    description: "Designed a website for a virtual baking studio.",
    links: [{ label: "Web link", href: "https://DengsongWang.github.io/s5" }],
  },
  {
    title: "PostgreSQL",
    description:
      "My team designed and created dental clinic management system to help organization track appointments, staff information, patient information and inventories.",
  },
];

export const skills = {
  technicalLabel: "Technical Skills",
  technical: [
    ["Programming language", "Python, SQL, Java, C, C++, CUDA programming"],
    [
      "Software Development",
      "Full-stack development (Flask, SQLAlchemy), HTML, CSS, JavaScript, React.js, Node.js",
    ],
    [
      "Frameworks and Tools",
      "TensorFlow, PyTorch, OpenAI API, Git, GitHub, Tableau, Power BI, PowerShell, Bash",
    ],
    ["AI", "Deep Learning, Machine Learning, NLP, LLMs"],
    ["Cloud Platforms", "AWS, PythonAnywhere"],
    ["Systems", "Windows, Linux"],
  ],
  languageLabel: "Language Skills",
  language: "Bilingual Fluency in Mandarin (Native) & English (Fluent)",
};

export const hobbies = {
  paragraphs: [
    "In sports, I like soccer, basketball, and snowboarding. My favorite soccer teams are Real Madrid and Manchester City, and players I'm fan of Messi, Modric, Bellingham and Haaland. In basketball, I don't have a particular team I like so much, but I like Kawhi Leonard.",
    "In my leisure, I like gaming, murder mystery game (剧本杀), or exploring new restaurants in Toronto. I play a lot of games, and recently I've been enjoying World of Warcraft, Baldur's Gate 3, TFT, Black Myth: Wukong. Other games I love include Mount & Blade II: Bannerlord, Elden Ring, Cyberpunk, GTA 5, Euro Truck Simulator 2, Red Dead Redemption II, and FIFA. I'm always open to playing or discussing any of these games with others!",
  ],
};

// Small interface labels
export const ui = {
  navLabel: "Sections",
  copy: "Copy",
  copied: "Copied",
  backToTop: "Back to top",
  portraitAlt: "Portrait of Dengsong Wang",
};
