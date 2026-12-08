
// Skillora Resume Builder
// Live Preview + Add/Delete Sections

const resumeForm = document.getElementById("resumeForm");
const sectionEditors = document.getElementById("sectionEditors");
const previewSections = document.getElementById("previewSections");

const sectionTemplates = {
    profile: {
        title: "Personal Profile",
        placeholder: "Write a short professional introduction about yourself."
    },
    education: {
        title: "Education",
        placeholder: "Example: B.Tech Computer Science - ABC College (2023-2027), CGPA: 8.5"
    },
    skills: {
        title: "Technical Skills",
        placeholder: "Example: Python, HTML, CSS, JavaScript, SQL"
    },
    softSkills: {
        title: "Soft Skills",
        placeholder: "Example: Communication, Teamwork, Leadership, Problem Solving"
    },
    experience: {
        title: "Internship / Work Experience",
        placeholder: "Enter your role, organisation, duration and responsibilities."
    },
    projects: {
        title: "Projects",
        placeholder: "Enter project names, descriptions and technologies used."
    },
    certifications: {
        title: "Certifications",
        placeholder: "Enter your courses and certifications."
    },
    achievements: {
        title: "Achievements",
        placeholder: "Enter awards, accomplishments and activities."
    },
    languages: {
        title: "Languages",
        placeholder: "Example: English, Malayalam, Hindi"
    }
};

// Sections included when the builder first opens
const defaultSections = [
    "profile",
    "education",
    "skills",
    "experience",
    "projects",
    "certifications",
    "achievements"
];

let resumeSections = [];
let customSectionNumber = 1;


// Add a section to the editor and preview
function addResumeSection(type, customTitle = "") {

    // Prevent duplicate standard sections
    if (type !== "custom" &&
        resumeSections.some(section => section.type === type)) {
        alert("This section has already been added.");
        return;
    }

    let title;
    let placeholder;

    if (type === "custom") {
        title = customTitle.trim();

        if (!title) {
            alert("Please enter a name for your custom section.");
            return;
        }

        placeholder = "Enter your details here.";
    } else {
        title = sectionTemplates[type].title;
        placeholder = sectionTemplates[type].placeholder;
    }

    const sectionId = "resumeSection" + Date.now() + customSectionNumber;
    customSectionNumber++;

    const section = {
        id: sectionId,
        type: type,
        title: title,
        placeholder: placeholder
    };

    resumeSections.push(section);

    createSectionEditor(section);
    updateResume();
}


// Create the input area for a section
function createSectionEditor(section) {

    const wrapper = document.createElement("div");
    wrapper.className = "resume-section-editor";
    wrapper.dataset.sectionId = section.id;

    const heading = document.createElement("div");
    heading.className = "resume-editor-heading";

    const title = document.createElement("h3");
    title.textContent = section.title;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-resume-section";
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        deleteResumeSection(section.id);
    });

    heading.appendChild(title);
    heading.appendChild(deleteButton);

    const label = document.createElement("label");
    label.textContent = section.title + " Details";

    const textarea = document.createElement("textarea");
    textarea.id = section.id;
    textarea.rows = 4;
    textarea.placeholder = section.placeholder;

    textarea.addEventListener("input", updateResume);

    wrapper.appendChild(heading);
    wrapper.appendChild(label);
    wrapper.appendChild(textarea);

    sectionEditors.appendChild(wrapper);
}


// Delete a section
function deleteResumeSection(sectionId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this section?"
    );

    if (!confirmDelete) {
        return;
    }

    resumeSections = resumeSections.filter(function(section) {
        return section.id !== sectionId;
    });

    const editor = sectionEditors.querySelector(
        '[data-section-id="' + sectionId + '"]'
    );

    if (editor) {
        editor.remove();
    }

    updateResume();
}


// Update the personal information in the preview
function updateResume() {

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const location = document.getElementById("location").value.trim();
    const linkedin = document.getElementById("linkedin").value.trim();

    document.getElementById("previewName").textContent =
        name || "Your Name";

    const contactDetails = [email, phone, location].filter(Boolean);

    document.getElementById("previewContact").textContent =
        contactDetails.length
            ? contactDetails.join(" | ")
            : "Email | Phone | Location";

    document.getElementById("previewLinkedin").textContent = linkedin;

    // Rebuild the resume sections
    previewSections.innerHTML = "";

    resumeSections.forEach(function(section) {

        const textarea = document.getElementById(section.id);

        if (!textarea) {
            return;
        }

        const value = textarea.value.trim();

        // Do not show empty sections in the resume
        if (!value) {
            return;
        }

        const previewSection = document.createElement("div");
        previewSection.className = "preview-section";

        const heading = document.createElement("h3");
        heading.textContent = section.title.toUpperCase();

        const content = document.createElement("p");
        content.textContent = value;

        previewSection.appendChild(heading);
        previewSection.appendChild(content);

        previewSections.appendChild(previewSection);
    });
}


// Add Section button
document.getElementById("addSection").addEventListener("click", function() {

    const selectedType = document.getElementById("sectionSelect").value;

    if (!selectedType) {
        alert("Please select a section first.");
        return;
    }

    if (selectedType === "custom") {

        const customTitle = prompt("Enter your custom section name:");

        if (customTitle === null) {
            return;
        }

        addResumeSection("custom", customTitle);

    } else {
        addResumeSection(selectedType);
    }

    document.getElementById("sectionSelect").value = "";
});


// Update personal information as the student types
["fullName", "email", "phone", "location", "linkedin"].forEach(function(id) {

    document.getElementById(id).addEventListener("input", updateResume);

});


// Clear all information
document.getElementById("clearResume").addEventListener("click", function() {

    const confirmClear = confirm(
        "Are you sure you want to clear all resume details?"
    );

    if (confirmClear) {
        resumeForm.reset();

        resumeSections.forEach(function(section) {
            const textarea = document.getElementById(section.id);

            if (textarea) {
                textarea.value = "";
            }
        });

        updateResume();
    }

});


// Download the resume as PDF
document.getElementById("downloadResume").addEventListener("click", function() {

    window.print();

});


// Create the default sections when the page loads
defaultSections.forEach(function(type) {
    addResumeSection(type);
});


// RESUME TEMPLATE SELECTION

const templateCards = document.querySelectorAll(".template-card");
const resumePreview = document.getElementById("resumePreview");

let selectedTemplate = "ats";

templateCards.forEach(function(card) {

    card.addEventListener("click", function() {

        // Remove selection from all templates
        templateCards.forEach(function(item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");

            const status = item.querySelector(".template-status");
            if (status) {
                status.textContent = "";
            }
        });

        // Select the clicked template
        card.classList.add("active");
        card.setAttribute("aria-pressed", "true");

        const selectedStatus = card.querySelector(".template-status");
        if (selectedStatus) {
            selectedStatus.textContent = "Selected";
        }

        // Store selected template
        selectedTemplate = card.dataset.template;

        // Apply template class to resume preview
        resumePreview.classList.remove(
            "template-ats",
            "template-modern",
            "template-minimal",
            "template-creative"
        );

        resumePreview.classList.add(
            "template-" + selectedTemplate
        );

    });

});

updateResume();
