$(document).ready(function () {
  const token = "your_api_key"; // 🔁 Replace this with your actual token

  $("#search-button").click(function () {
    const username = $("#username").val().trim();

    if (username === "") {
      alert("Please enter a GitHub username.");
      return;
    }

    // Fetch user info
    $.ajax({
      url: `https://api.github.com/users/${username}`,
      method: "GET",
      headers: {
        "Authorization": "token " + token
      },
      success: function (user) {
        const userInfo = `
          <div class="card mt-4">
            <div class="card-body text-center">
              <img src="${user.avatar_url}" class="rounded-circle mb-3" width="100" height="100" />
              <h5 class="card-title">${user.name || user.login}</h5>
              <p class="card-text">${user.bio || "No bio available."}</p>
              <p><strong>Followers:</strong> ${user.followers} | <strong>Following:</strong> ${user.following}</p>
              <p><strong>Public Repos:</strong> ${user.public_repos}</p>
              <a href="${user.html_url}" target="_blank" class="btn btn-primary">View Profile</a>
            </div>
          </div>
        `;
        $("#user-info").html(userInfo);
      },
      error: function () {
        $("#user-info").html("<p class='text-danger'>❌ User not found or rate-limited. Please try again later.</p>");
        $("#repo-list").html("");
      }
    });

    // Fetch user repos
    $.ajax({
      url: `https://api.github.com/users/${username}/repos`,
      method: "GET",
      headers: {
        "Authorization": "token " + token
      },
      success: function (repos) {
        if (repos.length === 0) {
          $("#repo-list").html("<p class='text-muted'>No repositories found.</p>");
          return;
        }

        let repoItems = "<ul class='list-group mt-3'>";
        repos.forEach(function (repo) {
          repoItems += `
            <li class="list-group-item">
              <a href="${repo.html_url}" target="_blank">${repo.name}</a>
              - ⭐ ${repo.stargazers_count}
            </li>
          `;
        });
        repoItems += "</ul>";
        $("#repo-list").html(repoItems);
      },
      error: function () {
        $("#repo-list").html("<p class='text-danger'>❌ Could not fetch repositories.</p>");
      }
    });
  });
});
