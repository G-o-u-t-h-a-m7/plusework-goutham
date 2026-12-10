import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Help = () => {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Help
      </h1>
      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">Quick Guide</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 flex flex-col gap-2 leading-relaxed">
          <p>
            Use <strong>Students</strong> to browse and search student records.
            Admin accounts can also add, edit, and remove entries.
          </p>
          <p>
            Use <strong>AI Assistant</strong> for quick questions and{" "}
            <strong>Profile</strong> to check your account details.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Help;
