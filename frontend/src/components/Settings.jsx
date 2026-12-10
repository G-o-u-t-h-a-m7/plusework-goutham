import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Settings = () => {
  return (
    <div className="flex flex-col gap-4 max-w-2xl">
      <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
        Settings
      </h1>
      <Card className="border-slate-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">
            Session &amp; Security
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 leading-relaxed">
          Your session is authenticated via an HTTP-only cookie and automatically
          restored when you refresh the page. Use Logout in the top bar to end
          your session.
        </CardContent>
      </Card>
    </div>
  );
};

export default Settings;
