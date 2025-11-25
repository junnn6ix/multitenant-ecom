import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
// import { useEffect } from "react";

export default function Home() {
  return (
    <div className="dmSans">
      <div className="p-4 flex flex-col gap-y-4 w-[70vw] mx-auto">
        <div className="">
          <Button variant={"elevated"}>I am a Button</Button>
        </div>
        <Input placeholder="I am an input" />
        <Progress value={50} />
        <Textarea placeholder="I am a textarea" />
        <Checkbox />
      </div>
    </div>
  );
}
