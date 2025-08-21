"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  const [apiResponse, setApiResponse] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const testApi = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/hello")
      const data = await response.json()
      setApiResponse(data)
    } catch (error) {
      console.error("Error fetching API:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="container mx-auto p-8">
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>Sample API Test</CardTitle>
          <CardDescription>Test the /api/hello endpoint that returns "hello" as data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button onClick={testApi} disabled={loading} className="w-full">
            {loading ? "Loading..." : "Test API"}
          </Button>

          {apiResponse && (
            <div className="p-4 bg-muted rounded-lg">
              <h3 className="font-semibold mb-2">API Response:</h3>
              <pre className="text-sm overflow-auto">{JSON.stringify(apiResponse, null, 2)}</pre>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  )
}
