interface Job {
    id: number;
    title: string;
    company: string;
    salary: string;
    location: string;
    role: string;
}

const jobs: Job[] = [
    { id: 1, title: "Senior React Dev", company: "TechFlow", salary: "$120k", location: "Remote", role: "Frontend" },
    { id: 2, title: "Backend Engineer", company: "DataStack", salary: "$110k", location: "New York", role: "Backend" },
    { id: 3, title: "UX Designer", company: "CreativeCo", salary: "$95k", location: "London", role: "Design" },
    { id: 4, title: "Fullstack Lead", company: "TechFlow", salary: "$140k", location: "Remote", role: "Fullstack" }
];

let savedJobs: Job[] = [];

// DOM Elements
const jobContainer = document.getElementById('jobContainer') as HTMLElement;
const savedContainer = document.getElementById('savedContainer') as HTMLElement;
const searchInput = document.getElementById('searchInput') as HTMLInputElement;
const roleFilter = document.getElementById('roleFilter') as HTMLSelectElement;

// Initialization
function init() {
    renderJobs(jobs);
    populateCompanyFilter();
}

function renderJobs(data: Job[]) {
    jobContainer.innerHTML = '';
    data.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card';
        card.innerHTML = `
            <div class="logo-placeholder"></div>
            <h3>${job.title}</h3>
            <p><strong>${job.company}</strong></p>
            <p>${job.location} | ${job.salary}</p>
            <button class="save-btn" onclick="saveJob(${job.id})">Bookmark</button>
        `;
        jobContainer.appendChild(card);
    });
}

function filterJobs() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedRole = roleFilter.value;

    const filtered = jobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm);
        const matchesRole = selectedRole === 'all' || job.role === selectedRole;
        return matchesSearch && matchesRole;
    });

    renderJobs(filtered);
}

// Attach event listeners
searchInput.addEventListener('input', filterJobs);
roleFilter.addEventListener('change', filterJobs);

// Handle Saved Jobs
(window as any).saveJob = (id: number) => {
    const job = jobs.find(j => j.id === id);
    if (job && !savedJobs.find(j => j.id === id)) {
        savedJobs.push(job);
        updateSavedUI();
    }
};

function updateSavedUI() {
    savedContainer.innerHTML = savedJobs.length ? '' : '<p>No jobs saved yet.</p>';
    savedJobs.forEach(job => {
        const item = document.createElement('div');
        item.style.padding = '10px';
        item.style.borderBottom = '1px solid #ddd';
        item.innerHTML = `<strong>${job.title}</strong><br><small>${job.company}</small>`;
        savedContainer.appendChild(item);
    });
}

init();
