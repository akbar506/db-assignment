"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"

export default function Forms() {
    const [name, setName] = useState("")
    const [id, setId] = useState("")
    const [email, setEmail] = useState("")
    const [age, setAge] = useState<number | "">("")
    const [gender, setGender] = useState("")
    const [degree, setDegree] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        setIsSubmitting(true);
        e.preventDefault();
        const response = await fetch("/api/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                id,
                email,
                age,
                gender,
                degree
            })
        });
        setIsSubmitting(false);
        if (response?.ok) {
            alert("User added successfully");
            setName("");
            setId("");
            setEmail("");
            setAge("");
            setGender("");
            setDegree("");
        } else {
            alert("Failed to add user");
        }
    }
    return (
        <>
            <main className=" mt-1 p-10 flex justify-center">
                <form className="w-4/12 space-y-4" onSubmit={handleSubmit}>
                    <h1 className="font-bold text-2xl mb-3">Add User</h1>
                    <Input
                        placeholder="Enter name"
                        className="h-10"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <Input
                        placeholder="Enter id"
                        className="h-10"
                        required
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                    />
                    <Input
                        placeholder="Enter email"
                        className="h-10"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input
                        placeholder="Enter age"
                        className="h-10"
                        type="number"
                        required
                        value={age}
                        max={100}
                        onChange={(e) => setAge(e.target.value ? parseInt(e.target.value) : "")}
                    />
                    <Select
                        value={gender}
                        onValueChange={setGender}
                    >
                        <SelectTrigger className=" w-full h-10">
                            <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent className="">
                            <SelectGroup>
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <Input
                        placeholder="Enter degree"
                        className="h-10"
                        required
                        value={degree}
                        onChange={(e) => setDegree(e.target.value)}
                    />
                    <Button className="w-full h-9 cursor-pointer" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit"}
                    </Button>
                </form>
            </main>
        </>
    )
}