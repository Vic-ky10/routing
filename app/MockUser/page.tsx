type MockUser = {
  id: number;
  name: string;
  avatar: string;
};

export default async function MockUsers() {
  const res = await fetch(
    "https://6905a675ee3d0d14c13336cc.mockapi.io/profile",
  );
  if (!res.ok) throw new Error("Failed to fetch users");
  const users: MockUser[] = await res.json();

  return (
    <div className="grid grid-cols-4 gap-4 py-10">
      {users.map((user) => (
        <div
          key={user.id}
          className="p-4 bg-white shadow-md rounded-lg text-gray-700"
        >
          <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full mb-2" />
          <div>{user.name}</div>
        </div>
      ))}
    </div>
  );
}
