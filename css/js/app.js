function showReportForm() {
    const form = document.getElementById("reportForm");

    if (form) {
        form.style.display = "block";
    }
}

function submitIssue(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const category = document.getElementById("issueCategory").value;
    const description = document.getElementById("issueDescription").value;
    const location = document.getElementById("issueLocation").value;

    alert("Issue Submitted Successfully!");

    console.log(name, category, description, location);
}
