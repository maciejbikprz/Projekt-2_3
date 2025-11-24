document.getElementById("loadBtn").addEventListener("click", function() {
    const postsURL = "https://my-json-server.typicode.com/maciejbikprz/Projekt-2_3-json-server/posts";
    const commentsURL = "https://my-json-server.typicode.com/maciejbikprz/Projekt-2_3-json-server/comments";
    const ratingsURL = "https://my-json-server.typicode.com/maciejbikprz/Projekt-2_3-json-server/ratings";

    Promise.all([
        fetch(postsURL).then(res => res.json()),
        fetch(commentsURL).then(res => res.json()),
        fetch(ratingsURL).then(res => res.json())
    ])
    .then(([posts, comments, ratings]) => {
        let html = "<table border='1' cellspacing='0' cellpadding='5'>";
        html += "<tr><th>ID</th><th>Title</th><th>Body</th><th>Komentarze</th><th>Ocena</th></tr>";

        posts.forEach(post => {
            const postComments = comments
                .filter(c => c.postId === post.id)
                .map(c => c.text)
                .join("<br>");

            const postRating = ratings.find(r => r.postId === post.id);
            const stars = postRating ? "★".repeat(postRating.stars) : "";

            html += `
                <tr>
                    <td>${post.id}</td>
                    <td>${post.title}</td>
                    <td>${post.body}</td>
                    <td>${postComments}</td>
                    <td>${stars}</td>
                </tr>
            `;
        });

        html += "</table>";
        document.getElementById("output").innerHTML = html;
    })
    .catch(err => {
        document.getElementById("output").innerHTML = "Błąd pobierania danych.";
        console.error(err);
    });
});
