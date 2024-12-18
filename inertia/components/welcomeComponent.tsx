import { Button } from "~/components/ui/button"

interface WelcomeComponentProps {
  onGetStarted: () => void
}

export function WelcomeComponent({ onGetStarted }: WelcomeComponentProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="max-w-2xl text-center">
        <img
          src="/placeholder.svg?height=300&width=400"
          alt="Exercise Illustration"
          width={400}
          height={300}
          className="mb-8 rounded-lg shadow-lg"
        />
        <h1 className="text-4xl font-bold mb-4">Welcome to Your Fitness Journey!</h1>
        <p className="text-xl mb-8">
          Get ready to embark on a transformative experience. Let's start by understanding your fitness goals and activities.
        </p>
        <Button onClick={onGetStarted} size="lg">
          Get Started
        </Button>
      </div>
    </div>
  )
}

