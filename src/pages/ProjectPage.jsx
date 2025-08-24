
// import React, { useState, useEffect, useCallback } from 'react';
// import { useParams, Link, useNavigate } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import apiClient from '../services/api';

// const ProjectPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [project, setProject] = useState(null);
//   const [tasks, setTasks] = useState([]);
//   const [newTaskTitle, setNewTaskTitle] = useState('');
//   const [newTaskStatus, setNewTaskStatus] = useState('todo');
//   const [editingTask, setEditingTask] = useState(null);
//   const [editTaskTitle, setEditTaskTitle] = useState('');

//   // --- NEW --- State for the filter dropdown
//   const [statusFilter, setStatusFilter] = useState('all');

//   const fetchData = useCallback(async () => {
//     try {
//       const projectRes = await apiClient.get(`/projects/${id}`);
//       setProject(projectRes.data);

//       // --- UPDATED --- Include status filter in the API call
//       const tasksUrl = statusFilter === 'all'
//         ? `/tasks/projects/${id}`
//         : `/tasks/projects/${id}?status=${statusFilter}`;
      
//       const tasksRes = await apiClient.get(tasksUrl);
//       setTasks(tasksRes.data);
//     } catch (error) {
//       toast.error('Failed to fetch project data. It may have been deleted.');
//       navigate('/dashboard');
//     }
//   }, [id, navigate, statusFilter]); // --- UPDATED --- Re-run when statusFilter changes

//   useEffect(() => {
//     fetchData();
//   }, [fetchData]);

//   // All handler functions (handleAddTask, handleStatusChange, etc.) remain the same
//   const handleAddTask = async (e) => {
//     e.preventDefault();
//     if (!newTaskTitle.trim()) { toast.warn('Task title cannot be empty.'); return; }
//     try {
//       await apiClient.post(`/tasks/projects/${id}`, { title: newTaskTitle, status: newTaskStatus });
//       toast.success('Task added!');
//       setNewTaskTitle('');
//       setNewTaskStatus('todo');
//       fetchData();
//     } catch (error) { toast.error(error.response?.data?.message || 'Failed to add task.'); }
//   };
//   const handleStatusChange = async (taskId, newStatus) => {
//     const originalTask = tasks.find(t => t.id === taskId);
//     if (!originalTask) return;
//     try {
//       await apiClient.put(`/tasks/${taskId}`, { title: originalTask.title, description: originalTask.description || '', status: newStatus });
//       toast.success(`Task moved to ${newStatus}`);
//       fetchData();
//     } catch (error) { toast.error('Failed to update task status.'); }
//   };
//   const handleDeleteTask = async (taskId) => {
//     if (window.confirm('Are you sure you want to delete this task?')) {
//       try {
//         await apiClient.delete(`/tasks/${taskId}`);
//         toast.info('Task deleted.');
//         fetchData();
//       } catch (error) { toast.error('Failed to delete task.'); }
//     }
//   };
//   const handleStartEditTask = (task) => {
//     setEditingTask(task);
//     setEditTaskTitle(task.title);
//   };
//   const handleCancelEditTask = () => { setEditingTask(null); };
//   const handleUpdateTask = async (e) => {
//     e.preventDefault();
//     if (!editingTask) return;
//     try {
//       await apiClient.put(`/tasks/${editingTask.id}`, { title: editTaskTitle, description: editingTask.description || '', status: editingTask.status });
//       toast.success('Task updated successfully!');
//       setEditingTask(null);
//       fetchData();
//     } catch (error) { toast.error(error.response?.data?.message || 'Failed to update task.'); }
//   };

//   if (!project) { return <div className="text-center mt-10">Loading project...</div>; }

//   const todoTasks = tasks.filter(task => task.status === 'todo');
//   const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
//   const doneTasks = tasks.filter(task => task.status === 'done');

//   return (
//     <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
//       <div className="max-w-7xl mx-auto">
//         <Link to="/dashboard" className="text-blue-500 hover:underline mb-4 inline-block">&larr; Back to Dashboard</Link>
//         <h1 className="text-4xl font-bold text-gray-800">{project.title}</h1>
//         <p className="text-lg text-gray-600 mt-2 mb-6">{project.description}</p>

//         <div className="bg-white p-4 rounded-lg shadow-md mb-8">
//           <h2 className="text-xl font-bold mb-3">Add a New Task</h2>
//           <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-4">
//             <input type="text" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} placeholder="Enter new task title" className="flex-grow shadow appearance-none border rounded py-2 px-3 text-gray-700"/>
//             <select value={newTaskStatus} onChange={(e) => setNewTaskStatus(e.target.value)} className="shadow appearance-none border rounded py-2 px-3 text-gray-700">
//               <option value="todo">To Do</option>
//               <option value="in-progress">In Progress</option>
//               <option value="done">Done</option>
//             </select>
//             <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
//               Add Task
//             </button>
//           </form>
//         </div>

//         {/* --- NEW --- Filter Dropdown */}
//         <div className="mb-6 flex justify-end">
//           <div className="flex items-center gap-2">
//             <label htmlFor="status-filter" className="font-semibold text-gray-700">Filter by status:</label>
//             <select
//               id="status-filter"
//               value={statusFilter}
//               onChange={(e) => setStatusFilter(e.target.value)}
//               className="shadow-sm border rounded py-2 px-3 text-gray-700"
//             >
//               <option value="all">All</option>
//               <option value="todo">To Do</option>
//               <option value="in-progress">In Progress</option>
//               <option value="done">Done</option>
//             </select>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           <div className="bg-gray-200 p-4 rounded-lg">
//             <h3 className="font-bold text-lg mb-3 text-gray-700">To Do</h3>
//             {todoTasks.map(task => (<TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} onStartEdit={handleStartEditTask} />))}
//           </div>
//           <div className="bg-yellow-100 p-4 rounded-lg">
//             <h3 className="font-bold text-lg mb-3 text-yellow-800">In Progress</h3>
//             {inProgressTasks.map(task => (<TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} onStartEdit={handleStartEditTask} />))}
//           </div>
//           <div className="bg-green-100 p-4 rounded-lg">
//             <h3 className="font-bold text-lg mb-3 text-green-800">Done</h3>
//             {doneTasks.map(task => (<TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} onStartEdit={handleStartEditTask} />))}
//           </div>
//         </div>
//       </div>
      
//       {editingTask && ( /* ... existing edit task modal ... */
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
//           <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
//             <h2 className="text-2xl font-bold mb-4">Edit Task</h2>
//             <form onSubmit={handleUpdateTask}>
//               <div className="mb-6">
//                 <label htmlFor="edit-task-title" className="block text-gray-700 font-bold mb-2">Task Title</label>
//                 <input type="text" id="edit-task-title" value={editTaskTitle} onChange={(e) => setEditTaskTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
//               </div>
//               <div className="flex justify-end gap-4">
//                 <button type="button" onClick={handleCancelEditTask} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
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

// const TaskCard = ({ task, onStatusChange, onDelete, onStartEdit }) => (
//   <div className="bg-white p-3 rounded-md shadow-sm mb-3">
//     <p className="font-semibold mb-2">{task.title}</p>
//     <div className="flex justify-between items-center">
//       <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)} className="text-sm border-gray-300 rounded-md">
//         <option value="todo">To Do</option>
//         <option value="in-progress">In Progress</option>
//         <option value="done">Done</option>
//       </select>
//       <div className="flex gap-2">
//         <button onClick={() => onStartEdit(task)} className="text-gray-500 hover:text-gray-800 text-sm font-semibold">
//           Edit
//         </button>
//         <button onClick={() => onDelete(task.id)} className="text-red-500 hover:text-red-700 text-sm font-semibold">
//           Delete
//         </button>
//       </div>
//     </div>
//   </div>
// );

// export default ProjectPage;



import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import apiClient from '../services/api';

const ProjectPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskStatus, setNewTaskStatus] = useState('todo');
  const [editingTask, setEditingTask] = useState(null);
  const [editTaskTitle, setEditTaskTitle] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchData = useCallback(async () => {
    try {
      const projectRes = await apiClient.get(`/projects/${id}`);
      setProject(projectRes.data);

      const tasksUrl = statusFilter === 'all'
        ? `/tasks/projects/${id}`
        : `/tasks/projects/${id}?status=${statusFilter}`;
      
      const tasksRes = await apiClient.get(tasksUrl);
      setTasks(tasksRes.data);
    } catch (error) {
      toast.error('Failed to fetch project data. It may have been deleted.');
      navigate('/dashboard');
    }
  }, [id, navigate, statusFilter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // All handler functions remain the same
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) { toast.warn('Task title cannot be empty.'); return; }
    try {
      await apiClient.post(`/tasks/projects/${id}`, { title: newTaskTitle, status: newTaskStatus });
      toast.success('Task added!');
      setNewTaskTitle('');
      setNewTaskStatus('todo');
      fetchData();
    } catch (error) { toast.error(error.response?.data?.message || 'Failed to add task.'); }
  };
  const handleStatusChange = async (taskId, newStatus) => {
    const originalTask = tasks.find(t => t.id === taskId);
    if (!originalTask) return;
    try {
      await apiClient.put(`/tasks/${taskId}`, { title: originalTask.title, description: originalTask.description || '', status: newStatus });
      toast.success(`Task moved to ${newStatus}`);
      fetchData();
    } catch (error) { toast.error('Failed to update task status.'); }
  };
  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await apiClient.delete(`/tasks/${taskId}`);
        toast.info('Task deleted.');
        fetchData();
      } catch (error) { toast.error('Failed to delete task.'); }
    }
  };
  const handleStartEditTask = (task) => {
    setEditingTask(task);
    setEditTaskTitle(task.title);
  };
  const handleCancelEditTask = () => { setEditingTask(null); };
  const handleUpdateTask = async (e) => {
    e.preventDefault();
    if (!editingTask) return;
    try {
      await apiClient.put(`/tasks/${editingTask.id}`, { title: editTaskTitle, description: editingTask.description || '', status: editingTask.status });
      toast.success('Task updated successfully!');
      setEditingTask(null);
      fetchData();
    } catch (error) { toast.error(error.response?.data?.message || 'Failed to update task.'); }
  };

  if (!project) { return <div className="text-center mt-10">Loading project...</div>; }

  const todoTasks = tasks.filter(task => task.status === 'todo');
  const inProgressTasks = tasks.filter(task => task.status === 'in-progress');
  const doneTasks = tasks.filter(task => task.status === 'done');

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Link to="/dashboard" className="text-blue-500 hover:underline mb-4 inline-block">&larr; Back to Dashboard</Link>
        <h1 className="text-4xl font-bold text-gray-800">{project.title}</h1>
        <p className="text-lg text-gray-600 mt-2 mb-6">{project.description}</p>

        <div className="bg-white p-4 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-bold mb-3">Add a New Task</h2>
          <form onSubmit={handleAddTask} className="flex flex-col sm:flex-row gap-4">
            <input type="text" value={newTaskTitle} onChange={(e) => setNewTaskTitle(e.target.value)} placeholder="Enter new task title" className="flex-grow shadow appearance-none border rounded py-2 px-3 text-gray-700"/>
            <select value={newTaskStatus} onChange={(e) => setNewTaskStatus(e.target.value)} className="shadow appearance-none border rounded py-2 px-3 text-gray-700">
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
              Add Task
            </button>
          </form>
        </div>

        <div className="mb-6 flex justify-end">
          <div className="flex items-center gap-2">
            <label htmlFor="status-filter" className="font-semibold text-gray-700">Filter by status:</label>
            <select id="status-filter" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="shadow-sm border rounded py-2 px-3 text-gray-700">
              <option value="all">All</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
        </div>

        {/* --- UPDATED --- Conditionally rendered task columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(statusFilter === 'all' || statusFilter === 'todo') && (
            <div className="bg-gray-200 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-3 text-gray-700">To Do</h3>
              {todoTasks.map(task => (<TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} onStartEdit={handleStartEditTask} />))}
            </div>
          )}
          
          {(statusFilter === 'all' || statusFilter === 'in-progress') && (
            <div className="bg-yellow-100 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-3 text-yellow-800">In Progress</h3>
              {inProgressTasks.map(task => (<TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} onStartEdit={handleStartEditTask} />))}
            </div>
          )}

          {(statusFilter === 'all' || statusFilter === 'done') && (
            <div className="bg-green-100 p-4 rounded-lg">
              <h3 className="font-bold text-lg mb-3 text-green-800">Done</h3>
              {doneTasks.map(task => (<TaskCard key={task.id} task={task} onStatusChange={handleStatusChange} onDelete={handleDeleteTask} onStartEdit={handleStartEditTask} />))}
            </div>
          )}
        </div>
      </div>
      
      {editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">Edit Task</h2>
            <form onSubmit={handleUpdateTask}>
              <div className="mb-6">
                <label htmlFor="edit-task-title" className="block text-gray-700 font-bold mb-2">Task Title</label>
                <input type="text" id="edit-task-title" value={editTaskTitle} onChange={(e) => setEditTaskTitle(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700" />
              </div>
              <div className="flex justify-end gap-4">
                <button type="button" onClick={handleCancelEditTask} className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded">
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

const TaskCard = ({ task, onStatusChange, onDelete, onStartEdit }) => (
  <div className="bg-white p-3 rounded-md shadow-sm mb-3">
    <p className="font-semibold mb-2">{task.title}</p>
    <div className="flex justify-between items-center">
      <select value={task.status} onChange={(e) => onStatusChange(task.id, e.target.value)} className="text-sm border-gray-300 rounded-md">
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <div className="flex gap-2">
        <button onClick={() => onStartEdit(task)} className="text-gray-500 hover:text-gray-800 text-sm font-semibold">
          Edit
        </button>
        <button onClick={() => onDelete(task.id)} className="text-red-500 hover:text-red-700 text-sm font-semibold">
          Delete
        </button>
      </div>
    </div>
  </div>
);

export default ProjectPage;