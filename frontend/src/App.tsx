import { Button } from "./components/ui/button"
import { Card, CardContent, CardHeader } from "./components/ui/card"

function App() {
  return (
    <main className="flex justify-center items-center h-dvh">
      <Card className="w-xs text-center">
        <CardHeader>Server is on?</CardHeader>
        <CardContent>
          <Button>Test</Button>
        </CardContent>
      </Card>
    </main>
  )
}

export default App
