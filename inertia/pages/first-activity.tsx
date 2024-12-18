import { useState } from 'react'
import { Head } from '@inertiajs/react'
import { submitActivity } from '~/lib/api'
import { toast } from "~/components/ui/use-toast"
import { WelcomeComponent } from '~/components/welcomeComponent'
import { ActivityForm } from '~/components/ActivityForm'


interface FormData {
  category: 'diet' | 'exercise' | 'calories'
  details: string
  meta: string
}

export default function FirstActivity() {
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = async (data: FormData) => {
    try {
      await submitActivity(data)
      toast({
        title: "Activity Submitted",
        description: "Your activity has been recorded successfully.",
      })
      setShowForm(false) // Hide form after successful submission
    } catch (error) {
      console.error('Error submitting activity:', error)
      toast({
        title: "Error",
        description: "Failed to submit activity. Please try again.",
        variant: "destructive",
      })
    }
  }

  return (
    <>
      <Head title="First Activity" />
      <div className="min-h-screen bg-gradient-to-b from-blue-100 to-green-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {!showForm ? (
            <WelcomeComponent onGetStarted={() => setShowForm(true)} />
          ) : (
            <ActivityForm onSubmit={handleSubmit} />
          )}
        </div>
      </div>
    </>
  )
}
