
export default async function UserProfile({params} : any) {
    const {id} = await params
  return (
    <div>
      <h1>User Profile</h1>
      <p>This is the profile page.</p>
      <span className="p-2 rounded bg-amber-400">{id}</span>
    </div>
  );
}
