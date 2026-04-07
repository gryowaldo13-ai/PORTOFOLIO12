// script.js

// Initialize current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Glitch Effect for main title
const glitchText = document.querySelector('.glitch');
setInterval(() => {
    glitchText.style.textShadow = `
        ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 rgba(0, 240, 255, 0.8),
        ${Math.random() * 10 - 5}px ${Math.random() * 10 - 5}px 0 rgba(112, 0, 255, 0.8)
    `;
    setTimeout(() => {
        glitchText.style.textShadow = 'none';
    }, 100);
}, 3000);

// --- Projects Logic using LocalStorage ---

// Default projects if LocalStorage is empty
const defaultProjects = [
    {
        id: 'proj-1',
        name: 'Secure-Auth Vault',
        type: 'Cyber Security',
        desc: 'Implemented a multi-factor authentication (MFA) system bypassing standard vulnerabilities found in traditional 2FA implementations.',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=1470&auto=format&fit=crop'
    },
    {
        id: 'proj-2',
        name: 'E-Commerce Dashboard',
        type: 'Web Dev',
        desc: 'Developed a high-performance admin dashboard using modern frontend technologies. Includes real-time data visualization and secure API integration.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1470&auto=format&fit=crop'
    },
    {
        id: 'proj-3',
        name: 'Network Traffic Analyzer',
        type: 'Cyber Security',
        desc: 'Built a lightweight packet sniffer script in Python to detect anomalous traffic patterns indicative of a DDoS attack.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1470&auto=format&fit=crop'
    }
];

// Initialize or get projects from localStorage
let projects = JSON.parse(localStorage.getItem('portfolioProjects'));
if (!projects) {
    projects = defaultProjects;
    localStorage.setItem('portfolioProjects', JSON.stringify(projects));
}

const projectsGrid = document.getElementById('projectsGrid');

// Function to render projects
function renderProjects() {
    projectsGrid.innerHTML = ''; // Clear current
    
    projects.forEach(project => {
        const bgImage = project.image ? project.image : 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1472&auto=format&fit=crop';
        
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.cursor = 'pointer';
        card.onclick = function() {
            showProjectDetail(project);
        };
        card.innerHTML = `
            <div class="project-img" style="background-image: url('${bgImage}')"></div>
            <div class="project-info">
                <span class="project-type">${project.type}</span>
                <h3 class="project-title">${project.name}</h3>
                <p class="project-desc" style="display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">${project.desc}</p>
                <!-- Only allow deletion for non-default projects ideally, but let's allow all for demo -->
                <button class="delete-btn" onclick="deleteProject(event, '${project.id}')"><i class="fa-solid fa-trash"></i> Remove</button>
            </div>
        `;
        projectsGrid.appendChild(card);
    });
}

// Global function to delete a project
window.deleteProject = function(event, id) {
    event.stopPropagation();
    if(confirm("Are you sure you want to remove this project?")) {
        projects = projects.filter(p => p.id !== id);
        localStorage.setItem('portfolioProjects', JSON.stringify(projects));
        renderProjects();
    }
}

// Render initially
renderProjects();

// --- Modal Logic ---
const modal = document.getElementById('projectModal');
const detailModal = document.getElementById('projectDetailModal');
const addBtn = document.getElementById('addProjectBtn');
const closeBtn = document.querySelector('.close-modal');
const closeDetailBtn = document.querySelector('.close-detail-modal');
const form = document.getElementById('addProjectForm');

addBtn.onclick = function() {
    modal.style.display = "flex";
}

closeBtn.onclick = function() {
    modal.style.display = "none";
}

closeDetailBtn.onclick = function() {
    detailModal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
    if (event.target == detailModal) {
        detailModal.style.display = "none";
    }
}

// Function to open project details
function showProjectDetail(project) {
    const bgImage = project.image ? project.image : 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1472&auto=format&fit=crop';
    document.getElementById('detailImage').style.backgroundImage = `url('${bgImage}')`;
    document.getElementById('detailTitle').textContent = project.name;
    document.getElementById('detailType').textContent = project.type;
    document.getElementById('detailDesc').textContent = project.desc;
    
    detailModal.style.display = 'flex';
}

// Handle Form Submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('pName').value;
    const type = document.getElementById('pType').value;
    const desc = document.getElementById('pDesc').value;
    const imageUrl = document.getElementById('pImage').value;
    const imageFile = document.getElementById('pImageFile').files[0];
    
    const createProject = (finalImageStr) => {
        const newProject = {
            id: 'proj-' + Date.now(),
            name: name,
            type: type,
            desc: desc,
            image: finalImageStr
        };
        
        projects.push(newProject);
        localStorage.setItem('portfolioProjects', JSON.stringify(projects));
        
        renderProjects();
        
        // Reset and close
        form.reset();
        modal.style.display = "none";
    };

    if (imageFile) {
        const reader = new FileReader();
        reader.onload = function(event) {
            createProject(event.target.result);
        };
        reader.readAsDataURL(imageFile);
    } else {
        createProject(imageUrl);
    }
});

// --- Steam Menu Mobile/Touch Logic ---
const steamItems = document.querySelectorAll('.steam-item');

steamItems.forEach(item => {
    item.addEventListener('click', function() {
        // Remove active class from all items
        steamItems.forEach(i => i.classList.remove('active'));
        // Add active class to the clicked item
        this.classList.add('active');
    });
});

