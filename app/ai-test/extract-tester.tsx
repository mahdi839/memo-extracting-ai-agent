"use client";
import { useActionState } from "react";
import { Loader2, ScanText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { extractMemoAction, type ExtractState } from "./actions";

const initialState: ExtractState = {};

export default function ExtractTester() {
  const [state, formAction, pending] = useActionState(extractMemoAction, initialState);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Test memo extraction</CardTitle>
        <CardDescription>Upload a memo image and see what Gemini reads.</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <form action={formAction} className="flex flex-col gap-3 sm:flex-row">
          <Input name="image" type="file" accept="image/*" required className="bg-white" />
          <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="animate-spin" /> : <ScanText />}
            {pending ? "Reading..." : "Read memo"}
          </Button>
        </form>
        {state.error && (
          <p className="text-sm font-medium text-destructive">{state.error}</p>
        )}

        {state.result && (
          <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs">
            {JSON.stringify(state.result, null, 2)}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}