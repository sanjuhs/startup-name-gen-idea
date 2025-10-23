import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <div className="container mx-auto mt-16 text-center ">
      <Image
        src="/img/logo_plain.png"
        alt="Startup Name Generator Logo"
        width={300}
        height={100}
        className="mx-auto mb-8 rounded-sm"
      />
      <h1 className="text-4xl font-bold mb-4">
        Generate Your Perfect Startup Name
      </h1>
      <p className="text-xl mb-8">
        Unleash creativity with AI-powered startup name generation! 🎉
      </p>
      <div className="flex justify-center items-center space-x-4 mb-4">
        <Input className="w-64" placeholder="Enter keywords (optional)" />
        <Button size="lg">🚀 Generate</Button>
      </div>
      <p className="text-sm text-gray-600">
        Tip: Leave the input empty for random names, or enter keywords for
        targeted results!
      </p>
    </div>
  );
}
