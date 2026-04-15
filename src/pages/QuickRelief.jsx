const QuickRelief = () => {
  return (
    <div className="min-h-screen pt-4 pb-20 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-darkText">快速解压</h1>
        <p className="text-lightText mt-1">一键缓解压力，找回内心平静</p>
      </div>
      
      {/* 工具网格 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-12 shadow-md p-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-successBg flex items-center justify-center text-primary text-2xl mb-3">🌬️</div>
          <h3 className="text-normalText font-medium mb-1">呼吸练习</h3>
          <p className="text-lightText text-xs text-center">可视化呼吸引导</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-infoBg flex items-center justify-center text-primary text-2xl mb-3">🧘</div>
          <h3 className="text-normalText font-medium mb-1">放松身体</h3>
          <p className="text-lightText text-xs text-center">渐进式肌肉放松</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-warningBg flex items-center justify-center text-primary text-2xl mb-3">🧠</div>
          <h3 className="text-normalText font-medium mb-1">冥想引导</h3>
          <p className="text-lightText text-xs text-center">3分钟快速冥想</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-errorBg flex items-center justify-center text-primary text-2xl mb-3">🌊</div>
          <h3 className="text-normalText font-medium mb-1">白噪音</h3>
          <p className="text-lightText text-xs text-center">自然环境音效</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-specialBg flex items-center justify-center text-primary text-2xl mb-3">💭</div>
          <h3 className="text-normalText font-medium mb-1">情绪释放</h3>
          <p className="text-lightText text-xs text-center">快速情绪疏导</p>
        </div>
        <div className="bg-white rounded-12 shadow-md p-4 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-primary bg-opacity-10 flex items-center justify-center text-primary text-2xl mb-3">⚡</div>
          <h3 className="text-normalText font-medium mb-1">能量唤醒</h3>
          <p className="text-lightText text-xs text-center">提升活力练习</p>
        </div>
      </div>
    </div>
  )
}

export default QuickRelief