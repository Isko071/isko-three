const API_URL = "https://jsonplaceholder.typicode.com";

const postsContainer = document.querySelector("#posts");
const postTemplate = document.querySelector("#post-template");
const commentTemplate = document.querySelector("#comment-template");

async function loadData() {
    const [posts, users, comments] = await Promise.all([
        fetch(`${API_URL}/posts`).then(response => response.json()),
        fetch(`${API_URL}/users`).then(response => response.json()),
        fetch(`${API_URL}/comments`).then(response => response.json()),
    ]);
    return { posts, users, comments };
}

function renderComment(comment) {
    const fragment = commentTemplate.content.cloneNode(true);

    fragment.querySelector(".comment-email").textContent = comment.email;
    fragment.querySelector(".comment-title").textContent = comment.name;
    fragment.querySelector(".comment-text").textContent = comment.body;

    return fragment.querySelector(".comment");
}

function renderPost(post, users, comments) {
    const user = users.find(u => u.id === post.userId);
    const postComments = comments.filter(c => c.postId === post.id);

    const fragment = postTemplate.content.cloneNode(true);

    fragment.querySelector(".post-name").textContent = user.name;
    fragment.querySelector(".post-username").textContent = "@" + user.username;
    fragment.querySelector(".post-company-name").textContent = user.company.name;
    fragment.querySelector(".post-title").textContent = post.title;
    fragment.querySelector(".post-text").textContent = post.body;
    fragment.querySelector(".comments-count").textContent = postComments.length;

    const list = fragment.querySelector(".comments-list");
    postComments.forEach((comment, index) => {
        const commentElement = renderComment(comment);
        if (index > 0) {
            commentElement.classList.add("hidden");
        }
        list.append(commentElement);
    });

    const showMoreButton = fragment.querySelector(".show-more-button");
    showMoreButton.addEventListener("click", () => {
        list.querySelectorAll(".hidden").forEach(element => {
            element.classList.remove("hidden");
        });
        showMoreButton.classList.add("hidden");
    });

    return fragment.querySelector(".post");
}

async function init() {
    const { posts, users, comments } = await loadData();

    posts.forEach(post => {
        postsContainer.append(renderPost(post, users, comments));
    });
}
init();

console.log(postsContainer, postTemplate, commentTemplate);