import { useState } from 'react'

const TreeHole = () => {
  const [activeTab, setActiveTab] = useState('chat')
  
  return (
    <div className="min-h-screen pt-4 pb-20 px-4">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-darkText">AI树洞</h1>
      </div>
      
      {/* Tab切换 */}
      <div className="flex mb-6 border-b border-gray-200">
        <button
          className={`flex-1 py-3 text-center ${activeTab === 'chat' ? 'text-primary border-b-2 border-primary' : 'text-lightText'}`}
          onClick={() => setActiveTab('chat')}
        >
          AI聊天
        </button>
        <button
          className={`flex-1 py-3 text-center ${activeTab === 'community' ? 'text-primary border-b-2 border-primary' : 'text-lightText'}`}
          onClick={() => setActiveTab('community')}
        >
          匿名社区
        </button>
      </div>
      
      {/* AI聊天界面 */}
      {activeTab === 'chat' && (
        <div className="flex flex-col h-[60vh]">
          {/* 对话列表 */}
          <div className="flex-1 overflow-y-auto mb-4 space-y-4">
            {/* AI消息 */}
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm mr-3">AI</div>
              <div className="bg-gray-100 rounded-12 p-3 max-w-[80%]">
                <p className="text-normalText">你好，我是心屿的AI陪伴者。今天感觉怎么样？有什么想和我分享的吗？</p>
              </div>
            </div>
            
            {/* 用户消息 */}
            <div className="flex items-start justify-end">
              <div className="bg-primary text-white rounded-12 p-3 max-w-[80%]">
                <p>今天工作压力好大，感觉喘不过气来</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm ml-3">👤</div>
            </div>
            
            {/* AI消息 */}
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm mr-3">AI</div>
              <div className="bg-gray-100 rounded-12 p-3 max-w-[80%]">
                <p className="text-normalText">听到你说工作压力大，我能感受到你现在的疲惫。长期的紧绷状态确实会让人喘不过气来。</p>
                <p className="text-normalText mt-2">你愿意和我聊聊是什么让你感到特别有压力吗？是工作量太大了，还是有什么具体的困难？</p>
              </div>
            </div>
            
            {/* 音乐推荐卡片 */}
            <div className="bg-white rounded-12 shadow-md p-3 mb-4">
              <p className="text-lightText text-sm mb-2">我感觉到你有些焦虑，为你推荐一些放松的音乐</p>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-2 rounded-8 bg-gray-50">
                  <div>
                    <p className="text-normalText">海边的风</p>
                    <p className="text-lightText text-xs">自然之声 · 5:00</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">▶</button>
                </div>
                <div className="flex items-center justify-between p-2 rounded-8 bg-gray-50">
                  <div>
                    <p className="text-normalText">森林漫步</p>
                    <p className="text-lightText text-xs">自然之声 · 4:00</p>
                  </div>
                  <button className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center">▶</button>
                </div>
              </div>
            </div>
          </div>
          
          {/* 输入区域 */}
          <div className="bg-white rounded-12 shadow-md p-3">
            <div className="flex mb-2 space-x-2">
              <button className="px-3 py-1 bg-gray-100 rounded-full text-xs text-lightText">😢</button>
              <button className="px-3 py-1 bg-gray-100 rounded-full text-xs text-lightText">😰</button>
              <button className="px-3 py-1 bg-gray-100 rounded-full text-xs text-lightText">😔</button>
              <button className="px-3 py-1 bg-gray-100 rounded-full text-xs text-lightText">😊</button>
            </div>
            <div className="flex items-center">
              <input
                type="text"
                placeholder="和AI聊聊你的心情..."
                className="flex-1 px-4 py-2 rounded-8 border border-gray-200"
              />
              <button className="ml-2 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                ➤
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 匿名社区界面 */}
      {activeTab === 'community' && (
        <div className="space-y-4">
          {/* 帖子1 */}
          <div className="bg-white rounded-12 shadow-md p-4">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm mr-2">2827</div>
                <span className="text-lightText text-sm">用户2827</span>
              </div>
              <span className="text-lightText text-xs">18:20</span>
            </div>
            <p className="text-normalText mb-3">今天终于鼓起勇气和领导沟通了，虽然结果不是最好的，但我为自己骄傲。</p>
            <div className="flex justify-between items-center">
              <button className="flex items-center text-lightText">
                <span className="mr-1">🤗</span>
                <span>42</span>
              </button>
              <button className="flex items-center text-lightText">
                <span className="mr-1">💬</span>
                <span>5</span>
              </button>
            </div>
          </div>
          
          {/* 帖子2 */}
          <div className="bg-white rounded-12 shadow-md p-4">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm mr-2">1056</div>
                <span className="text-lightText text-sm">用户1056</span>
              </div>
              <span className="text-lightText text-xs">02:45</span>
            </div>
            <p className="text-normalText mb-3">失眠的第三天，感觉脑子里的想法停不下来...</p>
            <div className="flex justify-between items-center">
              <button className="flex items-center text-lightText">
                <span className="mr-1">🤗</span>
                <span>128</span>
              </button>
              <button className="flex items-center text-lightText">
                <span className="mr-1">💬</span>
                <span>23</span>
              </button>
            </div>
          </div>
          
          {/* 发布按钮 */}
          <button className="fixed bottom-24 right-6 w-14 h-14 rounded-full bg-primary text-white flex items-center justify-center text-2xl shadow-lg">
            +
          </button>
        </div>
      )}
    </div>
  )
}

export default TreeHole