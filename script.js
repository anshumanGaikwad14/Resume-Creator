const form = document.getElementById("myform");
const inputs = document.querySelectorAll("input");
console.log(inputs);

const resumeContainer = document.getElementById("resume_container");

function validateInput(input) {
  const value = input.value.trim();
  const error = input.parentElement.querySelector(".error");

  const emailValidation = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const phoneValidation = /^\+?[0-9\s()-]{7,20}$/.test(value);

  let message = "";

  // Required field validation
  if (input.required && value === "") {
    message = "This field is required";
  }

  // Email validation
  else if (input.type === "email" && value !== "" && !emailValidation) {
    message = "Please enter a valid email address";
  }

  // Phone validation (optional field)
  else if (input.name === "phone" && value !== "" && !phoneValidation) {
    message = "Please enter a valid phone number";
  }

  // URL validation
  else if (input.type === "url" && value !== "") {
    try {
      const url = new URL(value);

      if (!["http:", "https:"].includes(url.protocol)) {
        message = "Please enter a valid URL";
      }
    } catch {
      message = "Please enter a valid URL (https://...)";
    }
  }

  if (error) {
    error.textContent = message;
  }

  // show or remove error
  if (message) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    return false;
  } else {
    input.classList.remove("invalid");
    input.classList.toggle("valid", value !== "");
    return true;
  }
}

// listing resumes
window.addEventListener("storage", function (e) {
  if (e.key === "resumes") {
    renderResumes();
  }
});

// Validate while typing
inputs.forEach((input) => {
  input.addEventListener("input", function () {
    validateInput(input);
  });

  input.addEventListener("blur", function () {
    validateInput(input);
  });
});

// Validate on form submission
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let isValid = true;

  inputs.forEach((input) => {
    const isInputValid = validateInput(input);
    if (!isInputValid) {
      isValid = false;
    }
  });

  if (!isValid) {
    return;
  }

  const formData = new FormData(form);
  const firstName = formData.get("firstName");
  const lastName = formData.get("lastName");
  const email = formData.get("email").trim().toLowerCase();
  const phone = formData.get("phone");
  const address = formData.get("address");
  const jobTitle = formData.get("jobTitle");
  const linkedIn = formData.get("linkedIn");
  const github = formData.get("github");
  const portfolio = formData.get("portfolio");

  const userData = {
    firstName,
    lastName,
    email,
    phone,
    address,
    jobTitle,
    linkedIn,
    github,
    portfolio,
  };

  // Get previous saved resumes
  const existingResumes = JSON.parse(localStorage.getItem("resumes")) || [];

  // Check weather email already exists
  const emailExists = existingResumes.some((resume) => {
    return resume.email.toLowerCase() === userData.email.toLowerCase();
  });

  if (emailExists) {
    const emailInput = document.getElementById("emailAddress");
    const emailError = emailInput.parentElement.querySelector(".error");

    emailError.textContent = "This email is already registered.";

    emailInput.classList.add("invalid");
    emailInput.classList.remove("valid");
    return;
  }

  // Create a unique ID for each resume
  const newResume = {
    id: Date.now(),
    ...userData,
  };

  // Add new resume to the existing array
  existingResumes.push(newResume);

  // Save all resumes
  localStorage.setItem("resumes", JSON.stringify(existingResumes));

  alert("Resume saved successfully");

  // Update the resume section
  renderResumes();

  // Reset form
  form.reset();
});

// Render resumes
function renderResumes() {
  // Get all saved resumes
  const resumes = JSON.parse(localStorage.getItem("resumes")) || [];

  // Get existing empty-state elements
  const empty_item_container = document.getElementById("resume_not");

  // Remove previously generated resume components
  resumeContainer.querySelectorAll(".resume_item").forEach((item) => {
    item.remove();
  });

  // Check weather resume exist
  if (resumes.length === 0) {
    empty_item_container.hidden = false;

    return;
  }

  // Hide empty state elements
  empty_item_container.hidden = true;

  // Generate a component for every resume
  resumes.forEach((resume) => {
    const resumeItem = document.createElement("div");
    resumeItem.classList.add("resume_item");

    resumeItem.innerHTML = `
        <div class="resume_info">
            <div class="resume_info_user">
                <h1 class="resume_info_name">${resume.firstName}'s resume</h1>
                <a class="resume_info_mail" href="mailto:${resume.email}">${resume.email}</a>
            </div>
            <div class="resume_info_btn">
                <button class="delete_btn" data-id="${resume.id}">Delete</button>
                <button class="open_btn" data-id="${resume.id}">Open <span><i id="open_icon" class="fa-solid fa-arrow-up-right-from-square"></i></span></button>
            </div>
        </div>
    `;

    resumeContainer.appendChild(resumeItem);

    // Delete btn functionality
    const deleteBtn = resumeItem.querySelector(".delete_btn");
    deleteBtn.addEventListener("click", function () {
      const resumeId = Number(this.dataset.id);

      const updatedResumes = JSON.parse(localStorage.getItem("resumes")).filter(
        (resume) => resumeId !== resume.id,
      );

      console.log("deleted");

      localStorage.setItem("resumes", JSON.stringify(updatedResumes));

      renderResumes();
    });

    // Opening created resume
    const openBtn = resumeItem.querySelector(".open_btn");
    openBtn.addEventListener("click", function () {
      const resumeId = this.dataset.id;

      window.open(`resume.html?id=${resumeId}`, "_blank");
    });
  });
}

renderResumes();
