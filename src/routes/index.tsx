import { useEffect, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Teams,
})

function Teams() {
  const [allTeams, setAllTeams] = useState<any[]>([])

  useEffect(() => {
    fetch('https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/teams')
      .then(response => response.json())
      .then(data => {
        const teams = data.sports[0].leagues[0].teams.map((team: any) => team.team)
        setAllTeams(teams)
      })
  }, []);


  return (
    <>
      {allTeams.map((team, index) => (
        <div key={index}>
          <img src={team.logos[0].href} alt={team.displayName} width="50" />
          <Link
            to="/team/$teamId"
            params={{ teamId: team.id }}
          >
            {team.displayName}
          </Link>
        </div>
      ))}
    </>
  )
}

export default Teams
