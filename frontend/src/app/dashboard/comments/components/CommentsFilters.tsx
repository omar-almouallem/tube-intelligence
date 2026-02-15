export const CommentsFilters = ({
  search,
  setSearch,
  filterSentiment,
  setFilterSentiment,
  filterVideo,
  setFilterVideo,
  uniqueVideos,
}: any) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
    <input
      type="text"
      placeholder="Search comment or author..."
      className="bg-[#1a1a1d] text-white px-4 py-2 rounded-lg outline-none"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />

    <select
      className="bg-[#1a1a1d] text-white px-4 py-2 rounded-lg"
      value={filterSentiment}
      onChange={(e) => setFilterSentiment(e.target.value)}
    >
      <option value="all">All sentiments</option>
      <option value="positive">Positive</option>
      <option value="neutral">Neutral</option>
      <option value="negative">Negative</option>
    </select>

    <select
      className="bg-[#1a1a1d] text-white px-4 py-2 rounded-lg"
      value={filterVideo}
      onChange={(e) => setFilterVideo(e.target.value)}
    >
      <option value="all">All videos</option>
      {uniqueVideos.map((v: any) => (
        <option key={v.videoId} value={v.videoId}>
          {v.title}
        </option>
      ))}
    </select>
  </div>
);
