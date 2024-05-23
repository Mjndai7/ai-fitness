import AuthLayout from '~/layouts/auth'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import interactionPlugin from '@fullcalendar/interaction'
import timeGridPlugin from '@fullcalendar/timegrid'
import { Head } from '@inertiajs/react'

export default function calendar(props: any) {
  return (
    <AuthLayout>
      <Head title="Home" />

      <div className="my-8">
        <div className="flex justify-between items-center space-y-2 mb-5">
          <div>
            <h1 className="text-5xl font-semibold">Hello {props.user.firstName},</h1>
            <h3 className="text-xl">
              You can use this page to display information about your application.
            </h3>
          </div>
        </div>

        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin, timeGridPlugin]}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay',
          }}
          initialView="dayGridMonth"
          nowIndicator={true}
          editable={true}
          selectable={true}
          selectMirror={true}
          initialEvents={[{ title: 'nice event', start: new Date(), resourceId: 'a' }]}
        />
      </div>
    </AuthLayout>
  )
}
