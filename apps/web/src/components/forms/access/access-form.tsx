import { Label } from "../../ui/label"
import { Input } from "../../ui/input"
import Link from "next/link"
import { Button } from "../../ui/button"

export const AccessForm = () => {
    return (
        <form className="flex flex-col w-[400px] p-8 gap-8 bg-blue-900 rounded-2xl text-white">
            <Label className="flex flex-col items-start">
                <h3 className="text-lg">Username</h3> 
                <Input />
            </Label>
            <Label className="flex flex-col items-start">
                <h3 className="text-lg">Password</h3> 
                <Input />
            </Label>
            <section className="flex flex-row justify-center items-center gap-8">
                <Button>Iniciar Sesion</Button>
                <Link href={"/user/create"}>
                    <Button>Crear Usuario</Button>
                </Link>
            </section>
        </form>
    )
}