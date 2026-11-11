import { profile } from './data/profile.js'

export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center px-5">
      <h1 className="text-center text-4xl font-extrabold tracking-tight">{profile.siteTitle}</h1>
    </main>
  )
}
