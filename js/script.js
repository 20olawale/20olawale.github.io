function showMessage() {
    alert("Welcome to my about me website! I am Olaniyan Olawale, Matric number BU23CSC1018, a 300L Computer Science student.");
}

function showProjectDetails(project) {
    let title = '';
    let description = '';

    if(project === 'calculator') {
        title = 'Scientific Calculator';
        description = 'This is a Python & Tkinter calculator. It can solve arithmetic, geometry, quadratic equations, and simultaneous equations.';
    } else if(project === 'blog') {
        title = 'Blog Website';
        description = 'A Django-based blog website where users can create posts, comment, and the admin can manage the content.';
    } else if(project === 'alarm') {
        title = 'Clock & Alarm App';
        description = 'A Tkinter clock with an alarm system and dark mode functionality.';
    }

    document.getElementById('modalTitle').innerText = title;
    document.getElementById('modalDescription').innerText = description;
    document.getElementById('projectModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('projectModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('projectModal');
    if(event.target === modal) {
        modal.style.display = 'none';
    }
}
