import { Space_Grotesk } from "next/font/google";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
// import { Button } from "@/components/ui/button";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-space-grotesk",
});

interface NavbarItem {
  href: string;
  children: React.ReactNode;
}

interface Props {
  items: NavbarItem[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const NavbarSideBar = ({ items, open, onOpenChange }: Props) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="p-0 transition-none">
        <SheetHeader className="p-4 border-b">
          <div className="flex items-center">
            <SheetTitle className="">
              <Link
                href="/"
                className={`${spaceGrotesk.className} text-xl flex items-center tracking-tight`}>
                .eNearby
              </Link>
            </SheetTitle>
          </div>
        </SheetHeader>

        <ScrollArea className="flex flex-col overflow-y-auto h-full pb-2">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center w-full font-medium text-base text-left p-4 hover:bg-black hover:text-white transition-all"
              onClick={() => onOpenChange(false)}>
              {item.children}
            </Link>
          ))}

          <div className="border-t ">
            <Link
              href="/sign-in"
              className="flex items-center w-full font-medium text-base text-left p-4 hover:bg-black hover:text-white transition-all"
              onClick={() => onOpenChange(false)}>
              Login
            </Link>
            <Link
              href="/sign-up"
              className="flex items-center w-full font-medium text-base text-left p-4 hover:bg-black hover:text-white transition-all"
              onClick={() => onOpenChange(false)}>
              Start Selling
            </Link>
          </div>
        </ScrollArea>

        {/* <div className="flex flex-col items-center pb-12 bg-black">
          <Button
            asChild
            variant="secondary"
            className="border-l-0 border-t border-b-0 border-r-0 bg-white w-full h-24 rounded-none hover:bg-pink-400 transition-colors text-base">
            <Link href="/sign-in">Login</Link>
          </Button>
          <Button
            asChild
            className="border-l-0 border-t border-b-0 border-r-0 bg-black w-full h-24 rounded-none text-base hover:bg-pink-400 hover:text-black transition-colors ">
            <Link href="/sign-up">Start Selling</Link>
          </Button>
        </div> */}

        <span className="p-4 text-sm font-medium text-gray-600">
          &copy;2025 eNearby ecomms.
        </span>
      </SheetContent>
    </Sheet>
  );
};
