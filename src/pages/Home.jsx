const Home = () => {
  return (
    <div className="min-h-screen pt-4 pb-20 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-darkText">晚上好，小明</h1>
        <p className="text-lightText mt-1">欢迎回到心屿</p>
      </div>
      
      {/* AI配药卡片 */}
      <div className="bg-white rounded-12 shadow-md p-4 mb-6">
        <h2 className="text-lg font-medium text-darkText mb-3">今日疗愈：温柔拥抱</h2>
        <p className="text-lightText text-sm mb-4">AI检测到你最近情绪偏低，为你准备了温暖的疗愈音乐</p>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-2 rounded-8 bg-gray-50">
            <div>
              <p className="text-normalText">星空下的摇篮曲</p>
              <p className="text-lightText text-xs">心屿原创 · 4:00</p>
            </div>
            <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">▶</button>
          </div>
          <div className="flex items-center justify-between p-2 rounded-8 bg-gray-50">
            <div>
              <p className="text-normalText">雨后的森林</p>
              <p className="text-lightText text-xs">自然之声 · 3:00</p>
            </div>
            <button className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center">▶</button>
          </div>
        </div>
      </div>
      
      {/* 情绪快录 */}
      <div className="bg-white rounded-12 shadow-md p-4 mb-6">
        <h2 className="text-lg font-medium text-darkText mb-3">情绪快录</h2>
        <div className="flex justify-between">
          <button className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-successBg flex items-center justify-center text-primary text-xl mb-1">😊</div>
            <span className="text-xs text-lightText">很棒</span>
          </button>
          <button className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-infoBg flex items-center justify-center text-primary text-xl mb-1">🙂</div>
            <span className="text-xs text-lightText">不错</span>
          </button>
          <button className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-primary text-xl mb-1">😐</div>
            <span className="text-xs text-lightText">一般</span>
          </button>
          <button className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-warningBg flex items-center justify-center text-primary text-xl mb-1">😔</div>
            <span className="text-xs text-lightText">低落</span>
          </button>
          <button className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-errorBg flex items-center justify-center text-primary text-xl mb-1">😢</div>
            <span className="text-xs text-lightText">很差</span>
          </button>
        </div>
      </div>
      
      {/* 场景化推荐 */}
      <div className="mb-6">
        <h2 className="text-lg font-medium text-darkText mb-3">场景推荐</h2>
        <div className="flex space-x-4 overflow-x-auto pb-2">
          <div className="bg-white rounded-12 shadow-md p-3 min-w-[120px]">
            <div className="w-24 h-24 rounded-8 bg-gray-200 mb-2 flex items-center justify-center text-2xl">🚗</div>
            <h3 className="text-normalText text-sm font-medium">通勤解压</h3>
            <p className="text-lightText text-xs">20分钟</p>
          </div>
          <div className="bg-white rounded-12 shadow-md p-3 min-w-[120px]">
            <div className="w-24 h-24 rounded-8 bg-gray-200 mb-2 flex items-center justify-center text-2xl">😴</div>
            <h3 className="text-normalText text-sm font-medium">睡前放松</h3>
            <p className="text-lightText text-xs">30分钟</p>
          </div>
          <div className="bg-white rounded-12 shadow-md p-3 min-w-[120px]">
            <div className="w-24 h-24 rounded-8 bg-gray-200 mb-2 flex items-center justify-center text-2xl">💼</div>
            <h3 className="text-normalText text-sm font-medium">专注工作</h3>
            <p className="text-lightText text-xs">45分钟</p>
          </div>
        </div>
      </div>
      
      {/* 每日一悟 */}
      <div className="bg-white rounded-12 shadow-md p-4">
        <h2 className="text-lg font-medium text-darkText mb-3">每日一悟</h2>
        <p className="text-normalText italic">"允许自己不完美，是走向内心平静的第一步。"</p>
        <p className="text-lightText text-xs mt-2">心屿心理团队</p>
      </div>
    </div>
  )
}

export default Home