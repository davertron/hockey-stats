import { createFileRoute } from '@tanstack/react-router'
import { ErrorComponent } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'

async function fetchTeam(id: string) {
  return fetch(`http://site.api.espn.com/apis/site/v2/sports/hockey/nhl/teams/${id}`)
    .then(res => res.json())
    .then(data => data.team);
}

function TeamErrorComponent({ error }: ErrorComponentProps) {
  return <ErrorComponent error={error} />
}

export const Route = createFileRoute('/team/$teamId')({
  loader: async ({ params: { teamId } }) => fetchTeam(teamId),
  component: Team,
  errorComponent: TeamErrorComponent,
  notFoundComponent: () => {
    return <p>Team not found</p>
  },
})

function Team() {
  const team = Route.useLoaderData()
  console.log(team);

  return <div>
    <img src={team.logos[0].href} alt={team.displayName} width={100} />
    <div>
      {team.displayName}
    </div>
    <div>
      Record: {team.record.items[0].summary}
    </div>
  </div>
}
