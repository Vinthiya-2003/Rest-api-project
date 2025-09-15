const axiosInstance = axios.create({
    baseURL: 'http://localhost:8000/api/',
    headers: {
        'Content-Type': 'application/json',
    }
});

// Request interceptor
axiosInstance.interceptors.request.use(config => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// Response interceptor
axiosInstance.interceptors.response.use(response => {
    console.log('Response:', response);
    return response;
}, error => {
    console.error('Error:', error.response || error.message);
    alert('An error occurred');
    return Promise.reject(error);
});


axiosInstance.get('mini-projects/', {
    params: {
        status: 'inprogress',
        priority: 'high',
        due_date: '2025-09-30'
    }
})
.then(response => {
    console.log(response.data);
})
.catch(error => {
    console.error(error);
});

document.getElementById('projectForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const data = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        priority: document.getElementById('priority').value,
        due_date: document.getElementById('due_date').value,
        assigned_to: 1  // Example trainee ID
    };

    axiosInstance.post('mini-projects/', data)
        .then(response => {
            alert('Project added!');
            fetchProjects();
        })
        .catch(error => {
            alert('Failed to add project');
        });
});

function deleteProject(projectId) {
    if (confirm('Are you sure you want to delete this project?')) {
        axiosInstance.delete(`mini-projects/${projectId}/`)
            .then(response => {
                alert('Project deleted!');
                fetchProjects();
            })
            .catch(error => {
                alert('Error deleting project.');
            });
    }
}

html += `<button onclick="deleteProject(${p.id})" class="bg-red-500 text-white px-2 py-1 rounded">Delete</button>`;


axiosInstance.interceptors.request.use(config => {
    const token = localStorage.getItem('access_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});


axiosInstance.interceptors.response.use(response => {
    console.log('Response data:', response.data);
    return response;
}, error => {
    console.error('Error:', error.response || error.message);
    return Promise.reject(error);
});


let cancelToken;

function fetchProjects() {
    if (cancelToken) {
        cancelToken.cancel('Operation canceled due to new request.');
    }
    cancelToken = axios.CancelToken.source();

    axiosInstance.get('mini-projects/', {
        cancelToken: cancelToken.token
    })
    .then(response => {
        console.log(response.data);
    })
    .catch(thrown => {
        if (axios.isCancel(thrown)) {
            console.log('Request canceled', thrown.message);
        } else {
            console.error('Error', thrown);
        }
    });
}
