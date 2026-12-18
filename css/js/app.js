function submitIssue(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value;
    const category = document.getElementById("issueCategory").value;
    const description = document.getElementById("issueDescription").value;
    const location = document.getElementById("issueLocation").value;

    const issueRow = document.createElement("div");
    issueRow.className = "issue-row";

    const title = document.createElement("span");
    title.textContent = category + " - " + description;

    const status = document.createElement("span");
    status.className = "status pending";
    status.textContent = "Pending";

    issueRow.appendChild(title);
    issueRow.appendChild(status);

    document.getElementById("tracking").appendChild(issueRow);

    alert("Issue Submitted Successfully!");

    event.target.reset();
}
