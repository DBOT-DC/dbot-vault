"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center font-bold text-white">
                DB
              </div>
              <span className="font-bold text-xl">DBOT</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Dashboard</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Components</a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Docs</a>
              <Button variant="gradient" size="sm">Launch App</Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-[#8B5CF6] text-[#8B5CF6]">Design System v1.0</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
            DBOT Component Library
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Cyberpunk robotic Shiba Inu powered ecosystem for Dogechain. 
            Built with Electric Purple (#8B5CF6) and Cyan (#06B6D4) accents.
          </p>
        </div>

        {/* Color Palette */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Color Palette</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="w-full h-20 rounded-lg bg-[#8B5CF6] mb-3"></div>
                <p className="font-medium">Electric Purple</p>
                <p className="text-sm text-muted-foreground">#8B5CF6</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="w-full h-20 rounded-lg bg-[#06B6D4] mb-3"></div>
                <p className="font-medium">Cyan/Teal</p>
                <p className="text-sm text-muted-foreground">#06B6D4</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="w-full h-20 rounded-lg bg-[#F59E0B] mb-3"></div>
                <p className="font-medium">Gold Accent</p>
                <p className="text-sm text-muted-foreground">#F59E0B</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="w-full h-20 rounded-lg bg-[#10B981] mb-3"></div>
                <p className="font-medium">Success Green</p>
                <p className="text-sm text-muted-foreground">#10B981</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Buttons */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Buttons</h2>
          <Card>
            <CardContent className="p-6 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-3">Variants</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="default">Default</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="gradient">Gradient</Button>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-3">Sizes</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button size="sm">Small</Button>
                  <Button size="default">Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon">🔮</Button>
                </div>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground mb-3">States</p>
                <div className="flex flex-wrap gap-3">
                  <Button>Normal</Button>
                  <Button disabled>Disabled</Button>
                  <Button loading>Loading...</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cards */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Cards</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Card</CardTitle>
                <CardDescription>Standard card component</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  This is the card content area. Supports any child elements.
                </p>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button size="sm" variant="gradient">Action</Button>
                <Button size="sm" variant="outline">Cancel</Button>
              </CardFooter>
            </Card>
            <Card className="border-[#8B5CF6]/50">
              <CardHeader>
                <Badge variant="gradient" className="w-fit mb-2">Featured</Badge>
                <CardTitle>Highlighted Card</CardTitle>
                <CardDescription>With accent border</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Special styling for featured content or important sections.
                </p>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant="gradient">Learn More</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Stats Card</CardTitle>
                <CardDescription>With progress indicator</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Voting Power</span>
                    <span className="text-[#8B5CF6]">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Participation</span>
                    <span className="text-[#06B6D4]">45%</span>
                  </div>
                  <Progress value={45} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Badges */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Badges</h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-3">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="gradient">Gradient</Badge>
                <Badge className="bg-[#10B981] text-white">Custom Green</Badge>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Avatars */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Avatars</h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <Avatar size="sm">
                  <AvatarImage src="https://api.dicebear.com/7.x/shapes/svg?seed=dbot" />
                  <AvatarFallback>DB</AvatarFallback>
                </Avatar>
                <Avatar size="default">
                  <AvatarImage src="https://api.dicebear.com/7.x/shapes/svg?seed=agent" />
                  <AvatarFallback>AG</AvatarFallback>
                </Avatar>
                <Avatar size="lg">
                  <AvatarImage src="https://api.dicebear.com/7.x/shapes/svg?seed=governance" />
                  <AvatarFallback>GV</AvatarFallback>
                </Avatar>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Loading States */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Loading States</h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-wrap gap-4">
                <Skeleton className="h-8 w-8 rounded-full" />
                <Skeleton className="h-8 w-32" />
                <Skeleton className="h-8 w-24" />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Gradient Text */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Typography</h2>
          <Card>
            <CardContent className="p-6 space-y-4">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                Gradient Heading 1
              </h1>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                Gradient Heading 2
              </h2>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#06B6D4] bg-clip-text text-transparent">
                Gradient Heading 3
              </h3>
            </CardContent>
          </Card>
        </section>

        {/* Logo Variants */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Logo Variants</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-8 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center font-bold text-2xl text-white mb-4">
                  DB
                </div>
                <p className="text-sm text-muted-foreground">Default Gradient</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 flex flex-col items-center justify-center bg-[#0F0F23]">
                <div className="w-16 h-16 rounded-xl bg-[#8B5CF6] flex items-center justify-center font-bold text-2xl text-white mb-4 glow-purple">
                  DB
                </div>
                <p className="text-sm text-muted-foreground">Glow Effect</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#06B6D4] flex items-center justify-center font-bold text-2xl text-white mb-4">
                  DB
                </div>
                <p className="text-sm text-muted-foreground">Circular</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-8 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-xl bg-white/10 border-2 border-[#8B5CF6] flex items-center justify-center font-bold text-2xl text-[#8B5CF6] mb-4">
                  DB
                </div>
                <p className="text-sm text-muted-foreground">Outlined</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border pt-8 text-center text-muted-foreground">
          <p>🐶⛓️ DBOT Design System — Built for Dogechain Ecosystem</p>
          <p className="text-sm mt-2">Colors: #8B5CF6 (Purple) • #06B6D4 (Cyan) • #F59E0B (Gold)</p>
        </footer>
      </main>

      <style>{`
        .glow-purple {
          box-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
        }
      `}</style>
    </div>
  )
}
