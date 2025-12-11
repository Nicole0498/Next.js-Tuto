import { Card } from "@/app/components/card";
import Link from "next/link";

export default function ArchivedNotification(){
    return (
        <Card>
            <div>Archived Notification Page</div>
            <div>
                <Link href="/complex-dashboard">Default</Link>
            </div>
        </Card>
    );
}