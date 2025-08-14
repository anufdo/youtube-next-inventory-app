export default function Home() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Welcome to YouTube Inventory App</h1>
      <p className="mt-4 text-lg">
        This app helps you manage your YouTube inventory efficiently.
      </p>
      <table className="min-w-full mt-8">
        <thead>
          <tr className="bg-gray-100">
            <th className="py-2 px-4 text-left">Video Title</th>
            <th className="py-2 px-4 text-left">Status</th>
            <th className="py-2 px-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Video inventory items will be rendered here */}
        </tbody>
      </table>
      <ol>
        <li>Add new video</li>
        <li>Edit existing video</li>
        <li>Delete video</li>
      </ol>
    </div>
  );
}
