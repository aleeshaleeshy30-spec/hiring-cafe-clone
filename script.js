let currentUser = null;
let jobs = [
    { id: 1, title: "Senior Frontend Developer", company: "TechNova", salary: "PKR 250k - 350k", location: "Karachi" },
    { id: 2, title: "Product Manager", company: "FinPulse", salary: "PKR 180k - 280k", location: "Lahore" },
    { id: 3, title: "UI/UX Designer", company: "PixelCraft", salary: "PKR 120k - 200k", location: "Islamabad" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    if (section === 'home') renderFeaturedJobs();
    if (section === 'jobs') renderAllJobs();
}

function renderFeaturedJobs() {
    const container = document.getElementById('featured-jobs');
    container.innerHTML = jobs.map(job => `
        <div onclick="viewJob(${job.id})" class="job-card bg-white rounded-3xl p-6 shadow cursor-pointer">
            <h3 class="font-semibold text-lg">${job.title}</h3>
            <p class="text-gray-600">${job.company}</p>
            <p class="text-emerald-600 font-bold mt-4">${job.salary}</p>
            <p class="text-sm text-gray-500">${job.location}</p>
        </div>
    `).join('');
}

function renderAllJobs() {
    const container = document.getElementById('all-jobs');
    container.innerHTML = jobs.map(job => `
        <div onclick="viewJob(${job.id})" class="job-card bg-white rounded-3xl p-6 shadow cursor-pointer">
            <h3 class="font-semibold">${job.title}</h3>
            <p class="text-emerald-600 font-bold">${job.salary}</p>
        </div>
    `).join('');
}

function renderCategories() {
    const cats = ["Software Development", "Marketing", "Finance", "Design", "Sales"];
    const container = document.getElementById('categories');
    container.innerHTML = cats.map(cat => `
        <div onclick="filterCategory('${cat}')" class="bg-white p-6 rounded-3xl text-center cursor-pointer hover:bg-emerald-50 transition">
            <p class="font-medium">${cat}</p>
        </div>
    `).join('');
}

function filterCategory(cat) {
    alert(`Showing jobs in ${cat} (Demo)`);
}

function viewJob(id) {
    const job = jobs.find(j => j.id === id);
    if (job) {
        alert(`📋 Job Details:\n\n${job.title}\n${job.company}\n${job.salary}\n\nApply Now? (Demo)`);
    }
}

function showPostJob() {
    if (!currentUser) {
        alert("Please login first");
        showLoginModal();
        return;
    }
    document.getElementById('post-job-modal').classList.remove('hidden');
    document.getElementById('post-job-modal').classList.add('flex');
}

function postJob() {
    const title = document.getElementById('job-title').value;
    const salary = document.getElementById('job-salary').value;
    
    if (title && salary) {
        jobs.unshift({
            id: Date.now(),
            title: title,
            company: "Your Company",
            salary: salary,
            location: "Pakistan"
        });
        alert("✅ Job posted successfully!");
        document.getElementById('post-job-modal').classList.add('hidden');
        document.getElementById('post-job-modal').classList.remove('flex');
        renderFeaturedJobs();
    }
}

function searchContent() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = jobs.filter(j => j.title.toLowerCase().includes(query));
    const container = document.getElementById('featured-jobs');
    container.innerHTML = filtered.map(job => `
        <div onclick="viewJob(${job.id})" class="job-card bg-white rounded-3xl p-6 shadow cursor-pointer">
            <h3 class="font-semibold">${job.title}</h3>
            <p class="text-emerald-600 font-bold">${job.salary}</p>
        </div>
    `).join('');
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "TalentHunter";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
    renderCategories();
    renderFeaturedJobs();
});