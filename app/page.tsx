import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="max-w-[1000px] mx-auto py-12 px-4 flex flex-col items-center">
      {/* Hero Image */}
      <div className="relative w-full max-w-[600px] mb-8">
        <Image
          src="/hero.svg"
          alt="Duolingo Hero"
          width={600}
          height={600}
          className="w-full h-auto"
        />
      </div>

      {/* Get Started Button */}
      <Link href="/courses">
        <Button variant="primary" size="lg" className="text-lg px-8 py-6">
          GET STARTED
        </Button>
      </Link>
    </div>
  )
}
