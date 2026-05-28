// --- Core Interface DOM Selection References ---
const themeSelect = document.getElementById('themeSelect');
const profilePhotoInput = document.getElementById('profilePhotoInput');
const summaryTextarea = document.getElementById('summary');
const wordCountLabel = document.getElementById('wordCountLabel');

const addJobInputBtn = document.getElementById('addJobInputBtn');
const formJobListContainer = document.getElementById('formJobListContainer');
const addProjectInputBtn = document.getElementById('addProjectInputBtn');
const formProjectListContainer = document.getElementById('formProjectListContainer');

const printCvBtn = document.getElementById('printCvBtn');
const clearDataBtn = document.getElementById('clearDataBtn');
const storageStatus = document.getElementById('storageStatus');

// --- CV Document Target Rendering Handles ---
const cvWrapper = document.getElementById('cvWrapper');
const cvProfilePhoto = document.getElementById('cvProfilePhoto');
const cvName = document.getElementById('cvName');
const cvContact = document.getElementById('cvContact');
const cvSummary = document.getElementById('cvSummary');
const cvExperienceContainer = document.getElementById('cvExperienceContainer');
const cvProjectsContainer = document.getElementById('cvProjectsContainer');
const cvEducation = document.getElementById('cvEducation');
const cvSkillsContainer = document.getElementById('cvSkillsContainer');

// --- Global Memory State Layouts Buffer maps ---
let base64PhotoStringMemory = "";

// This module instantly recalculates form state inputs mapping them onto the paper preview container layout 
function liveProcessAndRenderCanvas() {
    const nameVal = document.getElementById('fullName').value.trim();
    const contactVal = document.getElementById('contactInfo').value.trim();
    const summaryVal = summaryTextarea.value;
    const eduVal = document.getElementById('education').value;
    const skillsVal = document.getElementById('skills').value.trim();

    // 1. Text Nodes rendering updates
    cvName.textContent = nameVal !== "" ? nameVal : "Your Full Name";
    cvContact.textContent = contactVal !== "" ? contactVal : "Contact Info Wrapper Address | Telephone Number";
    cvSummary.innerText = summaryVal !== "" ? summaryVal : "A compelling executive summary statement highlighting your core value propositions...";
    cvEducation.innerText = eduVal !== "" ? eduVal : "Institutional history, qualification scopes, certifications, and academic timelines.";

    // 2. Photo Attachment Sync mapping logic
    if (base64PhotoStringMemory !== "") {
        cvProfilePhoto.src = base64PhotoStringMemory;
        cvProfilePhoto.style.display = "block";
    } else {
        cvProfilePhoto.style.display = "none";
    }

    // 3. Technical Skills formatting tag chip rendering loops array
    cvSkillsContainer.innerHTML = "";
    if (skillsVal !== "") {
        const skillsArray = skillsVal.split(',').map(s => s.trim()).filter(s => s !== "");
        skillsArray.forEach(skill => {
            const chip = document.createElement('span');
            chip.className = 'skill-chip';
            chip.textContent = skill;
            cvSkillsContainer.appendChild(chip);
        });
    } else {
        cvSkillsContainer.innerHTML = `<p class="placeholder-text">Skills will transform into modern visual tag chips here.</p>`;
    }

    // 4. Extract and Build Dynamic Work History structures data mapping loops
    const compiledJobsArray = [];
    const jobInputBlocks = formJobListContainer.querySelectorAll('.job-input-block');
    cvExperienceContainer.innerHTML = "";

    jobInputBlocks.forEach(block => {
        const jobData = {
            title: block.querySelector('.input-job-title').value.trim(),
            company: block.querySelector('.input-job-company').value.trim(),
            timeline: block.querySelector('.input-job-timeline').value.trim(),
            details: block.querySelector('.input-job-details').value.trim()
        };
        compiledJobsArray.push(jobData);

        if (jobData.title || jobData.company || jobData.timeline || jobData.details) {
            const jobRow = document.createElement('div');
            jobRow.className = 'render-job-item';
            jobRow.innerHTML = `
                <h4 class="render-job-title">${jobData.title || 'Job Title'}</h4>
                <p class="render-job-meta">${jobData.company || 'Company Name'} — ${jobData.timeline || 'Timeline'}</p>
                <p style="font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${jobData.details || '• Responsibilities details...'}</p>
            `;
            cvExperienceContainer.appendChild(jobRow);
        }
    });

    if (cvExperienceContainer.children.length === 0) {
        cvExperienceContainer.innerHTML = `<p class="placeholder-text">Detailed breakdown of career assignments, execution roles...</p>`;
    }

    // 5. Extract and Build Dynamic Projects portfolio data mapping loops
    const compiledProjectsArray = [];
    const projectInputBlocks = formProjectListContainer.querySelectorAll('.project-input-block');
    cvProjectsContainer.innerHTML = "";

    projectInputBlocks.forEach(block => {
        const projData = {
            name: block.querySelector('.input-project-name').value.trim(),
            tech: block.querySelector('.input-project-tech').value.trim(),
            details: block.querySelector('.input-project-details').value.trim()
        };
        compiledProjectsArray.push(projData);

        if (projData.name || projData.tech || projData.details) {
            const projRow = document.createElement('div');
            projRow.className = 'render-project-item';
            projRow.innerHTML = `
                <h4 class="render-project-title">${projData.name || 'Project Name'}</h4>
                <p class="render-project-meta">Technologies: ${projData.tech || 'Tech Stack list'}</p>
                <p style="font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${projData.details || 'Description of key accomplishments...'}</p>
            `;
            cvProjectsContainer.appendChild(projRow);
        }
    });

    if (cvProjectsContainer.children.length === 0) {
        cvProjectsContainer.innerHTML = `<p class="placeholder-text">Detailed breakdown of personal or source application modules...</p>`;
    }

    // 6. Cache Packet Data directly into persistent browser memory LocalStorage engine
    const fullDataPackage = {
        name: document.getElementById('fullName').value,
        contact: document.getElementById('contactInfo').value,
        summary: summaryVal,
        education: eduVal,
        skills: skillsVal,
        photo: base64PhotoStringMemory,
        jobs: compiledJobsArray,
        projects: compiledProjectsArray
    };
    localStorage.setItem('cv_live_data_package', JSON.stringify(fullDataPackage));
    if (storageStatus) {
        storageStatus.textContent = "Saved & Synced Automatically";
        setTimeout(() => { if (storageStatus.textContent === "Saved & Synced Automatically") storageStatus.textContent = ""; }, 2000);
    }
}

// Bind continuous listeners to monitor simple field data entries changes instantly
document.getElementById('fullName').addEventListener('input', liveProcessAndRenderCanvas);
document.getElementById('contactInfo').addEventListener('input', liveProcessAndRenderCanvas);
document.getElementById('education').addEventListener('input', liveProcessAndRenderCanvas);
document.getElementById('skills').addEventListener('input', liveProcessAndRenderCanvas);

// Live word count analyzer configuration trigger pass check
summaryTextarea.addEventListener('input', () => {
    const text = summaryTextarea.value.trim();
    const words = text === "" ? 0 : text.split(/\s+/).length;
    wordCountLabel.textContent = words;
    wordCountLabel.style.color = words > 100 ? "#ef4444" : "#94a3b8";
    liveProcessAndRenderCanvas();
});

// Profile image browser conversion file parser handler load
profilePhotoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            base64PhotoStringMemory = event.target.result;
            liveProcessAndRenderCanvas();
        };
        reader.readAsDataURL(file);
    }
});

// Theme Selector Framework selection routing listener mapper
themeSelect.addEventListener('change', (e) => {
    const activeTheme = e.target.value;
    cvWrapper.className = "cv-paper " + activeTheme;
    localStorage.setItem('cv_live_selected_theme', activeTheme);
});

// Generation Factory Module: Appends nested job row form items blocks layouts context
function buildJobFormInputRowBlock(values = { title: '', company: '', timeline: '', details: '' }) {
    const elementId = 'job_' + Date.now() + Math.random().toString(36).substr(2, 4);
    const rowBlock = document.createElement('div');
    rowBlock.className = 'job-input-block';
    rowBlock.id = elementId;

    rowBlock.innerHTML = `
        <button type="button" class="btn-remove-node" onclick="deleteDynamicRowNode('${elementId}')">Delete</button>
        <input type="text" class="input-job-title" placeholder="Job Title" value="${values.title}">
        <div class="form-row" style="margin-bottom: 0;">
            <input type="text" class="input-job-company" placeholder="Company" value="${values.company}">
            <input type="text" class="input-job-timeline" placeholder="Timeline (e.g., 2023 - Present)" value="${values.timeline}">
        </div>
        <textarea class="input-job-details" placeholder="• Handled development pipelines...">${values.details}</textarea>
    `;

    // Connect input events handlers onto dynamic child tags instantly
    rowBlock.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', liveProcessAndRenderCanvas));
    formJobListContainer.appendChild(rowBlock);
}

// Generation Factory Module: Appends nested project row form items blocks layouts context
function buildProjectFormInputRowBlock(values = { name: '', tech: '', details: '' }) {
    const elementId = 'project_' + Date.now() + Math.random().toString(36).substr(2, 4);
    const rowBlock = document.createElement('div');
    rowBlock.className = 'project-input-block';
    rowBlock.id = elementId;

    rowBlock.innerHTML = `
        <button type="button" class="btn-remove-node" onclick="deleteDynamicRowNode('${elementId}')">Delete</button>
        <input type="text" class="input-project-name" placeholder="Project Name" value="${values.name}">
        <input type="text" class="input-project-tech" placeholder="Technologies Stack List" value="${values.tech}">
        <textarea class="input-project-details" placeholder="Describe project challenges and technical implementation details...">${values.details}</textarea>
    `;

    rowBlock.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', liveProcessAndRenderCanvas));
    formProjectListContainer.appendChild(rowBlock);
}

// Global row cleanup element tool 
window.deleteDynamicRowNode = function(nodeId) {
    const node = document.getElementById(nodeId);
    if(node) {
        node.remove();
        liveProcessAndRenderCanvas();
    }
};

// Bind elements dynamic arrays builders trigger action controls buttons 
addJobInputBtn.addEventListener('click', () => { buildJobFormInputRowBlock(); liveProcessAndRenderCanvas(); });
addProjectInputBtn.addEventListener('click', () => { buildProjectFormInputRowBlock(); liveProcessAndRenderCanvas(); });

// Initialization from Local Storage
function initializeApp() {
    const savedTheme = localStorage.getItem('cv_live_selected_theme');
    if (savedTheme) {
        themeSelect.value = savedTheme;
        cvWrapper.className = "cv-paper " + savedTheme;
    }

    const savedData = localStorage.getItem('cv_live_data_package');
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            document.getElementById('fullName').value = parsedData.name || '';
            document.getElementById('contactInfo').value = parsedData.contact || '';
            summaryTextarea.value = parsedData.summary || '';
            document.getElementById('education').value = parsedData.education || '';
            document.getElementById('skills').value = parsedData.skills || '';
            
            if (parsedData.photo) {
                base64PhotoStringMemory = parsedData.photo;
            }

            if (parsedData.jobs && parsedData.jobs.length > 0) {
                parsedData.jobs.forEach(job => buildJobFormInputRowBlock(job));
            } else {
                buildJobFormInputRowBlock();
            }

            if (parsedData.projects && parsedData.projects.length > 0) {
                parsedData.projects.forEach(proj => buildProjectFormInputRowBlock(proj));
            } else {
                buildProjectFormInputRowBlock();
            }
        } catch (e) {
            console.error("Error parsing local storage data", e);
            buildJobFormInputRowBlock();
            buildProjectFormInputRowBlock();
        }
    } else {
        buildJobFormInputRowBlock();
        buildProjectFormInputRowBlock();
    }
    
    const text = summaryTextarea.value.trim();
    wordCountLabel.textContent = text === "" ? 0 : text.split(/\s+/).length;

    liveProcessAndRenderCanvas();
}

window.addEventListener('DOMContentLoaded', initializeApp);

// Button Listeners for Print and Reset
printCvBtn.addEventListener('click', () => {
    window.print();
});

clearDataBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset all data? This cannot be undone.")) {
        localStorage.removeItem('cv_live_data_package');
        localStorage.removeItem('cv_live_selected_theme');
        
        document.getElementById('cvForm').reset();
        base64PhotoStringMemory = "";
        
        formJobListContainer.innerHTML = "";
        formProjectListContainer.innerHTML = "";
        
        themeSelect.value = "theme-minimalist";
        cvWrapper.className = "cv-paper theme-minimalist";
        wordCountLabel.textContent = "0";
        
        buildJobFormInputRowBlock();
        buildProjectFormInputRowBlock();
        
        liveProcessAndRenderCanvas();
        if(storageStatus) {
            storageStatus.textContent = "Data Reset";
            setTimeout(() => { if(storageStatus.textContent === "Data Reset") storageStatus.textContent = ""; }, 2000);
        }
    }
});
