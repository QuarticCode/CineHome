import { Label } from "../../ui/label";
import { Input } from "../../ui/input";
import Link from "next/link";
import { Button } from "../../ui/button";

export const CreateUserForm = () => {
  return (
    <form className="flex flex-col w-[400px] p-8 gap-8 bg-blue-900 rounded-2xl text-white">
      <Label className="flex flex-col items-start">
        <h3 className="text-lg">Admin Password</h3>
        <Input />
      </Label>
      <Label className="flex flex-col items-start">
        <h3 className="text-lg">Username</h3>
        <Input />
      </Label>
      <Label className="flex flex-col items-start">
        <h3 className="text-lg">Password</h3>
        <Input />
      </Label>
      <Link href={"#"}>
        <Button>Crear Usuario</Button>
      </Link>
    </form>
  );
};
