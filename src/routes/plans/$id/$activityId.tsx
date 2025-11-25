import { createFileRoute } from '@tanstack/react-router'

// Nested route for activities within plans

export const Route = createFileRoute('/plans/$id/$activityId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/plans/$id/$activityId"!</div>
}
