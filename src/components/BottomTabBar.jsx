import { NavLink } from 'react-router-dom'

const BottomTabBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50">
      <div className="flex justify-around items-center h-16">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-4 py-2 ${isActive ? 'text-primary' : 'text-gray-400'}`
          }
        >
          <div className="text-2xl mb-1">🏠</div>
          <span className="text-xs">首页</span>
        </NavLink>
        <NavLink
          to="/therapy"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-4 py-2 ${isActive ? 'text-primary' : 'text-gray-400'}`
          }
        >
          <div className="text-2xl mb-1">🎵</div>
          <span className="text-xs">疗愈</span>
        </NavLink>
        <NavLink
          to="/quick-relief"
          className="flex flex-col items-center justify-center"
        >
          <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white text-2xl -mt-6 shadow-lg">
            ✨
          </div>
          <span className="text-xs text-primary mt-1">解压</span>
        </NavLink>
        <NavLink
          to="/tree-hole"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-4 py-2 ${isActive ? 'text-primary' : 'text-gray-400'}`
          }
        >
          <div className="text-2xl mb-1">🌳</div>
          <span className="text-xs">树洞</span>
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-4 py-2 ${isActive ? 'text-primary' : 'text-gray-400'}`
          }
        >
          <div className="text-2xl mb-1">👤</div>
          <span className="text-xs">我的</span>
        </NavLink>
      </div>
    </div>
  )
}

export default BottomTabBar