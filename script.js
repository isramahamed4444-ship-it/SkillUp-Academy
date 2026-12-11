
/* ============================
   SKILLUP ACADEMY JAVASCRIPT
============================ */

const courses = {

    web: {
        title: "Web Development",
        lessons: [
            {
                title: "Introduction to Web Development",
                explanation: "Web development is the process of creating websites and web applications. Front-end development focuses on what users see and interact with. Back-end development handles server logic and data.",
                example: "HTML = Structure\nCSS = Design\nJavaScript = Interactivity",
                practice: "Identify one website you use daily. Describe its layout, colors and interactive features.",
                question: "Which language creates the structure of a webpage?",
                answers: ["HTML", "CSS", "JavaScript"],
                correct: 0
            },
            {
                title: "HTML Fundamentals",
                explanation: "HTML means HyperText Markup Language. It organizes website content using elements such as headings, paragraphs, links, images and lists.",
                example: "<h1>My Website</h1>\n<p>Welcome to my page.</p>\n<a href='about.html'>About</a>",
                practice: "Create an HTML page containing one heading, two paragraphs and a link.",
                question: "What does HTML mainly provide?",
                answers: ["Website structure", "Animations", "Database storage"],
                correct: 0
            },
            {
                title: "CSS Styling",
                explanation: "CSS stands for Cascading Style Sheets. It controls colors, typography, spacing, borders and layouts. CSS makes websites attractive and responsive.",
                example: "h1 {\n  color: green;\n  text-align: center;\n}\n\n.card {\n  padding: 20px;\n  border-radius: 12px;\n}",
                practice: "Create a card with a heading, background color, padding and rounded corners.",
                question: "Which technology styles a webpage?",
                answers: ["HTML", "CSS", "SQL"],
                correct: 1
            },
            {
                title: "JavaScript Basics",
                explanation: "JavaScript adds behavior to websites. It can respond to clicks, validate forms, change content and update the page without reloading.",
                example: "const button = document.querySelector('button');\n\nbutton.addEventListener('click', () => {\n  alert('Welcome!');\n});",
                practice: "Create a button that changes the text of a paragraph when clicked.",
                question: "JavaScript is mainly used to add what?",
                answers: ["Interactivity", "Only page colors", "Database tables"],
                correct: 0
            },
            {
                title: "Build Your First Website",
                explanation: "Combine HTML, CSS and JavaScript to build a small responsive website. Test it on different screen sizes, check links, and publish it using GitHub Pages.",
                example: "Project structure:\nindex.html\nstyle.css\nscript.js\n\nHTML + CSS + JavaScript = Interactive Website",
                practice: "Build a personal portfolio website with Home, About, Skills and Contact sections.",
                question: "Which service can host static websites from GitHub repositories?",
                answers: ["GitHub Pages", "Calculator", "Notepad"],
                correct: 0
            }
        ]
    },

    python: {
        title: "Python Programming",
        lessons: [
            {
                title: "Introduction to Python",
                explanation: "Python is a popular programming language known for readable syntax. It is used in automation, web development, data analysis and artificial intelligence.",
                example: "print('Hello, World!')",
                practice: "Write a Python program that displays your name.",
                question: "Which function displays output in Python?",
                answers: ["print()", "displayHTML()", "writePage()"],
                correct: 0
            },
            {
                title: "Variables and Data Types",
                explanation: "Variables store references to values. Common types include strings for text, integers for whole numbers, floats for decimal values and booleans for true or false.",
                example: "name = 'Amina'\nage = 20\nheight = 1.65\nstudent = True\n\nprint(name, age)",
                practice: "Create variables for your name, age and favorite course.",
                question: "Which type represents True or False?",
                answers: ["String", "Boolean", "Float"],
                correct: 1
            },
            {
                title: "Conditions and Loops",
                explanation: "Conditions help programs make decisions. Loops repeat instructions. A for loop is useful for iterating over a sequence, while a while loop continues while its condition is true.",
                example: "score = 80\n\nif score >= 50:\n    print('Pass')\nelse:\n    print('Try again')\n\nfor number in range(3):\n    print(number)",
                practice: "Write a program that prints numbers from 1 to 10.",
                question: "Which keyword begins a conditional statement?",
                answers: ["if", "repeat", "display"],
                correct: 0
            },
            {
                title: "Functions",
                explanation: "Functions group reusable instructions. They can accept parameters, perform work and return results. Functions help make programs easier to understand and maintain.",
                example: "def greet(name):\n    return 'Hello ' + name\n\nprint(greet('Amina'))",
                practice: "Create a function that accepts two numbers and returns their sum.",
                question: "Which keyword defines a function in Python?",
                answers: ["function", "def", "create"],
                correct: 1
            },
            {
                title: "Python Mini Project",
                explanation: "A beginner project combines variables, conditions, loops and functions. A study task tracker is a useful practice project that can store tasks and show their completion status.",
                example: "tasks = ['Study HTML', 'Practice Python']\n\nfor task in tasks:\n    print('Task:', task)",
                practice: "Build a command-line study tracker that displays a list of tasks.",
                question: "What is a benefit of building projects?",
                answers: ["Practice applying concepts", "Avoid learning", "Remove all errors automatically"],
                correct: 0
            }
        ]
    },

    marketing: {
        title: "Digital Marketing",
        lessons: [
            {
                title: "Digital Marketing Fundamentals",
                explanation: "Digital marketing uses online channels to promote products, services and ideas. Common channels include websites, search engines, email and social media.",
                example: "Customer needs → Helpful content → Relevant channel → Action → Measurement",
                practice: "Describe how a local clothing shop could introduce itself online.",
                question: "What should marketing begin by understanding?",
                answers: ["Customer needs", "Random hashtags", "Only logos"],
                correct: 0
            },
            {
                title: "Audience Research",
                explanation: "Audience research helps identify who may benefit from an offer. A simple persona describes customer needs, interests, challenges and preferred channels.",
                example: "Audience: University students\nNeed: Affordable stationery\nChannel: Instagram\nMessage: Helpful student study tips",
                practice: "Create a customer persona for a local bakery.",
                question: "Why research your audience?",
                answers: ["Understand customer needs", "Guarantee viral posts", "Avoid communicating"],
                correct: 0
            },
            {
                title: "Social Media Marketing",
                explanation: "Social media marketing builds awareness, engagement and relationships. Consistent useful content, community interaction and clear goals are more valuable than posting randomly.",
                example: "Content pillars:\n1. Educational tips\n2. Product information\n3. Customer questions\n4. Community stories",
                practice: "Plan three useful posts for a small business.",
                question: "What helps maintain consistent content?",
                answers: ["Content calendar", "Posting randomly", "Ignoring audience"],
                correct: 0
            },
            {
                title: "SEO and Advertising",
                explanation: "Search engine optimization helps useful content become discoverable in search results. Paid advertising allows businesses to purchase targeted exposure and measure campaign results.",
                example: "Useful page title:\nAffordable Handmade Bags | Example Shop\n\nClear heading:\nHandmade Bags for Everyday Use",
                practice: "Write a search-friendly title for a restaurant website.",
                question: "SEO helps improve what?",
                answers: ["Relevant search discovery", "Guaranteed instant sales", "Computer hardware"],
                correct: 0
            },
            {
                title: "Analytics and Campaigns",
                explanation: "Marketing analytics measures results. Choose metrics based on objectives, review performance and test improvements. Click-through rate compares clicks with impressions.",
                example: "CTR = Clicks / Impressions × 100\n\n40 clicks / 2000 impressions = 2%",
                practice: "Choose one marketing goal and a metric to measure it.",
                question: "What makes a KPI useful?",
                answers: ["It relates to a defined goal", "It is always the largest number", "It never changes"],
                correct: 0
            }
        ]
    },

    design: {
        title: "Graphic Design",
        lessons: [
            {
                title: "Introduction to Graphic Design",
                explanation: "Graphic design communicates messages through visual elements such as typography, images, colors and layouts. A good design starts with a clear purpose and audience.",
                example: "Design process:\nBrief → Research → Ideas → Design → Review → Final",
                practice: "Identify the audience and message for a promotional poster.",
                question: "What is the main purpose of graphic design?",
                answers: ["Communicate visually", "Add random decoration", "Make everything identical"],
                correct: 0
            },
            {
                title: "Color Theory",
                explanation: "Color theory helps designers create palettes and relationships between colors. Contrast improves readability, while a consistent palette supports brand identity.",
                example: "Brand palette:\nPrimary: Forest green\nAccent: Mint\nNeutral: White\nText: Charcoal",
                practice: "Choose three colors for a learning brand and explain their roles.",
                question: "Why is contrast important?",
                answers: ["Readability", "Confusion", "Hide text"],
                correct: 0
            },
            {
                title: "Typography",
                explanation: "Typography is the art of arranging text. Font choice, size, weight, spacing and line height affect readability and visual hierarchy.",
                example: "Heading: Bold 32px\nSubheading: Medium 22px\nBody: Regular 16px",
                practice: "Create a three-level typography hierarchy for a poster.",
                question: "What helps paragraph readability?",
                answers: ["Line height", "Too many fonts", "Random spacing"],
                correct: 0
            },
            {
                title: "Layout and Branding",
                explanation: "Layouts organize visual content. Branding creates consistent visual identity through logos, colors, typography and imagery across different materials.",
                example: "Social post:\nLogo\nHeadline\nMain image\nDetails\nCall to action",
                practice: "Create a mini brand guide with colors, fonts and spacing.",
                question: "Why use a consistent brand system?",
                answers: ["Consistency", "Random appearance", "Less clarity"],
                correct: 0
            },
            {
                title: "Portfolio and Export",
                explanation: "A portfolio demonstrates your design skills and process. Export settings depend on where the design will be used. SVG is useful for scalable vector artwork, while PNG supports transparency.",
                example: "Portfolio case study:\nBrief → Audience → Concept → Final design → Reflection",
                practice: "Prepare a case study for a practice poster.",
                question: "Which format supports scalable vector graphics?",
                answers: ["SVG", "MP3", "TXT"],
                correct: 0
            }
        ]
    },

    network: {
        title: "Networking & Security",
        lessons: [
            {
                title: "Network Fundamentals",
                explanation: "Computer networks connect devices so they can exchange data. LAN usually covers a limited area, while WAN connects networks over larger geographic areas.",
                example: "Laptop → Router → Internet Service Provider → Internet",
                practice: "Draw a simple home network and label its devices.",
                question: "What does a router commonly do?",
                answers: ["Forward traffic between networks", "Edit photos", "Style websites"],
                correct: 0
            },
            {
                title: "IP Addressing and DNS",
                explanation: "An IP address identifies a network interface. DNS translates domain names into records that help clients locate services. DHCP can automatically provide network configuration.",
                example: "Domain name → DNS lookup → IP address → Connection",
                practice: "Explain how a browser finds a website after you type its name.",
                question: "Which service commonly assigns IP settings automatically?",
                answers: ["DHCP", "CSS", "Photoshop"],
                correct: 0
            },
            {
                title: "Network Protocols",
                explanation: "Protocols define communication rules. HTTP transfers web resources, HTTPS protects HTTP with TLS, DNS resolves names, and TCP provides reliable ordered transport.",
                example: "Browser → HTTPS request → Web server → HTTPS response",
                practice: "Describe the purpose of HTTPS and DNS.",
                question: "What protection does TLS provide to HTTPS?",
                answers: ["Encrypted authenticated communication", "Image editing", "More screen space"],
                correct: 0
            },
            {
                title: "Cybersecurity Essentials",
                explanation: "Cybersecurity reduces risks to devices, accounts and information. Use unique passwords, multi-factor authentication, updates, backups and caution with unexpected messages.",
                example: "Pause → Verify → Use trusted contact method → Report suspicious activity",
                practice: "Write a checklist for safely reviewing a suspicious email.",
                question: "Which is a strong account security habit?",
                answers: ["Unique password and MFA", "Reuse passwords", "Share login codes"],
                correct: 0
            },
            {
                title: "Troubleshooting",
                explanation: "Troubleshooting is a structured process: identify symptoms, check basics, form a hypothesis, test safely, record findings and verify the fix. Only test systems with permission.",
                example: "Problem → Observe → Hypothesis → Authorized test → Fix → Verify",
                practice: "Write a checklist for diagnosing a Wi-Fi connection issue.",
                question: "What is essential before testing a network?",
                answers: ["Explicit authorization", "A social account", "A logo"],
                correct: 0
            }
        ]
    }
};


/* ============================
   STATE
============================ */

let currentCourse = null;
let currentLesson = 0;

let completedLessons = JSON.parse(
    localStorage.getItem("skillupCompleted") || "[]"
);


/* ============================
   OPEN COURSE
============================ */

function openCourse(courseId) {

    if (!courses[courseId]) {
        return;
    }

    currentCourse = courseId;
    currentLesson = 0;

    showLessons();
    showLesson();

    document.getElementById("learning")
        .scrollIntoView({ behavior: "smooth" });
}


/* ============================
   DISPLAY LESSON LIST
============================ */

function showLessons() {

    const lessonList = document.getElementById("lesson-list");

    const course = courses[currentCourse];

    lessonList.innerHTML = "";

    course.lessons.forEach((lesson, index) => {

        const button = document.createElement("button");

        button.className = "lesson-item";

        if (index === currentLesson) {
            button.classList.add("active");
        }

        if (isCompleted(currentCourse, index)) {
            button.classList.add("completed");
        }

        button.innerHTML = `
            <span class="lesson-number">
                ${isCompleted(currentCourse, index) ? "✓" : index + 1}
            </span>

            <span>${lesson.title}</span>
        `;

        button.onclick = function () {
            currentLesson = index;
            showLessons();
            showLesson();
        };

        lessonList.appendChild(button);
    });
}


/* ============================
   DISPLAY LESSON CONTENT
============================ */

function showLesson() {

    const course = courses[currentCourse];

    const lesson = course.lessons[currentLesson];

    document.getElementById("lesson-title").textContent =
        lesson.title;

    document.getElementById("lesson-description").innerHTML = `
        <h3>Lesson Explanation</h3>

        <p>${lesson.explanation}</p>

        <h3>Example</h3>

        <pre style="
            background:#071722;
            color:#6ee7a4;
            padding:20px;
            border-radius:10px;
            overflow:auto;
            white-space:pre-wrap;
        "></pre>

        <h3>Practice Activity</h3>

        <p>${lesson.practice}</p>

        <div style="
            background:#e8f9ef;
            padding:20px;
            border-radius:12px;
            margin-top:20px;
        ">
            <h3>Knowledge Check</h3>

            <p>${lesson.question}</p>

            <div id="quiz-options"></div>

            <p id="quiz-feedback"></p>
        </div>
    `;

    document.querySelector(
        "#lesson-description pre"
    ).textContent = lesson.example;

    const options = document.getElementById("quiz-options");

    lesson.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent =
            String.fromCharCode(65 + index) + ". " + answer;

        button.style.cssText = `
            display:block;
            width:100%;
            text-align:left;
            padding:12px;
            margin-top:8px;
            border:1px solid #dce4eb;
            border-radius:8px;
            background:white;
            cursor:pointer;
        `;

        button.onclick = function () {

            const feedback =
                document.getElementById("quiz-feedback");

            if (index === lesson.correct) {

                feedback.textContent =
                    "Correct! Excellent work. ✓";

                feedback.style.color = "#078747";

            } else {

                feedback.textContent =
                    "Not quite. Review the lesson and try again.";

                feedback.style.color = "#b45309";
            }
        };

        options.appendChild(button);
    });

    document.getElementById("previous-btn").disabled =
        currentLesson === 0;

    document.getElementById("next-btn").disabled =
        currentLesson === course.lessons.length - 1;

    document.getElementById("complete-btn").textContent =
        isCompleted(currentCourse, currentLesson)
            ? "Completed ✓"
            : "Mark Complete ✓";

    showProgress();
}


/* ============================
   PREVIOUS LESSON
============================ */

function previousLesson() {

    if (currentCourse === null) return;

    if (currentLesson > 0) {

        currentLesson--;

        showLessons();
        showLesson();
    }
}


/* ============================
   NEXT LESSON
============================ */

function nextLesson() {

    if (currentCourse === null) return;

    const course = courses[currentCourse];

    if (currentLesson < course.lessons.length - 1) {

        currentLesson++;

        showLessons();
        showLesson();
    }
}


/* ============================
   COMPLETE LESSON
============================ */

function completeLesson() {

    if (currentCourse === null) {

        alert("Please select a course first.");

        return;
    }

    const lessonKey = currentCourse + "-" + currentLesson;

    if (!completedLessons.includes(lessonKey)) {

        completedLessons.push(lessonKey);

        localStorage.setItem(
            "skillupCompleted",
            JSON.stringify(completedLessons)
        );
    }

    showLessons();
    showLesson();
}


/* ============================
   CHECK COMPLETION
============================ */

function isCompleted(courseId, lessonIndex) {

    const key = courseId + "-" + lessonIndex;

    return completedLessons.includes(key);
}


/* ============================
   PROGRESS TRACKING
============================ */

function showProgress() {

    const totalLessons = Object.values(courses)
        .reduce((total, course) => {
            return total + course.lessons.length;
        }, 0);

    const completedCount = completedLessons.length;

    const percentage = Math.round(
        completedCount / totalLessons * 100
    );

    document.getElementById("progress-text")
        .textContent = percentage + "%";

    document.getElementById("progress-fill")
        .style.width = percentage + "%";
}


/* ============================
   INITIALIZE
============================ */

showProgress();
