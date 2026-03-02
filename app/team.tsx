import type { Route } from "./+types/team";

async function fetchTeam(id: string) {
  return { name: "Team " + id };
}

export async function loader({ params }: Route.LoaderArgs) {
  let team = await fetchTeam(params.tid);
  return { name: team.name };
}

export default function Component(param: Route.ComponentProps) {
    console.log(param)
  return <h1>hi</h1>;
}