import { Search } from "lucide-react"
import { Input } from "../ui/input"

export const SearchInput = () => {
    return (
        <div className="flex flex-row gap-2 justify-center items-center">
            <Input />
            <Search/>
        </div>
    )
}