function showMessage() {
  alert("Welcome to CampusPulse!");

  const reportSection = document.getElementById("report");

  if (reportSection) {
    reportSection.scrollIntoView({
      behavior: "smooth"
    });
  }
}
