'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SplineDemo() {
  return (
    <main className="min-h-screen bg-black">
      <div className="container mx-auto py-8">
        <Link href="/">
          <Button variant="ghost" className="text-white mb-8 gap-2">
            <MoveRight className="w-4 h-4 rotate-180" /> Volver al inicio
          </Button>
        </Link>
      </div>
      <Card className="w-full h-[600px] bg-black/[0.96] relative overflow-hidden border-0 rounded-none">
        <Spotlight
          className="-top-40 left-0 md:left-60 md:-top-20"
          fill="white"
        />

        <div className="flex h-full flex-col md:flex-row">
          <div className="flex-1 p-8 md:p-16 relative z-10 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
              Aprende de forma interactiva
            </h1>
            <p className="mt-4 text-neutral-300 max-w-lg text-lg">
              Sumérgete en experiencias 3D que transforman tu aprendizaje.
              MentorMind lleva la mentoría al siguiente nivel con tecnología
              inmersiva.
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                className="gap-4 rounded-full"
                variant="secondary"
              >
                Comenzar ahora <MoveRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex-1 relative min-h-[300px]">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </Card>
    </main>
  );
}
