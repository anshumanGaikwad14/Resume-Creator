// Selecting download Button
const downloadBtn = document.getElementById("download_btn");

// Get the id from the URL
const params = new URLSearchParams(window.location.search);
const resumeId = Number(params.get("id"));

// Get all resumes from localStorage
const resumes = JSON.parse(localStorage.getItem("resumes")) || [];

// Find the resume that matches the ID
const selectedResumes = resumes.find((resume) => resume.id === resumeId);

const links = [
  {
    selector: ".header_links_linkedin",
    value: selectedResumes.linkedIn,
  },
  {
    selector: ".header_links_github",
    value: selectedResumes.github,
  },
  {
    selector: ".header_links_portfolio",
    value: selectedResumes.portfolio,
  },
];

links.forEach((link) => {
  const container = document.querySelector(link.selector);

  if (link.value) {
    const anchor = container.querySelector("a");
    anchor.href = link.value;
    anchor.textContent = link.value;
  } else {
    container.remove();
  }
});

document.querySelectorAll(".separator").forEach((separator) => {
  const previous = separator.previousElementSibling;
  const next = separator.nextElementSibling;

  if (!previous || !next) {
    separator.remove();
  }
});

// Check weather the resume existed
if (!selectedResumes) {
  document.body.innerHTML = `<h1>Resume not found!</h1>`;
} else {
  /**
   * DISPLAY THE RESUME
   */

  const firstName =
    selectedResumes.firstName.charAt(0).toUpperCase() +
    selectedResumes.firstName.slice(1);

  const lastName =
    selectedResumes.lastName.charAt(0).toUpperCase() +
    selectedResumes.lastName.slice(1);

  const { email, address, github, jobTitle, linkedIn, phone, portfolio } =
    selectedResumes;

  /**
   * HEADER
   */

  // HEADER TITLE
  document.querySelector(".header_title h1").textContent =
    `${firstName} ${lastName}`;

  if (jobTitle) {
    document.querySelector(".header_title h3").textContent = jobTitle;
  }

  // HEADER DETAILS
  if (phone) {
    document.querySelector(".header_details span").textContent =
      `+91 ${phone} |`;
  }
  if (email) {
    document.querySelector(".header_details a").textContent = email;
    document.querySelector(".header_details a").href = `mailto:${email}`;
  }

  /**
   * HEADER LINKS
   */

  // LINKEDIN

  if (linkedIn) {
    document.querySelector(".header_links_linkedin span").textContent =
      "Linkedin: ";
    document.querySelector(".header_links_linkedin a").textContent = linkedIn;
  }

  // GITHUB
  if (github) {
    document.querySelector(".header_links_github span").textContent =
      "Github: ";
    document.querySelector(".header_links_github a").textContent = github;
  }

  // PORTFOLIO
  if (portfolio) {
    document.querySelector(".header_links_portfolio span").textContent =
      "Portfolio: ";
    document.querySelector(".header_links_portfolio a").textContent = portfolio;
  }

  if (address) {
    document.querySelector(".location h3").textContent = "Address";
    document.querySelector(".location p").textContent = address;
  } else {
    const location = document.querySelector(".location");
    location.remove();
  }

  /**
   * PROFESSIONAL SUMMARY
   */

  document.querySelector(".professional_summary h3").textContent =
    "Professional Summary";
  document.querySelector(".professional_summary p").textContent =
    "Final year Computer Science and Engineering student with a focus on Full-Stack web development and user-centered interface design. Builds web application projects using modern Javascript technologies with backend development, database integration and authentication. I have also foundation in UI/UX and visual design to create clear and usable digital experience.";

  /**
   * TECHNICAL SKILLS
   */

  document.querySelector(".technical_skills h3").textContent =
    "Technical Skills";
  const paragraph = document.querySelectorAll(".technical_skills p");
  paragraph[0].querySelector("b").textContent = "Languages: ";
  paragraph[0].querySelector("span").textContent =
    "Javascript, TypeScript, Python, C";

  paragraph[1].querySelector("b").textContent = "Frontend: ";
  paragraph[1].querySelector("span").textContent =
    "React.js, Next.js, Redux, Tailwind CSS, Sass, GSAP, Motion";

  paragraph[2].querySelector("b").textContent = "Backend: ";
  paragraph[2].querySelector("span").textContent =
    "Node.js, Express.js, Django, Prisma";

  paragraph[3].querySelector("b").textContent = "Databases & CMS: ";
  paragraph[3].querySelector("span").textContent = "MongoDB, Supabase, Prismic";

  paragraph[4].querySelector("b").textContent = "Verson Control ";
  paragraph[4].querySelector("span").textContent = "Git, Github";

  paragraph[5].querySelector("b").textContent = "Deployment & Hosting: ";
  paragraph[5].querySelector("span").textContent = "Vercel, Netflix, Railway";

  paragraph[6].querySelector("b").textContent = "Other Tools & Creative: ";
  paragraph[6].querySelector("span").textContent =
    "Docker, Figma, Three.js, Blender, Adobe After Effects, Adobe Premiere Pro";

  paragraph[7].querySelector("b").textContent = "Design: ";
  paragraph[7].querySelector("span").textContent =
    "UI/UX Design, Brand Identity Design";

  /**
   * PROJECT
   */

  document.querySelector(".project h3").textContent = "Projects";

  // PROJECT 1
  document.querySelector(".project_1 h4").textContent =
    "Netflix-Inspired Full-Stack Web Application";

  const projectOneLi = document.querySelectorAll(".project_1 ul li");

  projectOneLi[0].textContent =
    " Built a streaming platform style web application with a movie browsing experience.";
  projectOneLi[1].textContent =
    "Implemented sign-in using Google and Github authentication.";
  projectOneLi[2].textContent =
    " Connected backend and database functionality using Prisma and MongoDB.";
  projectOneLi[3].textContent =
    "Tech: Next.js, React.js, Prisma, MongoDB, NextAuth.js";

  // PROJECT 2
  document.querySelector(".project_2 h4").textContent =
    "Art Gallery Application - UI/UX Design";

  const projectTwoLi = document.querySelectorAll(".project_2 ul li");

  projectTwoLi[0].textContent =
    " Designed an art gallery application experience focused on presenting artwork clearly.";
  projectTwoLi[1].textContent =
    "Created user-focused screens with attention to visual hierarchy, navigation and usability.";
  projectTwoLi[2].textContent = "Tools: Figma";

  // PROJECT 3
  document.querySelector(".project_3 h4").textContent =
    "AI-Powered Voice Creation & Recognition";

  const projectThreeLi = document.querySelectorAll(".project_3 ul li");

  projectThreeLi[0].textContent =
    "Explored an application concept combining AI-powered voice generation and speech recognition.";
  projectThreeLi[1].textContent =
    "Focus: AI integration, voice generation and speech recognition";

  // PROJECT 4
  document.querySelector(".project_4 h4").textContent =
    "Additional Practice Projects";

  const projectFourLi = document.querySelectorAll(".project_4 ul li");

  projectFourLi[0].textContent =
    " Created practice projects to develop frontend skills and explore interactive interfaces, web animation and experiences";
  projectFourLi[1].textContent = "Tech: Javascript, React.js, Three.js, GSAP";

  /**
   * EDUCATION
   */

  document.querySelector(".education h3").textContent = "Education";

  // EDUCATION 1

  document.querySelector(".education_1 h4").textContent =
    "Bachelor of Engineering (B.E.), Computer Science and Engineering";

  document.querySelector(".education_1 p").textContent =
    "Pankaj Laddhad Institute of Technology and Management Studies | Final Year | Expected Graduation: 2027";
}

// Download PDF
downloadBtn.addEventListener("click", function () {
  window.print();
});
