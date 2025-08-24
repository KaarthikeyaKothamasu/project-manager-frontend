// import React, { useState, useEffect } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import apiClient from '../services/api';

// const DashboardPage = () => {
//   const [projects, setProjects] = useState([]);
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const navigate = useNavigate();

//   // --- NEW --- State for the edit modal
//   const [editingProject, setEditingProject] = useState(null); // This will hold the project being edited
//   const [editTitle, setEditTitle] = useState('');
//   const [editDescription, setEditDescription] = useState('');

//   const fetchProjects = async (page = 1) => {
//     try {
//       const response = await apiClient.get(`/projects?page=${page}&limit=6`);
//       if (response.data && Array.isArray(response.data.projects)) {
//         setProjects(response.data.projects);
//         setTotalPages(response.data.totalPages);
//         setCurrentPage(response.data.currentPage);
//       } else {
//         console.error("Received unexpected data structure:", response.data);
//         toast.error('Received invalid data from server.');
//         setProjects([]);
//       }
//     } catch (error) {
//       toast.error('Failed to fetch projects.');
//       setProjects([]);
//     }
//   };

//   useEffect(() => {
//     fetchProjects(currentPage);
//   }, [currentPage]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     toast.info('You have been logged out.');
//     navigate('/login');
//   };

//   const handleCreateProject = async (e) => {
//     e.preventDefault();
//     if (!title) {
//       toast.warn('Project title is required.');
//       return;
//     }
//     try {
//       await apiClient.post('/projects', { title, description });
//       toast.success('Project created successfully!');
//       setTitle('');
//       setDescription('');
//       fetchProjects(1);
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Failed to create project.');
//     }
//   };

//   const handleDeleteProject = async (projectId) => {
//     if (window.confirm('Are you sure you want to delete this project and all its tasks?')) {
//       try {
//         await apiClient.delete(`/projects/${projectId}`);
//         toast.success('Project deleted successfully!');
//         fetchProjects(currentPage);
//       } catch (error) {
//         toast.error('Failed to delete project.');
//       }
//     }
//   };

//   // --- NEW --- Function to start the editing process
//   const handleStartEdit = (project) => {
//     setEditingProject(project);
//     setEditTitle(project.title);
//     setEditDescription(project.description || '');
//   };

//   // --- NEW --- Function to cancel editing
//   const handleCancelEdit = () => {
//     setEditingProject(null);
//   };

//   // --- NEW --- Function to submit the updated project
//   const handleUpdateProject = async (e) => {
//     e.preventDefault();
//     if (!editingProject) return;

//     try {
//       await apiClient.put(`/projects/${editingProject.id}`, {
//         title: editTitle,
//         description: editDescription,
//       });
//       toast.success('Project updated successfully!');
//       setEditingProject(null); // Close the modal
//       fetchProjects(currentPage); // Refresh the project list
//     } catch (error) {
//       toast.error(error.response?.data?.message || 'Failed to update project.');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100">
//       <nav /* ... existing nav bar ... */ >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-16">
//             <div className="flex-shrink-0 flex items-center text-2xl font-bold text-gray-800">
//               Project Dashboard
//             </div>
//             <div className="flex items-center">
//               <button
//                 onClick={handleLogout}
//                 className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>

//       <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
//         <div /* ... existing create project form ... */ >
//           <h2 className="text-2xl font-bold mb-4">Create a New Project</h2>
//           <form onSubmit={handleCreateProject}>
//             <div className="mb-4">
//               <label htmlFor="title" className="block text-gray-700 font-bold mb-2">Title</label>
//               <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" placeholder="My Awesome Project" />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Description</label>
//               <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" placeholder="A brief description" rows="3"></textarea>
//             </div>
//             <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//               Create Project
//             </button>
//           </form>
//         </div>

//         <div>
//           <h2 className="text-2xl font-bold mb-4">Your Projects</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {projects.length > 0 ? (
//               projects.map((project) => (
//                 <div key={project.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between">
//                   <div>
//                     <h3 className="text-xl font-bold mb-2">{project.title}</h3>
//                     <p className="text-gray-600 mb-4 whitespace-pre-wrap">{project.description}</p>
//                   </div>
//                   <div className="flex justify-between items-center mt-4 border-t pt-4">
//                     <Link to={`/project/${project.id}`} className="text-blue-500 hover:underline font-semibold">
//                       View Tasks →
//                     </Link>
//                     <div className="flex gap-2">
//                        {/* --- NEW --- Edit button */}
//                       <button onClick={() => handleStartEdit(project)} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md hover:bg-gray-200 text-sm font-semibold">
//                         Edit
//                       </button>
//                       <button onClick={() => handleDeleteProject(project.id)} className="bg-red-100 text-red-600 px-3 py-1 rounded-md hover:bg-red-200 text-sm font-semibold">
//                         Delete
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p>You don't have any projects yet. Create one above!</p>
//             )}
//           </div>
//         </div>
        
//         <div /* ... existing pagination controls ... */ >
//             <div className="flex justify-center items-center mt-8">
//                 <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l disabled:opacity-50">
//                     Previous
//                 </button>
//                 <div className="px-4 py-2 bg-white text-gray-700">
//                     Page {currentPage} of {totalPages}
//                 </div>
//                 <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r disabled:opacity-50">
//                     Next
//                 </button>
//             </div>
//         </div>
//       </main>

//       {/* --- NEW --- The Edit Project Modal */}
//       {editingProject && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//           <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
//             <h2 className="text-2xl font-bold mb-4">Edit Project</h2>
//             <form onSubmit={handleUpdateProject}>
//               <div className="mb-4">
//                 <label htmlFor="edit-title" className="block text-gray-700 font-bold mb-2">Title</label>
//                 <input type="text" id="edit-title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
//               </div>
//               <div className="mb-6">
//                 <label htmlFor="edit-description" className="block text-gray-700 font-bold mb-2">Description</label>
//                 <textarea id="edit-description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" rows="4"></textarea>
//               </div>
//               <div className="flex justify-end gap-4">
//                 <button type="button" onClick={handleCancelEdit} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
//                   Cancel
//                 </button>
//                 <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//                   Save Changes
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DashboardPage;




import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import apiClient from '../services/api';

const DashboardPage = () => {
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  const [editingProject, setEditingProject] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const fetchProjects = async (page = 1) => {
    try {
      const response = await apiClient.get(`/projects?page=${page}&limit=6`);
      if (response.data && Array.isArray(response.data.projects)) {
        setProjects(response.data.projects);
        setTotalPages(response.data.totalPages);
        setCurrentPage(response.data.currentPage);
      } else {
        console.error("Received unexpected data structure:", response.data);
        toast.error('Received invalid data from server.');
        setProjects([]);
      }
    } catch (error) {
      toast.error('Failed to fetch projects.');
      setProjects([]);
    }
  };

  useEffect(() => {
    fetchProjects(currentPage);
  }, [currentPage]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    toast.info('You have been logged out.');
    navigate('/login');
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!title) {
      toast.warn('Project title is required.');
      return;
    }
    try {
      await apiClient.post('/projects', { title, description });
      toast.success('Project created successfully!');
      setTitle('');
      setDescription('');
      fetchProjects(1);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create project.');
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project and all its tasks?')) {
      try {
        await apiClient.delete(`/projects/${projectId}`);
        toast.success('Project deleted successfully!');
        fetchProjects(currentPage);
      } catch (error) {
        toast.error('Failed to delete project.');
      }
    }
  };

  const handleStartEdit = (project) => {
    setEditingProject(project);
    setEditTitle(project.title);
    setEditDescription(project.description || '');
  };

  const handleCancelEdit = () => {
    setEditingProject(null);
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    if (!editingProject) return;

    try {
      await apiClient.put(`/projects/${editingProject.id}`, {
        title: editTitle,
        description: editDescription,
      });
      toast.success('Project updated successfully!');
      setEditingProject(null);
      fetchProjects(currentPage);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update project.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex-shrink-0 flex items-center text-2xl font-bold text-gray-800">
              Project Dashboard
            </div>
            <div className="flex items-center">
              <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600">
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-2xl font-bold mb-4">Create a New Project</h2>
          <form onSubmit={handleCreateProject}>
            <div className="mb-4">
              <label htmlFor="title" className="block text-gray-700 font-bold mb-2">Title</label>
              <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" placeholder="My Awesome Project" />
            </div>
            <div className="mb-4">
              <label htmlFor="description" className="block text-gray-700 font-bold mb-2">Description</label>
              <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" placeholder="A brief description" rows="3"></textarea>
            </div>
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Create Project
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-4">Your Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.length > 0 ? (
              projects.map((project) => (
                <div key={project.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-600 mb-4 whitespace-pre-wrap">{project.description}</p>
                  </div>
                  <div className="flex justify-between items-center mt-4 border-t pt-4">
                    <Link to={`/project/${project.id}`} className="text-blue-500 hover:underline font-semibold">
                      View Tasks →
                    </Link>
                    <div className="flex gap-2">
                      <button onClick={() => handleStartEdit(project)} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-md hover:bg-gray-200 text-sm font-semibold">
                        Edit
                      </button>
                      <button onClick={() => handleDeleteProject(project.id)} className="bg-red-100 text-red-600 px-3 py-1 rounded-md hover:bg-red-200 text-sm font-semibold">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>You don't have any projects yet. Create one above!</p>
            )}
          </div>
        </div>
        
        <div className="flex justify-center items-center mt-8">
            <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-l disabled:opacity-50">
                Previous
            </button>
            <div className="px-4 py-2 bg-white text-gray-700">
                Page {currentPage} of {totalPages}
            </div>
            <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r disabled:opacity-50">
                Next
            </button>
        </div>
      </main>

      {editingProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Edit Project</h2>
            <form onSubmit={handleUpdateProject}>
              <div className="mb-4">
                <label htmlFor="edit-title" className="block text-gray-700 font-bold mb-2">Title</label>
                <input type="text" id="edit-title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
              </div>
              <div className="mb-6">
                <label htmlFor="edit-description" className="block text-gray-700 font-bold mb-2">Description</label>
                <textarea id="edit-description" value={editDescription} onChange={(e) => setEditDescription(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" rows="4"></textarea>
              </div>
              <div className="flex justify-end gap-4">
                <button type="button" onClick={handleCancelEdit} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
                  Cancel
                </button>
                <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;