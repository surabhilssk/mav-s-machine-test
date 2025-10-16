import { useMemo } from "react";
import { Layout } from "@/components/Layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { Users, FolderKanban, TrendingUp, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const { users, projects } = useData();
  const { user } = useAuth();

  const stats = useMemo(() => {
    const activeUsers = users.filter((u) => u.status === "active").length;
    const activeProjects = projects.filter((p) => p.status === "active").length;
    const completedProjects = projects.filter(
      (p) => p.status === "completed"
    ).length;
    const avgProgress =
      projects.reduce((acc, p) => acc + p.progress, 0) / projects.length;

    return {
      totalUsers: users.length,
      activeUsers,
      totalProjects: projects.length,
      activeProjects,
      completedProjects,
      avgProgress: Math.round(avgProgress),
    };
  }, [users, projects]);

  const recentProjects = useMemo(() => {
    return [...projects]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 5);
  }, [projects]);

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      description: `${stats.activeUsers} active`,
      icon: Users,
    },
    {
      title: "Total Projects",
      value: stats.totalProjects,
      description: `${stats.activeProjects} in progress`,
      icon: FolderKanban,
    },
    {
      title: "Completed",
      value: stats.completedProjects,
      description: "Projects finished",
      icon: TrendingUp,
    },
    {
      title: "Avg Progress",
      value: `${stats.avgProgress}%`,
      description: "Overall completion",
      icon: Activity,
    },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold capitalize">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your projects today.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className={"size-5 text-primary"} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Recent Projects</CardTitle>
            <CardDescription>Your latest project activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {recentProjects.map((project) => (
                <div key={project.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {project.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="hidden sm:block text-sm font-medium">
                        {project.progress}%
                      </span>
                      <Badge
                        variant={
                          project.status === "active"
                            ? "default"
                            : project.status === "completed"
                            ? "secondary"
                            : "outline"
                        }
                        className="ml-2 px-4 py-2"
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
};

export default Dashboard;
