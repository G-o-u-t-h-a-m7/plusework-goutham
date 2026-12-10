import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const About = () => {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        About
      </h1>
      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">
            Student Management System
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 leading-relaxed">
          A full-stack MERN application for managing student profiles, departments,
          role-based access, and AI-assisted Q&amp;A.
        </CardContent>
      </Card>
    </div>
  );
};

export default About;
