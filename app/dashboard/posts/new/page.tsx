export default function NewPostPage() {
  return (
      <div className="p-10">
        <h1 className="text-3xl font-bold mb-5">
          Add Product
        </h1>

        <form className="space-y-4 max-w-md">
          <input
              type="text"
              placeholder="Product title"
              className="w-full border p-2 rounded"
          />

          <textarea
              placeholder="Description"
              className="w-full border p-2 rounded"
          />

          <button className="bg-black text-white px-4 py-2 rounded">
            Submit
          </button>
        </form>
      </div>
  );
}
