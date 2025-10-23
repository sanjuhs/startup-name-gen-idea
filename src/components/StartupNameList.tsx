"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { initModel, generateName } from "@/lib/startupNameGenerator";

interface GeneratedName {
  name: string;
  description: string; // Consider using a more specific type if possible
}

export function StartupNameList() {
  //   const [generatedNames, setGeneratedNames] = useState([]);
  const [generatedNames, setGeneratedNames] = useState<GeneratedName[]>([]);

  useEffect(() => {
    initModel();
  }, []);

  const generateNames = async () => {
    const names = [];
    for (let i = 0; i < 5; i++) {
      const name = await generateName("");
      const response = await fetch("/api/generate-description", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startupName: name }),
      });
      const { description } = await response.json();
      names.push({ name, description });
    }
    setGeneratedNames(names);
  };

  return (
    <div className="container mx-auto mt-16">
      <h2 className="text-2xl font-bold mb-4">Generated Startup Names</h2>
      <button onClick={generateNames} className="mb-4">
        Generate Names
      </button>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {generatedNames.map((startup, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{startup.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{startup.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
