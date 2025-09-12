import ProjectManager from "./components/ProjectManager";
import UnselectedProject from "./components/UnselectedProject";
import CreateProjectForm from "./components/CreateProjectForm.jsx";
import ProjectDetails from "./components/ProjectDetails.jsx";
import { useState } from "react";

const TEST_PROJECTS = [
  {
    id: "1",
    title: "Learn the Basics",
    description: "Start learning React from the basics.",
    dueDate: new Date(),
    tasks: [
      {
          id: "1.1",
          text: "React Components"
      },
      {
          id: "1.2",
          text: "React State Management"
      },
    ]
  },
  {
    id: "2",
    title: "React Practice Projects",
    description: "Test your knowledge with some practice projects.",
    dueDate: new Date(),
    tasks: [
      {
        id: "2.1",
        text: "Project Manager"
      },
    ]
  }
]

function App() {
  // @type [Project[], (projects: Project[]) => void]
  const [ projects, setProjects ] = useState(TEST_PROJECTS);
  const [ selectedProject, setSelectedProject ] = useState(null);
  const [ createProject, setCreateProject ] = useState(false);

  const handleCreateProject = (title, description, dueDate) => {
    setProjects(oldProjects => [ ...oldProjects, {
      id: Math.random().toString(),
      title,
      description,
      dueDate: "string" === typeof dueDate ? new Date(dueDate) : dueDate,
      tasks: []
    } ]);
    setCreateProject(false);
  };

  const handleCancelCreateProject = () => {
    setCreateProject(false);
  };

  const handleTasksUpdated = (projectId, tasks) => {
    setProjects(oldProjects => oldProjects.map(project => {
      if (project.id === projectId) {
        return { ...project, tasks };
      }
      return project;
    }));
  };

  return (
    <main className="h-screen my-8 flex gap-8">
      {/* Project List */}
      <ProjectManager
        projects={projects}
        requestNewProject={() => setCreateProject(true)}
        onProjectSelected={setSelectedProject}
      />

      {/* Content Section */}
      <section className="mt-24 text-center w-2/3">
        {!createProject && selectedProject === null && <UnselectedProject requestNewProject={() => setCreateProject(true)} />}
        {!createProject && selectedProject !== null && <ProjectDetails project={projects[selectedProject]} onTasksUpdated={handleTasksUpdated}/>}

        {createProject && <CreateProjectForm
          onCreateProject={handleCreateProject}
          onCancelCreateProject={handleCancelCreateProject}
        />}
      </section>
    </main>
  );
}

export default App;

/**
 * Represents a task within a project
 * @typedef {Object} Task
 * @property {string} id - Unique identifier for the task (generated using Math.random())
 * @property {string} text - The task description or content
 */

/**
 * Represents a project containing multiple tasks
 * @typedef {Object} Project
 * @property {string} id - Unique identifier for the project (generated using Math.random())
 * @property {string} title - The name of the project
 * @property {string} description - A brief description of the project
 * @property {Date} dueDate - The date when the project is due
 * @property {Task[]} tasks - Array of tasks belonging to this project
 */
