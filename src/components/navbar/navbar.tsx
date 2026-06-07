import Link from "next/link"
import { Button } from "../ui/button"
export default function Navbar() {
    return (
        <>
            <header className="p-5 m-0.5 border-b border-foreground">
                <nav className="flex gap-3 text-foreground">
                    <Button className="font-bold select-none" variant={"ghost"}> DB Assignment</Button>
                    <Link href={"/"}><Button variant={"link"} className="text-foreground">Home</Button></Link>
                    <Link href={"forms"}><Button variant={"link"} className="text-foreground">Forms</Button></Link>
                </nav>
            </header>
        </>
    )
}