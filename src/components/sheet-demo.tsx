import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ReactNode } from "react";

interface SheetProps {
    fields?: { 
        id: string; 
        label: string; 
        type?: string;
        defaultValue?: string; 
        placeholder?: string; 
      }[];
    button: string;
    title: string;
    description?: string;
    children?: ReactNode; 
}

const SheetDemo: React.FC<SheetProps> =({fields = [], button, title, description, children}) => {
    return (
        <Sheet>
          <SheetTrigger asChild>
            <Button className="bg-blue-950 hover:bg-slate-100 hover:text-black hover:scale-95">{button}</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{title}</SheetTitle>
              <SheetDescription>
                {description}
              </SheetDescription>
            </SheetHeader>
            <div className="grid gap-4 py-4">
                {fields.map((field) => (
                    <div key={field.id} className="grid grid-cols-5 items-center gap-4">
                    <Label htmlFor={field.id} className="text-left col-span-2">
                        {field.label}
                    </Label>
                    <Input 
                        id={field.id} 
                        type={field.type || "text"}
                        defaultValue={field.defaultValue || ""} 
                        placeholder={field.placeholder} 
                        className="col-span-3" 
                    />
                    </div>
                ))}
                {children}
              </div>
            <SheetFooter>
              <SheetClose asChild>
                <Button type="submit" className="bg-[#24548B] hover:bg-[#2D5C90]">Save</Button>
              </SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )
}

export default SheetDemo
