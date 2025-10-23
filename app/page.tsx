"use client";

import { useState } from "react";
import SpinningWheel from "@/components/SpinningWheel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { X } from "lucide-react";

export default function Page() {
  const [wheelData, setWheelData] = useState([
    "Video Games",
    "Basketball",
    "Karaoke",
    "Swimming",
    "Art Class",
    "Reading",
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSpinComplete = (selectedOption: string, index: number) => {
    console.log(`Wheel landed on: ${selectedOption} (index: ${index})`);
    // You can add custom logic here when the spin completes
  };

  const handleAddItem = () => {
    if (inputValue.trim() && !wheelData.includes(inputValue.trim())) {
      setWheelData([...wheelData, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddItem();
    }
  };

  const handleDeleteItem = (index: number) => {
    setWheelData(wheelData.filter((_, i) => i !== index));
  };

  return (
    <main
      className="min-h-screen py-8"
      style={{ background: "radial-gradient(circle, #4c0b7b 0%, #000 100%)" }}
    >
      <div className="container mx-auto max-w-4xl px-4">
        <h1 className="text-8xl font-bold text-center mb-8 italic text-white">
          GAME OLYMPIAD
        </h1>

        <div className="flex flex-row w-full items-start justify-between">
          {/* Spinning Wheel */}
          {wheelData.length > 1 && (
            <SpinningWheel
              data={wheelData}
              onSpinComplete={handleSpinComplete}
              size="large"
            />
          )}

          {wheelData.length < 2 && (
            <div className="text-center py-12">
              <p className="text-gray-500">
                Add some options above to start spinning!
              </p>
            </div>
          )}

          {/* Wheel Data Manager */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Manage Wheel Options</CardTitle>
            </CardHeader>
            <CardContent>
              {/* Add new item input */}
              <div className="flex gap-2 mb-4">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Enter a new option and press Enter"
                  className="flex-1"
                />
                <Button onClick={handleAddItem} disabled={!inputValue.trim()}>
                  Add
                </Button>
              </div>

              {/* List of current items */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Current Options ({wheelData.length}):
                </h3>
                {wheelData.length === 0 ? (
                  <p className="text-gray-500 text-sm">
                    No options added yet. Add some to spin the wheel!
                  </p>
                ) : (
                  <div className="grid gap-2">
                    {wheelData.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-gray-50 p-2 rounded-md"
                      >
                        <span className="text-sm">{item}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteItem(index)}
                          className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
