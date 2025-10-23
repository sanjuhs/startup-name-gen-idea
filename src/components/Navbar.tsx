import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-bold">🚀</span>
          <span className="text-xl font-semibold">
            YC Startup Name Generator
          </span>
        </div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="outline">ℹ️ Info</Button>
            </TooltipTrigger>
            <TooltipContent className="max-w-md">
              <p>
                • Press generate without any text in search bar to generate
                random startup names
              </p>
              <p>
                • For controlled name gen click the settings and change the
                options
              </p>
              <p>
                • For startups with specific starting letters, enter them and
                press generate
              </p>
              <p>
                • For startups with specific ending letters, enter them and
                press generate
              </p>
              <p>
                • Change the character limit to control the max length of
                startup names
              </p>
              <p>
                • Use the &quot;Start and End&quot; option to generate names
                with specific start and end characters
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </nav>
  );
}
