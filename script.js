// Sample Data
const stories = [
    { id: 1, username: "johndoe", image: "https://i.pravatar.cc/150?img=1" },
    { id: 2, username: "janesmith", image: "https://i.pravatar.cc/150?img=2" },
    { id: 3, username: "alexj", image: "https://i.pravatar.cc/150?img=3" },
    { id: 4, username: "emilyrose", image: "https://i.pravatar.cc/150?img=4" },
    { id: 5, username: "mike_t", image: "https://i.pravatar.cc/150?img=5" },
    { id: 6, username: "sarah_lee", image: "https://i.pravatar.cc/150?img=6" }
];

const suggestions = [
    { id: 1, username: "traveler_joe", name: "Joe Traveler", image: "https://i.pravatar.cc/150?img=7" },
    { id: 2, username: "foodie_amy", name: "Amy Foodie", image: "https://i.pravatar.cc/150?img=8" },
    { id: 3, username: "tech_guru", name: "Sam Tech", image: "https://i.pravatar.cc/150?img=9" },
    { id: 4, username: "fitness_mike", name: "Mike Fitness", image: "https://i.pravatar.cc/150?img=10" },
    { id: 5, username: "artist_ella", name: "Ella Artist", image: "https://i.pravatar.cc/150?img=11" }
];

let posts = [
    {
        id: 1,
        username: "johndoe",
        avatar: "https://i.pravatar.cc/150?img=1",
        image: "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?w=600",
        likes: 245,
        caption: "Beautiful sunset at the beach! 🌅 #sunset #beach #vacation",
        time: "2 HOURS AGO",
        liked: false
    },
    {
        id: 2,
        username: "janesmith",
        avatar: "https://i.pravatar.cc/150?img=2",
        image: "https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=600",
        likes: 189,
        caption: "Morning coffee and good book ☕📖",
        time: "5 HOURS AGO",
        liked: true
    },
    {
        id: 3,
        username: "alexj",
        avatar: "https://i.pravatar.cc/150?img=3",
        image: "https://images.unsplash.com/photo-1682687982502-1529b3b33f85?w=600",
        likes: 312,
        caption: "Hiking adventures! 🏞️ #hiking #nature #adventure",
        time: "1 DAY AGO",
        liked: false
    }
];

// DOM Elements
const storiesContainer = document.getElementById('storiesContainer');
const feed = document.getElementById('feed');
const suggestionsList = document.getElementById('suggestionsList');
const postModal = document.getElementById('postModal');
const createPostBtn = document.getElementById('createPostBtn');
const closeModal = document.querySelector('.close-modal');
const sharePostBtn = document.getElementById('sharePostBtn');
const postImageInput = document.getElementById('postImage');
const postCaptionInput = document.getElementById('postCaption');
const postLocationInput = document.getElementById('postLocation');

// Initialize App
function initApp() {
    loadStories();
    loadPosts();
    loadSuggestions();
    setupEventListeners();
}

// Load Stories
function loadStories() {
    stories.forEach(story => {
        const storyElement = document.createElement('div');
        storyElement.className = 'story';
        storyElement.innerHTML = `
            <div class="story-circle">
                <img src="${story.image}" alt="${story.username}">
            </div>
            <p>${story.username}</p>
        `;
        storiesContainer.appendChild(storyElement);
    });
}

// Load Posts
function loadPosts() {
    feed.innerHTML = '';
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <div class="post-header">
                <img src="${post.avatar}" alt="${post.username}" class="post-avatar">
                <div class="post-user">
                    <strong>${post.username}</strong>
                </div>
                <div class="post-options">
                    <i class="fas fa-ellipsis-h"></i>
                </div>
            </div>
            <img src="${post.image}" alt="Post" class="post-image">
            <div class="post-actions">
                <i class="fas fa-heart ${post.liked ? 'liked' : ''}" onclick="toggleLike(${post.id})"></i>
                <i class="far fa-comment"></i>
                <i class="far fa-paper-plane"></i>
                <i class="far fa-bookmark" style="margin-left: auto;"></i>
            </div>
            <div class="post-likes">${post.likes.toLocaleString()} likes</div>
            <div class="post-caption">
                <strong>${post.username}</strong> ${post.caption}
            </div>
            <div class="post-time">${post.time}</div>
        `;
        feed.appendChild(postElement);
    });
}

// Load Suggestions
function loadSuggestions() {
    suggestions.forEach(suggestion => {
        const suggestionElement = document.createElement('div');
        suggestionElement.className = 'suggestion-item';
        suggestionElement.innerHTML = `
            <img src="${suggestion.image}" alt="${suggestion.username}">
            <div>
                <strong>${suggestion.username}</strong>
                <p>${suggestion.name}</p>
            </div>
            <a href="#" class="follow">Follow</a>
        `;
        suggestionsList.appendChild(suggestionElement);
    });
}

// Toggle Like
function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        loadPosts();
    }
}

// Create New Post
function createNewPost() {
    const imageUrl = postImageInput.value.trim();
    const caption = postCaptionInput.value.trim();
    const location = postLocationInput.value.trim();

    if (!imageUrl || !caption) {
        alert('Please fill in image URL and caption');
        return;
    }

    const newPost = {
        id: posts.length + 1,
        username: "your_username",
        avatar: "https://i.pravatar.cc/150",
        image: imageUrl,
        likes: 0,
        caption: location ? `${caption} 📍${location}` : caption,
        time: "JUST NOW",
        liked: false
    };

    posts.unshift(newPost); // Add to beginning of array
    loadPosts();
    closePostModal();
    clearForm();
}

// Modal Functions
function openPostModal() {
    postModal.classList.add('active');
}

function closePostModal() {
    postModal.classList.remove('active');
}

function clearForm() {
    postImageInput.value = '';
    postCaptionInput.value = '';
    postLocationInput.value = '';
}

// Event Listeners
function setupEventListeners() {
    // Create Post Button
    createPostBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openPostModal();
    });

    // Close Modal
    closeModal.addEventListener('click', closePostModal);
    
    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target === postModal) {
            closePostModal();
        }
    });

    // Share Post Button
    sharePostBtn.addEventListener('click', createNewPost);

    // Enter key to submit form
    postCaptionInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            createNewPost();
        }
    });
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);

// Add to global scope for HTML onclick
window.toggleLike = toggleLike;
