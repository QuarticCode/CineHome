import { SearchInput } from "./searchInput"

export const Navbar = () => {
    return (
        <nav className="flex flex-row justify-between p-4 bg-blue-900 text-white">
            <h1 className="text-3xl font-bold">CineHome</h1>
            <div className="flex flex-row gap-4">
                <h3 className="text-xl">Home</h3>
                <h3 className="text-xl">Series</h3>
                <h3 className="text-xl">Cuenta</h3>
            </div>
            <SearchInput />
        </nav>
    )
}