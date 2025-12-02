import { CreateUserForm } from "@/src/components/forms/access/create-user-form";

export default function Page() {
  return (
    <section className="flex flex-col min-h-screen gap-8 justify-center items-center">
      <h1 className="text-3xl">Create User Section</h1>
      <CreateUserForm />
    </section>
  );
}
