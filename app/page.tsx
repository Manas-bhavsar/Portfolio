import { redirect } from 'next/navigation'

// Temporary redirect to /dev until the gate is built in T06.
export default function RootPage() {
    redirect('/dev')
}
