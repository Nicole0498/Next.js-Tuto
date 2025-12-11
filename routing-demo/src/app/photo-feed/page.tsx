import Image from "next/image";
import wonders from "./wonders";
import Link from "next/link";

export default function Home() {
    return (
        <main className="container mx-auto">
            <h1 className="font-bold text-center text-3xl my-4">New Wonders of World</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {wonders.map(({ id, name, src}) => (
                    <Link key={id} href={`/photo-feed/${id}`}>
                        <Image src={src} alt={name} 
                        className="w-full object-cover aspect-square"/>
                    </Link>
                ))}
            </div>
        </main>
    );
}