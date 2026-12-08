
// ===================================
// 1. REGISTRATION FUNCTIONALITY
// ===================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const role = document.getElementById("role").value;

        // Get existing registered users
        let users = JSON.parse(localStorage.getItem("skilloraUsers")) || [];

        // Check whether email already exists
        const existingUser = users.find(function(user) {
            return user.email === email;
        });

        if (existingUser) {
            alert("This email is already registered!");
            return;
        }

        // Create a new user record
        const newUser = {
    name: name,
    email: email,
    password: password,
    role: role
};

        // Add the new user to the collection
        users.push(newUser);

        // Save all users
        localStorage.setItem("skilloraUsers", JSON.stringify(users));

        // Keep the latest registration details for compatibility
        localStorage.setItem("skilloraName", name);
        localStorage.setItem("skilloraEmail", email);
        localStorage.setItem("skilloraRole", role);

        alert("Registration successful, " + name + "!");

    });

}


// ===================================
// 2. DASHBOARD WELCOME MESSAGE
// ===================================

const savedName = localStorage.getItem("skilloraName");

const welcomeMessage = document.getElementById("welcomeMessage");

if (welcomeMessage && savedName) {
    welcomeMessage.textContent = "Welcome, " + savedName + "!";
}


// ===================================
// 3. LOGOUT FUNCTIONALITY
// ===================================

const logoutLink = document.getElementById("logoutLink");

if (logoutLink) {

    logoutLink.addEventListener("click", function() {

        // Clear current login details
        localStorage.removeItem("skilloraName");
        localStorage.removeItem("skilloraEmail");
        localStorage.removeItem("skilloraRole");

    });

}


// ===================================
// 4. LOGIN FUNCTIONALITY
// ===================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const enteredEmail = document.getElementById("loginEmail").value;
        const enteredPassword = document.getElementById("loginPassword").value;

        const users = JSON.parse(localStorage.getItem("skilloraUsers")) || [];

        // Find the registered user
       const loggedInUser = users.find(function(user) {
    return user.email === enteredEmail &&
           user.password === enteredPassword;
});

        if (loggedInUser) {

            localStorage.setItem("skilloraName", loggedInUser.name);
            localStorage.setItem("skilloraEmail", loggedInUser.email);
            localStorage.setItem("skilloraRole", loggedInUser.role);

            alert("Login successful!");

            if (loggedInUser.role === "Student") {
                window.location.href = "student-dashboard.html";
            }
            else if (loggedInUser.role === "Teacher") {
                window.location.href = "teacher-dashboard.html";
            }

        } else {

            alert("Email not registered. Please register first.");

        }

    });

}


// ===================================
// 5. DISPLAY REGISTERED STUDENTS
// ===================================

const studentList = document.getElementById("studentList");

if (studentList) {

    const users = JSON.parse(localStorage.getItem("skilloraUsers")) || [];

    // Select only student accounts
    const students = users.filter(function(user) {
        return user.role === "Student";
    });

    studentList.innerHTML = "";

    if (students.length === 0) {

        studentList.textContent = "No students registered yet.";

    } else {

        students.forEach(function(student, index) {

            const studentCard = document.createElement("div");

            studentCard.className = "feature-card";

            const studentName = document.createElement("h3");
            studentName.textContent = (index + 1) + ". " + student.name;

            const studentEmail = document.createElement("p");
            studentEmail.textContent = "Email: " + student.email;

            studentCard.appendChild(studentName);
            studentCard.appendChild(studentEmail);

            studentList.appendChild(studentCard);

        });

    }

}


// ===================================
// 6. ASSIGNMENT CREATION
// ===================================

const assignmentForm = document.getElementById("assignmentForm");
const assignmentList = document.getElementById("assignmentList");

// Function to display assignments
function displayAssignments() {

    if (!assignmentList) return;

    const assignments = JSON.parse(
        localStorage.getItem("skilloraAssignments")
    ) || [];

    assignmentList.innerHTML = "";

    if (assignments.length === 0) {
        assignmentList.textContent = "No assignments created yet.";
        return;
    }

    assignments.forEach(function(assignment, index) {

        const card = document.createElement("div");
        card.className = "feature-card";

        const title = document.createElement("h3");
        title.textContent = (index + 1) + ". " + assignment.title;

        const description = document.createElement("p");
        description.textContent = assignment.description;

        const deadline = document.createElement("p");
        deadline.textContent = "Deadline: " + assignment.deadline;

        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(deadline);

        assignmentList.appendChild(card);

    });
}


// Handle assignment form submission
if (assignmentForm) {

    assignmentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const title = document.getElementById("assignmentTitle").value;
        const description = document.getElementById("assignmentDescription").value;
        const deadline = document.getElementById("assignmentDeadline").value;

        const assignments = JSON.parse(
            localStorage.getItem("skilloraAssignments")
        ) || [];

        const newAssignment = {
            title: title,
            description: description,
            deadline: deadline,
            createdBy: localStorage.getItem("skilloraEmail")
        };

        assignments.push(newAssignment);

        localStorage.setItem(
            "skilloraAssignments",
            JSON.stringify(assignments)
        );

        alert("Assignment created successfully!");

        assignmentForm.reset();

        displayAssignments();

    });

}


// Display saved assignments when page opens
displayAssignments();



// ===================================
// 7. STUDENT ASSIGNMENT SUBMISSION
// ===================================

const studentAssignmentList = document.getElementById("studentAssignmentList");
const mySubmissions = document.getElementById("mySubmissions");

if (studentAssignmentList) {

    function displayStudentAssignments() {

        const assignments = JSON.parse(
            localStorage.getItem("skilloraAssignments")
        ) || [];

        studentAssignmentList.innerHTML = "";

        if (assignments.length === 0) {

            studentAssignmentList.textContent = "No assignments available yet.";

        } else {

            assignments.forEach(function(assignment, index) {

                const card = document.createElement("div");
                card.className = "feature-card";

                const title = document.createElement("h3");
                title.textContent = (index + 1) + ". " + assignment.title;

                const description = document.createElement("p");
                description.textContent = assignment.description;

                const deadline = document.createElement("p");
                deadline.textContent = "Deadline: " + assignment.deadline;

                const answerLabel = document.createElement("label");
                answerLabel.textContent = "Write your answer:";

                const answerBox = document.createElement("textarea");
                answerBox.rows = 5;
                answerBox.placeholder = "Type your answer here...";
                answerBox.required = true;

                const submitButton = document.createElement("button");
                submitButton.type = "button";
                submitButton.textContent = "Submit Assignment";

                submitButton.addEventListener("click", function() {

                    const answer = answerBox.value.trim();

                    if (answer === "") {
                        alert("Please write your answer before submitting.");
                        return;
                    }

                    let submissions = JSON.parse(
                        localStorage.getItem("skilloraSubmissions")
                    ) || [];

                    const studentEmail = localStorage.getItem("skilloraEmail");

                    const existingSubmission = submissions.find(function(item) {
                        return item.assignmentTitle === assignment.title &&
                               item.deadline === assignment.deadline &&
                               item.studentEmail === studentEmail;
                    });

                    if (existingSubmission) {

                        existingSubmission.answer = answer;
                        existingSubmission.submittedAt = new Date().toLocaleString();

                    } else {

                        submissions.push({
                            assignmentTitle: assignment.title,
                            deadline: assignment.deadline,
                            studentEmail: studentEmail,
                            studentName: localStorage.getItem("skilloraName"),
                            answer: answer,
                            submittedAt: new Date().toLocaleString()
                        });

                    }

                    localStorage.setItem(
                        "skilloraSubmissions",
                        JSON.stringify(submissions)
                    );

                    alert("Assignment submitted successfully!");

                    displayMySubmissions();

                });

                card.appendChild(title);
                card.appendChild(description);
                card.appendChild(deadline);
                card.appendChild(answerLabel);
                card.appendChild(answerBox);
                card.appendChild(submitButton);

                studentAssignmentList.appendChild(card);

            });

        }

    }


    // ===================================
    // 8. DISPLAY MY SUBMISSIONS
    // ===================================

    function displayMySubmissions() {

        if (!mySubmissions) return;

        const submissions = JSON.parse(
            localStorage.getItem("skilloraSubmissions")
        ) || [];

        const studentEmail = localStorage.getItem("skilloraEmail");

        const myRecords = submissions.filter(function(item) {
            return item.studentEmail === studentEmail;
        });

        mySubmissions.innerHTML = "";

        if (myRecords.length === 0) {

            mySubmissions.textContent = "No submissions yet.";

        } else {

            myRecords.forEach(function(item, index) {

                const card = document.createElement("div");
                card.className = "feature-card";

                const title = document.createElement("h3");
                title.textContent = (index + 1) + ". " + item.assignmentTitle;

                const answer = document.createElement("p");
                answer.textContent = "Your Answer: " + item.answer;

                const status = document.createElement("p");
                status.textContent = "Status: Submitted";

                const date = document.createElement("p");
                date.textContent = "Submitted on: " + item.submittedAt;

                card.appendChild(title);
                card.appendChild(answer);
                card.appendChild(status);
                card.appendChild(date);

                mySubmissions.appendChild(card);

            });

        }

    }

    displayStudentAssignments();
    displayMySubmissions();

}


// ===================================
// 9. TEACHER ASSIGNMENT REVIEW
// ===================================

const teacherSubmissionList = document.getElementById("teacherSubmissionList");

if (teacherSubmissionList) {

    function displayTeacherSubmissions() {

        const submissions = JSON.parse(
            localStorage.getItem("skilloraSubmissions")
        ) || [];

        teacherSubmissionList.innerHTML = "";

        if (submissions.length === 0) {

            teacherSubmissionList.textContent = "No submissions received yet.";
            return;

        }

        submissions.forEach(function(submission, index) {

            const card = document.createElement("div");
            card.className = "feature-card";

            const title = document.createElement("h3");
            title.textContent = submission.assignmentTitle;

            const student = document.createElement("p");
            student.textContent = "Student: " + (submission.studentName || "Unknown");

            const email = document.createElement("p");
            email.textContent = "Email: " + (submission.studentEmail || "Not available");

            const answer = document.createElement("p");
            answer.textContent = "Student's Answer: " + submission.answer;

            const submittedDate = document.createElement("p");
            submittedDate.textContent = "Submitted on: " + submission.submittedAt;

            const status = document.createElement("p");
            status.textContent = submission.reviewed
                ? "Status: Reviewed"
                : "Status: Awaiting Review";

            const feedbackLabel = document.createElement("label");
            feedbackLabel.textContent = "Teacher Feedback:";

            const feedbackBox = document.createElement("textarea");
            feedbackBox.rows = 4;
            feedbackBox.placeholder = "Write your feedback here...";
            feedbackBox.value = submission.feedback || "";

            const reviewButton = document.createElement("button");
            reviewButton.textContent = "Save Feedback & Mark Reviewed";

            reviewButton.addEventListener("click", function() {

                const feedback = feedbackBox.value.trim();

                if (feedback === "") {
                    alert("Please enter feedback before reviewing.");
                    return;
                }

                let allSubmissions = JSON.parse(
                    localStorage.getItem("skilloraSubmissions")
                ) || [];

                allSubmissions[index].feedback = feedback;
                allSubmissions[index].reviewed = true;

                localStorage.setItem(
                    "skilloraSubmissions",
                    JSON.stringify(allSubmissions)
                );

                alert("Feedback saved successfully!");

                displayTeacherSubmissions();

            });

            card.appendChild(title);
            card.appendChild(student);
            card.appendChild(email);
            card.appendChild(answer);
            card.appendChild(submittedDate);
            card.appendChild(status);
            card.appendChild(feedbackLabel);
            card.appendChild(feedbackBox);
            card.appendChild(reviewButton);

            teacherSubmissionList.appendChild(card);

        });

    }

    displayTeacherSubmissions();

}





/* =========================================
   SKILLORA - CONTINUOUS MARQUEE SLIDER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("skilloraSliderTrack");
    const slider = document.getElementById("skilloraSlider");

    if (!track || !slider) return;

    // Prevent duplicate initialization.
    if (track.dataset.marqueeReady === "true") return;
    track.dataset.marqueeReady = "true";

    // Keep the original four feature slides.
    const originalSlides = Array.from(track.children);

    if (originalSlides.length !== 4) {
        console.error("Skillora slider needs exactly four original feature slides.");
        return;
    }

    // Duplicate all four slides for a seamless loop.
    originalSlides.forEach(function (slide) {

        const clone = slide.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");

        track.appendChild(clone);

    });

    // Pause while the visitor hovers over the showcase.
    slider.addEventListener("mouseenter", function () {
        track.style.animationPlayState = "paused";
    });

    slider.addEventListener("mouseleave", function () {
        track.style.animationPlayState = "running";
    });

});


document.addEventListener("DOMContentLoaded", function () {

    // Reveal text naturally when it enters the screen
    const revealElements = document.querySelectorAll("[data-reveal]");

    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });


    // Animate achievement counters
    const counters = document.querySelectorAll(".counter");

    const counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = Number(counter.dataset.target);

                if (!Number.isFinite(target)) return;

                const duration = 1800;
                const startTime = performance.now();

                counter.classList.add("counting");

                function updateCounter(currentTime) {
                    const progress = Math.min(
                        (currentTime - startTime) / duration,
                        1
                    );

                    // Smooth ease-out counting
                    const easedProgress = 1 - Math.pow(1 - progress, 3);
                    const currentValue = Math.floor(easedProgress * target);

                    counter.textContent = currentValue.toLocaleString() + "+";

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target.toLocaleString() + "+";
                        counter.classList.remove("counting");
                    }
                }

                requestAnimationFrame(updateCounter);
                counterObserver.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });

    counters.forEach(function (counter) {
        counterObserver.observe(counter);
    });

});
