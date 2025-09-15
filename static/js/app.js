function fetchProjects() {
    const projectsList = document.getElementById('projectsList');
    projectsList.innerHTML = 'Loading...';
    axiosInstance.get('mini-projects/')
        .then(response => {
            const projects = response.data;
            let html = '<ul>';
            projects.forEach(p => {
                html += `<li>${p.title} - ${p.status} - Due: ${p.due_date}</li>`;
            });
            html += '</ul>';
            projectsList.innerHTML = html;
        })
        .catch(error => {
            projectsList.innerHTML = 'Failed to load projects.';
        });
}


function login(username, password) {
    axios.post('http://localhost:8000/api/auth/token/', {
        username: username,
        password: password
    })
    .then(response => {
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        alert('Logged in!');
    })
    .catch(error => {
        alert('Invalid credentials');
    });
}
