import { useState } from 'react'

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(0)
  
  const steps = [
    {
      title: '欢迎来到心屿',
      subtitle: '听见内心的声音',
      content: '心屿是你的情绪健康助手，为你提供温暖的陪伴和疗愈',
      icon: '💚'
    },
    {
      title: 'AI树洞',
      subtitle: '倾听你的心声',
      content: '与AI进行深度情感对话，获得共情回应与情绪疏导',
      icon: '🌳'
    },
    {
      title: '音乐疗愈',
      subtitle: '用音乐抚慰心灵',
      content: '根据你的情绪状态，智能推荐疗愈音乐',
      icon: '🎵'
    },
    {
      title: '情绪日历',
      subtitle: '记录你的情绪变化',
      content: '通过可视化工具，追踪情绪趋势，建立自我觉察',
      icon: '📅'
    }
  ]
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      // 完成引导，跳转到首页
      window.location.href = '/'
    }
  }
  
  const handleSkip = () => {
    // 跳过引导，跳转到首页
    window.location.href = '/'
  }
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8">
      <div className="w-full max-w-md">
        {/* 进度指示器 */}
        <div className="flex justify-center mb-12">
          <div className="flex space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${index <= currentStep ? 'bg-primary' : 'bg-gray-200'}`}
              />
            ))}
          </div>
        </div>
        
        {/* 内容区域 */}
        <div className="text-center mb-16">
          <div className="text-6xl mb-6">{steps[currentStep].icon}</div>
          <h1 className="text-2xl font-semibold text-darkText mb-2">{steps[currentStep].title}</h1>
          <h2 className="text-xl text-primary mb-4">{steps[currentStep].subtitle}</h2>
          <p className="text-lightText">{steps[currentStep].content}</p>
        </div>
        
        {/* 按钮区域 */}
        <div className="space-y-4">
          <button
            className="w-full py-3 bg-primary text-white rounded-8 font-medium"
            onClick={handleNext}
          >
            {currentStep === steps.length - 1 ? '开始使用' : '下一步'}
          </button>
          {currentStep > 0 && (
            <button
              className="w-full py-3 bg-white text-primary border border-primary rounded-8 font-medium"
              onClick={() => setCurrentStep(currentStep - 1)}
            >
              上一步
            </button>
          )}
          <button
            className="w-full py-3 bg-transparent text-lightText font-medium"
            onClick={handleSkip}
          >
            跳过
          </button>
        </div>
      </div>
    </div>
  )
}

export default Onboarding