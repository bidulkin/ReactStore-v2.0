import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center px-4">
        <BookOpen className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
        <h1 className="text-4xl font-bold mb-4">Книгу не знайдено</h1>
        <p className="text-muted-foreground mb-8 text-lg">На жаль, книга з таким ID не існує в нашому каталозі</p>
        <div className="flex gap-4 justify-center">
          <Button asChild>
            <Link href="/catalog">Переглянути каталог</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">На головну</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
