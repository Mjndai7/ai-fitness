export default function ServerError(props: { error: any }) {
  return (
    <>
      <div className="container">
        <div className="title">Server Error</div>

        <span>{props.error.message}</span>
      </div>
    </>
  )
}
// export default function ErrorPage({ status }) {
//   const title = {
//     503: '503: Service Unavailable',
//     500: '500: Server Error',
//     404: '404: Page Not Found',
//     403: '403: Forbidden',
//   }[status]

//   const description = {
//     503: 'Sorry, we are doing some maintenance. Please check back soon.',
//     500: 'Whoops, something went wrong on our servers.',
//     404: 'Sorry, the page you are looking for could not be found.',
//     403: 'Sorry, you are forbidden from accessing this page.',
//   }[status]

//   return (
//     <div>
//       <H1>{title}</H1>
//       <div>{description}</div>
//     </div>
//   )
// }
