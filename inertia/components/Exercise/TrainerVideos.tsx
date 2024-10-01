/* eslint-disable unicorn/filename-case */
import { Video } from 'lucide-react'

export default function TrainerVideos() {
  const videos = [
    { id: 1, title: '10-Minute Ab Workout', trainer: 'John Doe' },
    { id: 2, title: 'Full Body HIIT', trainer: 'Jane Smith' },
    { id: 3, title: 'Yoga for Beginners', trainer: 'Mike Johnson' },
  ]

  return (
    <div className="h-full p-6 text-white ">
      <div className="flex items-center mb-4">
        <Video className="w-8 h-8 mr-2" />
        <h2 className="text-2xl font-bold">Trainer Videos</h2>
      </div>
      <div className="space-y-3">
        {videos.map((video) => (
          <div
            key={video.id}
            className="flex justify-between items-center bg-white bg-opacity-20 rounded-lg p-3"
          >
            <span className="font-semibold">{video.title}</span>
            <span className="text-sm">{video.trainer}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
