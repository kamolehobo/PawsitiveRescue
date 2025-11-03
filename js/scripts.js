// Dynamic Blog Posts
const blogPosts = [
    {
        title: "How to Prepare Your Home for a New Pet",
        content: "Tips on creating a safe and welcoming environment for your new furry friend."
    },
    {
        title: "Volunteer Stories: Making a Difference",
        content: "Hear from our volunteers about their experiences helping rescued animals."
    },
    {
        title: "Pet Health & Nutrition Guide",
        content: "Learn essential tips for keeping your pets happy and healthy."
    }
];

const blogContainer = document.querySelector('.blog-posts');
if(blogContainer) {
    blogPosts.forEach(post => {
        const div = document.createElement('div');
        div.classList.add('blog-post');
        div.innerHTML = `<h2>${post.title}</h2><p>${post.content}</p>`;
        blogContainer.appendChild(div);
    });
}

// Adoptable Pets Functionality
const pets = [
    {name:"Russell", breed:"Jack Russell Terrier", img:"_images/russell.jpg.jpeg"},
    {name:"Dora", breed:"Golden Retriever", img:"_images/dora.jpg.jpeg"},
    {name:"Kobe", breed:"Pom", img:"_images/kobe.jpg.jpeg"}
];

const container = document.getElementById('petContainer');
if(container) {
    function displayPets(filteredPets) {
        container.innerHTML = '';
        filteredPets.forEach(pet => {
            const card = document.createElement('div');
            card.classList.add('pet-card');

            // Image now fully visible, scaled proportionally
            card.innerHTML = `<img src="${pet.img}" alt="${pet.name} - ${pet.breed}" style="max-width:100%; max-height:300px; height:auto; width:auto;">
                              <h3>${pet.name}</h3>
                              <p>${pet.breed}</p>`;
            container.appendChild(card);
        });
    }

    // Initial display
    displayPets(pets);

    // Search functionality
    const searchInput = document.getElementById('searchPets');
    if(searchInput) {
        searchInput.addEventListener('input', e => {
            const search = e.target.value.toLowerCase();
            const filtered = pets.filter(p => p.name.toLowerCase().includes(search) || p.breed.toLowerCase().includes(search));
            displayPets(filtered);
        });
    }
}

