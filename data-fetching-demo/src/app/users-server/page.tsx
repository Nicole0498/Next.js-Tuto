import { resolve } from "path";


type User = {
    id: number;
    firstName: string;
    lastName: string;
    username : string;
    age: number;
    gender: string;
    email: string;
    phone: string;
};

export default async function UsersServer() {
    await new Promise((resolve) => setTimeout(resolve,2000))//for loading delay

    const response = await fetch("https://dummyjson.com/users?limit=10&skip=5&select=firstName,lastName,email,phone");

    const data = await response.json(); // dummyjson is return object not array that why we need to change array

    const users: User[] = data.users;// array map.
    
    return (
    <ul className="space-y-4 p-4">
      {users.map((user) => (// array
        <li
          key={user.id}
          className="p-4 bg-white shadow-md rounded-lg text-gray-700"
        >
          <div className="font-bold">{user.firstName}</div>
          <div className="text-sm">
            <div>Username: {user.username}</div>
            <div>Email: {user.email}</div>
            <div>Phone: {user.phone}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}