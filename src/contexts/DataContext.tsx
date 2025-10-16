import React, { createContext, useContext, useState, useCallback } from "react";
import type { UserRole } from "./AuthContext";

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "inactive";
  createdAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "completed" | "on-hold";
  progress: number;
  assignedTo: string[];
  createdAt: string;
  dueDate: string;
}

interface DataContextType {
  users: UserData[];
  projects: Project[];
  isLoading: boolean;
  addUser: (user: Omit<UserData, "id" | "createdAt">) => Promise<void>;
  updateUser: (id: string, user: Partial<UserData>) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  addProject: (project: Omit<Project, "id" | "createdAt">) => Promise<void>;
  updateProject: (id: string, project: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const mockUsers: UserData[] = [
  {
    id: "1",
    name: "Ajay Daniel",
    email: "ajay@gmail.com",
    role: "admin",
    status: "active",
    createdAt: "15-01-2025",
  },
  {
    id: "2",
    name: "Vishnu Kumar",
    email: "vishnu@gmail.com",
    role: "manager",
    status: "active",
    createdAt: "20-02-2025",
  },
  {
    id: "3",
    name: "Farhan Ali",
    email: "farhan@gmail.com",
    role: "user",
    status: "active",
    createdAt: "10-03-2025",
  },
];

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    description: "Complete overhaul of company website",
    status: "active",
    progress: 65,
    assignedTo: ["1", "2"],
    createdAt: "10-01-2025",
    dueDate: "30-06-2025",
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "New iOS and Android app",
    status: "active",
    progress: 40,
    assignedTo: ["2", "3"],
    createdAt: "15-02-2025",
    dueDate: "15-08-2025",
  },
  {
    id: "3",
    name: "Marketing Campaign",
    description: "Q2 marketing initiatives",
    status: "completed",
    progress: 100,
    assignedTo: ["1"],
    createdAt: "05-01-2025",
    dueDate: "30-04-2025",
  },
];

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [users, setUsers] = useState<UserData[]>(mockUsers);
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [isLoading, setIsLoading] = useState(false);

  const addUser = useCallback(
    async (user: Omit<UserData, "id" | "createdAt">) => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newUser: UserData = {
        ...user,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString().split("T")[0],
      };

      setUsers((prev) => [...prev, newUser]);
      setIsLoading(false);
    },
    []
  );

  const updateUser = useCallback(
    async (id: string, updatedUser: Partial<UserData>) => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      setUsers((prev) =>
        prev.map((user) =>
          user.id === id ? { ...user, ...updatedUser } : user
        )
      );
      setIsLoading(false);
    },
    []
  );

  const deleteUser = useCallback(async (id: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setUsers((prev) => prev.filter((user) => user.id !== id));
    setIsLoading(false);
  }, []);

  const addProject = useCallback(
    async (project: Omit<Project, "id" | "createdAt">) => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newProject: Project = {
        ...project,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString().split("T")[0],
      };

      setProjects((prev) => [...prev, newProject]);
      setIsLoading(false);
    },
    []
  );

  const updateProject = useCallback(
    async (id: string, updatedProject: Partial<Project>) => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      setProjects((prev) =>
        prev.map((project) =>
          project.id === id ? { ...project, ...updatedProject } : project
        )
      );
      setIsLoading(false);
    },
    []
  );

  const deleteProject = useCallback(async (id: string) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    setProjects((prev) => prev.filter((project) => project.id !== id));
    setIsLoading(false);
  }, []);

  return (
    <DataContext.Provider
      value={{
        users,
        projects,
        isLoading,
        addUser,
        updateUser,
        deleteUser,
        addProject,
        updateProject,
        deleteProject,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
};
