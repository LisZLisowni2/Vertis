import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader } from "./components/ui/card";
import { isServerAliveQuery } from "./queries/isServerAlive";

function App() {
  const { data, isPending, isError, error }  = useQuery(isServerAliveQuery)

  if (isPending) return <p>Is loading...</p>;
  if (isError) return <p>Error: {error.message}</p>

  return (
    <main className="flex justify-center items-center h-dvh">
      <Card className="w-xs text-center">
        <CardHeader>Server is healthy?</CardHeader>
        <CardContent>{data ? "YES" : "NO"}</CardContent>
      </Card>
    </main>
  );
}

export default App;
