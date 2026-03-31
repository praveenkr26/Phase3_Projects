// Navigation data
const projectsData = [
    {
        name: '🏠 Go Home',
        mainPath: '../index.html',
        subPath: '../index.html',
        icon: 'icon-home',
        id: 'home',
        isHome: true
    },
    {
        name: 'Simple Quiz',
        mainPath: 'SimpleQuiz/index.html',
        subPath: '../SimpleQuiz/index.html',
        icon: 'icon-quiz',
        id: 'quiz'
    },
    {
        name: 'Calculator',
        mainPath: 'Calculator/index.html',
        subPath: '../Calculator/index.html',
        icon: 'icon-calc',
        id: 'calculator'
    },
    {
        name: 'Quote of the Day',
        mainPath: 'QuoteOfTheDay/index.html',
        subPath: '../QuoteOfTheDay/index.html',
        icon: 'icon-quote',
        id: 'quote'
    },
    {
        name: 'Piano',
        mainPath: 'Piano/index.html',
        subPath: '../Piano/index.html',
        icon: 'icon-piano',
        id: 'piano'
    },
    {
        name: 'Simple To-Do',
        mainPath: 'SimpleToDo/index.html',
        subPath: '../SimpleToDo/index.html',
        icon: 'icon-todo',
        id: 'todo'
    },
    {
        name: 'Tip Calculator',
        mainPath: 'TipCalculator/index.html',
        subPath: '../TipCalculator/index.html',
        icon: 'icon-tip',
        id: 'tip'
    }
];

// Get correct paths based on current location
function getProjectPath(project) {
    const path = window.location.pathname.toLowerCase();
    // If we're in a subfolder (Calculator, QuoteOfTheDay, etc), use subPath
    if (path.includes('/calculator/') || path.includes('/quoteoftheday/') || 
        path.includes('/simpletodo/') || path.includes('/tipcalculator/') ||
        path.includes('/simplequiz/') || path.includes('/piano/')) {
        return project.subPath;
    }
    // Otherwise we're in main Projects folder
    return project.mainPath;
}

// Create projects array with correct paths
const projects = projectsData.map(p => ({
    ...p,
    path: getProjectPath(p)
}));

// Create navigation HTML
function createNavigation() {
    const navButton = document.createElement('button');
    navButton.className = 'float-nav-btn bounce';
    navButton.innerHTML = '⬆';
    navButton.setAttribute('title', 'Navigate to Projects');

    const overlay = document.createElement('div');
    overlay.className = 'nav-popup-overlay';

    const popup = document.createElement('div');
    popup.className = 'nav-popup';

    const header = document.createElement('div');
    header.className = 'nav-popup-header';
    header.textContent = '📂 Projects';

    const list = document.createElement('ul');
    list.className = 'nav-popup-list';

    // Get current page to mark as active
    const currentPage = getCurrentProjectId();

    projects.forEach(project => {
        const li = document.createElement('li');
        li.className = 'nav-popup-item';

        const link = document.createElement('a');
        link.href = project.path;
        link.className = 'nav-popup-link';
        if (project.id === currentPage) {
            link.classList.add('active');
        }

        const icon = document.createElement('span');
        icon.className = `nav-popup-icon ${project.icon}`;

        const text = document.createElement('span');
        text.className = 'nav-popup-text';
        text.textContent = project.name;

        link.appendChild(icon);
        link.appendChild(text);
        li.appendChild(link);
        list.appendChild(li);
    });

    popup.appendChild(header);
    popup.appendChild(list);

    // Events
    navButton.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleNavPopup();
    });

    overlay.addEventListener('click', closeNavPopup);
    popup.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    document.body.appendChild(navButton);
    document.body.appendChild(overlay);
    document.body.appendChild(popup);

    window.navElements = {
        button: navButton,
        overlay: overlay,
        popup: popup
    };
}

// Close when clicking on a link
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-popup-link')) {
        closeNavPopup();
    }
});

// Get current project ID from URL
function getCurrentProjectId() {
    const path = window.location.pathname.toLowerCase();
    
    // Check if at home/projects hub
    if ((path.includes('projects') && path.endsWith('/')) || 
        (path.includes('projects/index.html'))) {
        return 'home';
    }
    
    if (path.includes('calculator')) return 'calculator';
    if (path.includes('quoteoftheday')) return 'quote';
    if (path.includes('simpletodo')) return 'todo';
    if (path.includes('tipcalculator')) return 'tip';
    if (path.includes('simplequiz')) return 'quiz';
    if (path.includes('piano')) return 'piano';
    
    return null;
}

// Toggle popup
function toggleNavPopup() {
    if (window.navElements.popup.classList.contains('active')) {
        closeNavPopup();
    } else {
        openNavPopup();
    }
}

// Open popup
function openNavPopup() {
    window.navElements.button.classList.add('active');
    window.navElements.overlay.classList.add('active');
    window.navElements.popup.classList.add('active');
}

// Close popup
function closeNavPopup() {
    window.navElements.button.classList.remove('active');
    window.navElements.overlay.classList.remove('active');
    window.navElements.popup.classList.remove('active');
}

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeNavPopup();
    }
});

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createNavigation);
} else {
    createNavigation();
}