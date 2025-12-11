import { resolve } from "path";

type Author = {
    id: number;
    firstName: string;
    lastName: string;
}

export async function Author({userId}: {userId: number}) {
    await new Promise((resolve) => setTimeout(resolve,1000));
    const response = await fetch(
        `https://dummyjson.com/users/${userId}`
    );
    const user: Author = await response.json();

    return (
        <div className="text-sm text-gray-500">
            Written by:{" "}
            <span className="font-semibold text-gray-700 hover:text-gray-900 transition-colors">{user.firstName} {user.lastName}</span>
        </div>
    )
}