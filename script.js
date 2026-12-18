const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const programCards = document.querySelectorAll(".program-card");
const emptyState = document.querySelector("#empty-state");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    let visibleCount = 0;
    programCards.forEach((card) => {
      const isVisible = filter === "all" || card.dataset.category === filter;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    emptyState.hidden = visibleCount > 0;
  });
});

const courses = {
  cloud: {
    title: "Cloud Computing Foundations",
    description: "Get comfortable with the building blocks of cloud computing and understand how teams use cloud services to create and run applications.",
    topics: ["Cloud concepts and service models", "Core infrastructure and networking", "Deploying a simple cloud-hosted application", "Security, reliability, and cost-awareness basics"],
  },
  devops: {
    title: "DevOps & CI/CD Essentials",
    description: "Explore how development and operations work together to deliver software more reliably, with an introduction to everyday automation practices.",
    topics: ["Version control and collaborative workflows", "Continuous integration and delivery concepts", "Build and deployment pipelines", "Monitoring and improving a delivery workflow"],
  },
  data: {
    title: "Data Analytics & AI Basics",
    description: "Learn how to ask useful questions of data, communicate findings, and understand the fundamentals of modern AI tools and responsible use.",
    topics: ["Data literacy and asking clear questions", "Preparing and exploring datasets", "Communicating insights with visualizations", "AI fundamentals, limitations, and responsible use"],
  },
  security: {
    title: "Cybersecurity Fundamentals",
    description: "Build a foundation in security-minded thinking and get to know common threats, essential protective practices, and core security concepts.",
    topics: ["Common threats and attack surfaces", "Identity, access, and safer account practices", "Fundamentals of network and data protection", "Recognizing incidents and responding responsibly"],
  },
};

const courseDialog = document.querySelector("#course-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogFee = document.querySelector("#dialog-fee");
const dialogTopics = document.querySelector("#dialog-topics");
const dialogCta = document.querySelector("#dialog-cta");

document.querySelectorAll(".program-details").forEach((button) => {
  button.addEventListener("click", () => {
    const course = courses[button.dataset.course];
    if (!course) return;

    dialogTitle.textContent = course.title;
    dialogDescription.textContent = course.description;
    dialogFee.textContent = "₹40,000";
    dialogTopics.replaceChildren(
      ...course.topics.map((topic) => {
        const item = document.createElement("li");
        item.textContent = topic;
        return item;
      }),
    );
    courseDialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => courseDialog.close());
dialogCta.addEventListener("click", () => courseDialog.close());
courseDialog.addEventListener("click", (event) => {
  if (event.target === courseDialog) courseDialog.close();
});

const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;

  const formData = new FormData(enquiryForm);
  const name = formData.get("name").trim();
  const email = formData.get("email").trim();
  const interest = formData.get("interest");
  const message = [
    "Hi CTech Cloud Academy, I'd like to learn more.",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Interested in: ${interest}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/919481852969?text=${encodeURIComponent(message)}`;

  formStatus.textContent = "Opening WhatsApp...";
  const whatsappWindow = window.open(whatsappUrl, "_blank");
  if (whatsappWindow) {
    whatsappWindow.opener = null;
  } else {
    formStatus.textContent = "Please allow pop-ups, or use the WhatsApp button to continue.";
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
