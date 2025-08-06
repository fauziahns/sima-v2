import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LucideIcon } from "lucide-react";
import { ReactNode, useState } from "react";

interface DialogProps {
  title: string;
  description?: string;
  button?: string;
  fields?: { id: string; label: string; placeholder?: string; isTag?: boolean }[];
  children?: (handleClose: () => void) => ReactNode;
  icon?: LucideIcon;
  label?: string;
  onOpen?: () => void;
  onClose?: () => void;
  buttonColor?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DialogDemo: React.FC<DialogProps> = ({
  title,
  description,
  button,
  fields = [],
  children,
  icon: Icon,
  label,
  onOpen,
  onClose,
  buttonColor,
  open,
  onOpenChange,
}) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  const isControlled = open !== undefined && onOpenChange !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);

  const isOpen = isControlled ? open : internalOpen;
  const setOpen = (val: boolean) => {
    if (isControlled) {
      onOpenChange?.(val);
    } else {
      setInternalOpen(val);
    }

    if (val && onOpen) onOpen();
    if (!val && onClose) onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={() => setOpen(true)}
          variant="outline"
          className={`flex items-center gap-2 flex-wrap px-3 py-2 ${buttonColor} bg-blue-950 text-white hover:scale-95`}
        >
          {Icon && <Icon className="w-5 h-5" />}
          <span>{label || button}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-w-full">
        <DialogHeader>
          <DialogTitle className="text-center md:text-left">{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-center md:text-left">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {fields.map((field) => (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-4 items-center gap-4">
              <Label htmlFor={field.id} className="text-left md:text-right">
                {field.label}
              </Label>
              <Input
                id={field.id}
                placeholder={field.placeholder}
                value={formData[field.id] || ""}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, [field.id]: e.target.value }))
                }
                className="md:col-span-3 col-span-1"
              />
            </div>
          ))}
          {typeof children === "function" ? children(() => setOpen(false)) : children}
        </div>
        <DialogFooter />
      </DialogContent>
    </Dialog>
  );
};

export default DialogDemo;
