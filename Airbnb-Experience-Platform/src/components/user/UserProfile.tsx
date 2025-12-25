type User = {
  id: number;
  name: string;
  email: string;
  wishlistPropertyIds?: number[];
};

type UserProfileProps = {
  user?: User | null;
};

export default function UserProfile({ user }: UserProfileProps) {
  if (!user) {
    return <div className="card">No user.</div>;
  }

  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p className="muted">{user.email}</p>

      <div style={{ marginTop: 12 }}>
        <h3>Wishlist</h3>
        <p className="muted">
          {user.wishlistPropertyIds?.length ?? 0} saved properties
        </p>
      </div>
    </div>
  );
}
