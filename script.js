// ========== Faculty Section ==========
document.addEventListener("DOMContentLoaded", () => {
  const facultyLinks = document.querySelectorAll("#faculty-link, #faculty-side-link");
  const mainContent = document.getElementById("main-content");

  const facultyHTML = `
    <h2>महाविद्यालयातील प्राध्यापक आणि विभाग</h2>
    <div class="box faculty-list">
      <h3>बी.ए. (B.A.) कला शाखा</h3>
      <ul>
        <li>मराठी विभाग</li>
        <li>इंग्रजी विभाग</li>
        <li>इतिहास विभाग</li>
        <li>अर्थशास्त्र विभाग</li>
        <li>राजकारणशास्त्र विभाग</li>
        <li>समाजशास्त्र विभाग</li>
        <li>मानसशास्त्र विभाग</li>
        <li>भूगोल विभाग</li>
      </ul>
      <h3>एम.ए. (M.A.) कला शाखा</h3>
      <ul>
        <li>मराठी विभाग</li>
        <li>इंग्रजी विभाग</li>
        <li>इतिहास विभाग</li>
        <li>अर्थशास्त्र विभाग</li>
        <li>राजकारणशास्त्र विभाग</li>
        <li>समाजशास्त्र विभाग</li>
        <li>मानसशास्त्र विभाग</li>
        <li>भूगोल विभाग</li>
      </ul>
    </div>
  `;

  facultyLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (mainContent) {
        mainContent.innerHTML = facultyHTML;
      } else {
        alert("Main content section सापडला नाही!");
      }
    });
  });
});

// ========== Admission Dropdown Section ==========
document.addEventListener("DOMContentLoaded", () => {
  const admissionLink = document.getElementById("admission-link");
  const dropdown = document.getElementById("year-dropdown");

  if (admissionLink && dropdown) {
    const currentYear = new Date().getFullYear();

    // मागील ७ वर्षांची यादी तयार करा
    for (let i = 0; i < 7; i++) {
      const start = currentYear - i - 1;
      const end = currentYear - i;
      const li = document.createElement("li");
      li.textContent = `${start} - ${end}`;
      li.addEventListener("click", () => {
        alert(`तुम्ही ${start}-${end} हे शैक्षणिक वर्ष निवडले आहे`);
      });
      dropdown.appendChild(li);
    }

    // Admission वर क्लिक केल्यावर dropdown toggle करा
    admissionLink.addEventListener("click", (e) => {
      e.preventDefault();
      dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    });

    // बाहेर क्लिक झाल्यावर dropdown बंद करा
    document.addEventListener("click", (e) => {
      if (!admissionLink.contains(e.target)) {
        dropdown.style.display = "none";
      }
    });
  }
});
