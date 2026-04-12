import Layout from "../components/Layout";

export default function Dashboard() {
  return (
    <Layout>
      <h2 className="text-3xl text-purple-500 mb-6">Dashboard</h2>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3>Total Events</h3>
          <p className="text-2xl font-bold">12</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl">
          <h3>Total Users</h3>
          <p className="text-2xl font-bold">50</p>
        </div>

        <div className="bg-gray-800 p-6 rounded-xl">
          <h3>Tickets Sold</h3>
          <p className="text-2xl font-bold">120</p>
        </div>
      </div>
    </Layout>
  );
}