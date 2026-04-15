const Therapy = () => {
  return (
    <div className="min-h-screen pt-4 pb-20 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-darkText">音乐疗愈</h1>
      </div>
      
      {/* 搜索栏 */}
      <div className="relative mb-6">
        <input
          type="text"
          placeholder="搜索疗愈音乐"
          className="w-full px-4 py-3 rounded-8 bg-white shadow-sm border border-gray-200"
        />
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</div>
      </div>
      
      {/* 分类标签 */}
      <div className="flex space-x-3 overflow-x-auto pb-3 mb-6">
        <button className="px-4 py-2 bg-primary text-white rounded-full text-sm">全部</button>
        <button className="px-4 py-2 bg-gray-100 text-normalText rounded-full text-sm">自然之声</button>
        <button className="px-4 py-2 bg-gray-100 text-normalText rounded-full text-sm">冥想引导</button>
        <button className="px-4 py-2 bg-gray-100 text-normalText rounded-full text-sm">古典疗愈</button>
        <button className="px-4 py-2 bg-gray-100 text-normalText rounded-full text-sm">白噪音</button>
        <button className="px-4 py-2 bg-gray-100 text-normalText rounded-full text-sm">心屿原创</button>
      </div>
      
      {/* 播放列表网格 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-12 shadow-md overflow-hidden">
          <div className="h-32 bg-gray-200 flex items-center justify-center text-3xl">🎵</div>
          <div className="p-3">
            <h3 className="text-normalText font-medium">深夜治愈站</h3>
            <p className="text-lightText text-xs mt-1">给深夜还醒着的你</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-lightText text-xs">10首 · 45分钟</span>
              <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">▶</button>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-12 shadow-md overflow-hidden">
          <div className="h-32 bg-gray-200 flex items-center justify-center text-3xl">🌊</div>
          <div className="p-3">
            <h3 className="text-normalText font-medium">海边冥想</h3>
            <p className="text-lightText text-xs mt-1">感受海浪的温柔</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-lightText text-xs">8首 · 30分钟</span>
              <button className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center">▶</button>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-12 shadow-md overflow-hidden">
          <div className="h-32 bg-gray-200 flex items-center justify-center text-3xl">🌲</div>
          <div className="p-3">
            <h3 className="text-normalText font-medium">森林漫步</h3>
            <p className="text-lightText text-xs mt-1">大自然的呼吸</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-lightText text-xs">12首 · 50分钟</span>
              <button className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center">▶</button>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-12 shadow-md overflow-hidden">
          <div className="h-32 bg-gray-200 flex items-center justify-center text-3xl">🌙</div>
          <div className="p-3">
            <h3 className="text-normalText font-medium">睡前放松</h3>
            <p className="text-lightText text-xs mt-1">伴你进入梦乡</p>
            <div className="flex justify-between items-center mt-2">
              <span className="text-lightText text-xs">15首 · 60分钟</span>
              <button className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center">▶</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Therapy