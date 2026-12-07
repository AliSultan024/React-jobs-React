import {Route,createBrowserRouter,createRoutesFromElements,RouterProvider} from 'react-router-dom'
import HomePage from './Pages/HomePage';
import MainLayout from './Layouts/MainLayout';
import JobsPage from './Pages/JobsPage'
import NotFoundPage from './Pages/NotFoundPage';
import JobPage,{jobLoader} from './Pages/JobPage';
import AddJobPage from './Pages/AddJobPage';
import EditJobPage from './Pages/EditJobPage';



const App = () => {

  // add new job
  const addJob = async (newJob) => {
    const res = await fetch('/api/jobs',{
      method: 'POST',
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(newJob)
    });
    return;
  };
  //Delet a job
  const deleteJob = async (id)=> {
    const res = await fetch(`/api/jobs/${id}`,{
      
      method:'DELETE'
      
      })
      return;
  };

  const updateJob = async (Job) => {
    const res = await fetch(`/api/jobs/${Job.id}`,{
      method: 'PUT',
      headers:{
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(Job)
    });
    return;
  };

  const router = createBrowserRouter(
    createRoutesFromElements(
      
      <Route path='/' element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path='/jobs' element={<JobsPage  />} />
        <Route  path='/jobs/:id' element={<JobPage deleteJob={deleteJob} />} loader={jobLoader} />
        <Route path='*' element={<NotFoundPage  />} />
        <Route path='/add-job' element={<AddJobPage addJobSubmit={addJob} />} />
        <Route  path='/edit-job/:id' element={<EditJobPage updateJobSubmit={updateJob}  />} loader={jobLoader} />
  
      </Route>
        
    )
    
  );

  return <RouterProvider router={router} />
  
}

export default App


    