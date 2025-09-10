import { redirect } from "next/navigation"

export default function HomePage() {
  // Redirect to login for now - will update when we add auth logic
  redirect("/login")
}
