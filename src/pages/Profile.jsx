const Profile = () => {
  return (
    <div className="min-h-screen pt-4 pb-20 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-darkText">我的</h1>
      </div>
      
      {/* 用户信息区 */}
      <div className="bg-white rounded-12 shadow-md p-4 mb-6">
        <div className="flex items-center">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-2xl mr-4">👤</div>
          <div className="flex-1">
            <h2 className="text-lg font-medium text-darkText">小明</h2>
            <p className="text-lightText text-sm">入驻15天</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary bg-opacity-10 flex items-center justify-center text-primary">
            🌊
          </div>
        </div>
      </div>
      
      {/* 情绪洞察卡 */}
      <div className="bg-white rounded-12 shadow-md p-4 mb-6">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-medium text-darkText">情绪洞察</h2>
          <button className="text-primary text-sm">查看详情</button>
        </div>
        <div className="h-32 bg-gray-100 rounded-8 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lightText text-sm">本周情绪趋势</p>
            <p className="text-2xl font-semibold text-primary mt-2">62</p>
            <p className="text-successBg text-xs mt-1">↗ 呈上升趋势</p>
          </div>
        </div>
      </div>
      
      {/* 数据统计 */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-12 shadow-md p-3 text-center">
          <p className="text-2xl font-semibold text-primary">320</p>
          <p className="text-lightText text-xs">累计疗愈分钟</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-3 text-center">
          <p className="text-2xl font-semibold text-primary">12</p>
          <p className="text-lightText text-xs">累计打卡天数</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-3 text-center">
          <p className="text-2xl font-semibold text-primary">45</p>
          <p className="text-lightText text-xs">树洞对话轮次</p>
        </div>
      </div>
      
      {/* 功能入口 */}
      <div className="bg-white rounded-12 shadow-md mb-6">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-successBg flex items-center justify-center text-primary mr-3">📅</div>
            <span className="text-normalText">情绪日历</span>
          </div>
          <div className="text-gray-400">→</div>
        </div>
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-infoBg flex items-center justify-center text-primary mr-3">🏆</div>
            <span className="text-normalText">疗愈成就</span>
          </div>
          <div className="text-gray-400">→</div>
        </div>
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-warningBg flex items-center justify-center text-primary mr-3">❤️</div>
            <span className="text-normalText">我的收藏</span>
          </div>
          <div className="text-gray-400">→</div>
        </div>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-errorBg flex items-center justify-center text-primary mr-3">⚙️</div>
            <span className="text-normalText">设置</span>
          </div>
          <div className="text-gray-400">→</div>
        </div>
      </div>
      
      {/* 首次引导入口 */}
      <div className="bg-white rounded-12 shadow-md p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-specialBg flex items-center justify-center text-primary mr-3">✨</div>
            <span className="text-normalText">首次引导</span>
          </div>
          <div className="text-gray-400">→</div>
        </div>
      </div>
    </div>
  )
}

export default Profile