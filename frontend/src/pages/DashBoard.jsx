import { Link } from "react-router-dom";
import { ArrowRight, Bot, User, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const DashBoard = ({ user }) => {
  const quickLinks = [
    {
      to: "/students",
      title: "Students Directory",
      description:
        user?.role === "admin"
          ? "View, add, edit, and remove student records."
          : "Browse the student directory and departments.",
      icon: Users,
    },
    {
      to: "/profile",
      title: "My Profile",
      description: "Review your account details, department, and role.",
      icon: User,
    },
    {
      to: "/ai",
      title: "AI Assistant",
      description: "Ask quick study or administrative questions.",
      icon: Bot,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Welcome{user?.name ? `, ${user.name}` : ""}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Signed in as <span className="font-medium capitalize">{user?.role || "student"}</span>
          {user?.department ? ` · ${user.department}` : ""}.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.to} to={item.to} className="group">
              <Card className="h-full border-slate-200 transition-colors group-hover:border-slate-400">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                      <Icon className="h-4 w-4" />
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
                  </div>
                  <CardTitle className="pt-2 text-base font-medium">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-xs leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default DashBoard;
