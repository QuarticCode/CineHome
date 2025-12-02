import { AccessForm } from "@/src/components/forms/access/access-form";

export default function Page() {
  return (
    <section className="flex flex-col min-h-screen gap-8 justify-center items-center">
      <h1 className="text-3xl">Access Section</h1>
      <AccessForm />
    </section>
  );
}
